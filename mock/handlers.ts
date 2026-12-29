import { randomUUID } from 'node:crypto'
import { articles as articleFixtures } from './fixtures/articles.ts'
import { comments as commentFixtures, type MockComment } from './fixtures/comments.ts'
import { users as userFixtures, type MockUser } from './fixtures/users.ts'

export interface MockRequest {
  method: string
  url: string
  authorization?: string
  language?: string
  origin?: string
  body?: unknown
}

export interface MockResponse {
  status: number
  body?: unknown
  file?: { type: string; data: Buffer }
}

interface Context {
  id: number
  query: URLSearchParams
  body: Record<string, unknown>
  request: MockRequest
}

type Route = [method: string, pattern: RegExp, handler: (context: Context) => MockResponse]

const TOKEN_LIFETIME = 3600

class HttpError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

const ok = (body: unknown, status = 200): MockResponse => ({ status, body })
const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url')
const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const positiveInt = (value: string | null, fallback: number) => {
  const number = Number(value)
  return Number.isInteger(number) && number > 0 ? number : fallback
}

/**
 * Build a Hydra collection for the page requested in the query
 */
function paginate<T>(items: T[], { query, request }: Context, defaultSize: number) {
  const page = positiveInt(query.get('page'), 1)
  const size = positiveInt(query.get('itemsPerPage'), defaultSize)
  const last = Math.max(1, Math.ceil(items.length / size))
  const link = (target: number) => {
    const params = new URLSearchParams(query)
    params.set('page', String(target))
    return `${request.url.split('?')[0]}?${params}`
  }

  return {
    'hydra:member': items.slice((page - 1) * size, page * size),
    'hydra:totalItems': items.length,
    'hydra:view': {
      '@id': link(page),
      'hydra:first': link(1),
      'hydra:last': link(last),
      ...(page < last && { 'hydra:next': link(page + 1) }),
      ...(page > 1 && { 'hydra:previous': link(page - 1) })
    }
  }
}

/**
 * Create an in-memory API seeded with fixtures. Tokens are not signed: development only.
 * The returned function answers null when the URL is not an API path.
 */
export function createMockApi({ log = console.log }: { log?: (message: string) => void } = {}) {
  const users = structuredClone(userFixtures)
  const articles = structuredClone(articleFixtures)
  const comments = structuredClone(commentFixtures)
  const avatars = new Map<number, { type: string; data: Buffer }>()
  const resetTokens = new Map<string, number>()

  const publicUser = ({ id, username, roles, slug }: MockUser) => ({ id, username, roles, slug })

  const profile = ({ password: _password, ...user }: MockUser) => user

  const session = (user: MockUser) => {
    const now = Math.floor(Date.now() / 1000)
    const payload = { id: user.id, username: user.username, roles: user.roles, iat: now, exp: now + TOKEN_LIFETIME }
    return { token: `${encode({ alg: 'none', typ: 'JWT' })}.${encode(payload)}.mock`, refresh_token: `mock-refresh-${user.id}` }
  }

  const currentUser = ({ request }: Context): MockUser => {
    try {
      const payload = JSON.parse(Buffer.from(request.authorization!.split('.')[1], 'base64url').toString())
      const user = users.find(({ id }) => id === payload.id)
      if (user && payload.exp > Date.now() / 1000) return user
    } catch {
      // Missing or malformed token: handled below
    }
    throw new HttpError(401, 'Invalid or expired token')
  }

  const findUser = (id: number) => {
    const user = users.find(user => user.id === id)
    if (!user) throw new HttpError(404, 'User not found')
    return user
  }

  const findArticle = (id: number) => {
    const article = articles.find(article => article.id === id)
    if (!article) throw new HttpError(404, 'Article not found')
    return article
  }

  const assertAvailable = (field: 'username' | 'email', value: string, exceptId?: number) => {
    if (users.some(user => user.id !== exceptId && user[field].toLowerCase() === value.toLowerCase())) {
      throw new HttpError(422, `This ${field} is already used`)
    }
  }

  const commentContent = (body: Context['body']) => {
    const content = text(body.content)
    if (content.replace(/<[^>]*>/g, '').trim().length < 3) throw new HttpError(422, 'Comment is too short')
    return content
  }

  const serializeComment = ({ articleId, userId, ...comment }: MockComment) => ({
    ...comment,
    user: publicUser(findUser(userId)),
    article: { id: articleId }
  })

  const routes: Route[] = [
    ['POST', /^\/api\/login_check$/, ({ body }) => {
      const user = users.find(user => user.username === body.username && user.password === body.password)
      if (!user) throw new HttpError(401, 'Invalid credentials')
      return ok({ ...session(user), user: publicUser(user) })
    }],

    ['POST', /^\/api\/token\/refresh$/, ({ body }) => {
      const user = users.find(({ id }) => body.refresh_token === `mock-refresh-${id}`)
      if (!user) throw new HttpError(401, 'Invalid refresh token')
      return ok(session(user))
    }],

    ['POST', /^\/api\/users$/, ({ body }) => {
      const username = text(body.username)
      const email = text(body.email)
      const password = text(body.plainPassword)
      if (!username || !email || !password) throw new HttpError(422, 'Username, email and password are required')
      assertAvailable('username', username)
      assertAvailable('email', email)
      users.push({
        id: Math.max(...users.map(({ id }) => id)) + 1,
        username,
        email,
        password,
        roles: ['ROLE_USER'],
        slug: username.toLowerCase(),
        language: 'en',
        createdAt: new Date().toISOString()
      })
      return ok({ username, email }, 201)
    }],

    ['GET', /^\/api\/users\/(\d+)$/, context => {
      currentUser(context)
      return ok(profile(findUser(context.id)))
    }],

    ['PUT', /^\/api\/users\/(\d+)$/, context => {
      const user = currentUser(context)
      if (user.id !== context.id) throw new HttpError(403, 'You can only edit your own profile')
      const username = text(context.body.username) || user.username
      const email = text(context.body.email) || user.email
      assertAvailable('username', username, user.id)
      assertAvailable('email', email, user.id)
      Object.assign(user, { username, email, slug: username.toLowerCase(), language: text(context.body.language) || user.language })
      return ok(profile(user))
    }],

    ['POST', /^\/api\/users\/change-password$/, context => {
      const user = currentUser(context)
      if (context.body.currentPassword !== user.password) throw new HttpError(400, 'Current password is incorrect')
      const password = text(context.body.newPassword)
      if (!password) throw new HttpError(422, 'New password is required')
      user.password = password
      return ok({ success: true })
    }],

    ['POST', /^\/api\/users\/upload-avatar$/, context => {
      const user = currentUser(context)
      const [, type, data] = text(context.body.imageData).match(/^data:(image\/(?:png|jpeg|gif));base64,(.+)$/) ?? []
      if (!data) throw new HttpError(400, 'Invalid image')
      avatars.set(user.id, { type, data: Buffer.from(data, 'base64') })
      return ok({ success: true })
    }],

    ['POST', /^\/api\/users\/reset-password\/send-link$/, ({ body, request }) => {
      const email = text(body.email).toLowerCase()
      const user = users.find(user => user.email.toLowerCase() === email)
      if (user) {
        const token = randomUUID()
        resetTokens.set(token, user.id)
        const path = text(body.callBackUrl).replace('[token]', token)
        log(`Password reset link for ${user.username}: ${request.origin ?? ''}/${request.language || 'en'}${path}`)
      }
      // Same answer for unknown emails, so that accounts cannot be guessed
      return ok({ success: true })
    }],

    ['POST', /^\/api\/users\/reset-password\/confirm$/, ({ body }) => {
      const token = text(body.token)
      const password = text(body.plainPassword)
      const userId = resetTokens.get(token)
      if (!userId || !password) throw new HttpError(400, 'Invalid or expired reset token')
      findUser(userId).password = password
      resetTokens.delete(token)
      return ok({ success: true })
    }],

    ['GET', /^\/users\/(\d+)\/avatar$/, ({ id }) => {
      const { username } = findUser(id)
      const initials = escapeXml(username.slice(0, 2).toUpperCase())
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="hsl(${(id * 67) % 360},55%,45%)"/><text x="50" y="50" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="40" fill="#fff">${initials}</text></svg>`
      return { status: 200, file: avatars.get(id) ?? { type: 'image/svg+xml', data: Buffer.from(svg) } }
    }],

    ['GET', /^\/api\/articles$/, context => {
      const { query } = context
      const search = text(query.get('search')).toLowerCase()
      const category = query.get('category')
      const field = query.has('order[title]') ? 'title' : 'publishedAt'
      const direction = query.get(`order[${field}]`) === 'asc' ? 1 : -1
      const found = articles
        .filter(article => !search || `${article.title} ${article.excerpt}`.toLowerCase().includes(search))
        .filter(article => !category || article.category === category)
        .filter(article => query.get('featured') !== 'true' || article.featured)
        .sort((a, b) => a[field].localeCompare(b[field]) * direction)
      return ok(paginate(found, context, 12))
    }],

    ['GET', /^\/api\/articles\/(\d+)$/, ({ id }) => ok(findArticle(id))],

    ['GET', /^\/api\/articles\/(\d+)\/related$/, context => {
      const article = findArticle(context.id)
      const others = articles.filter(({ id }) => id !== article.id)
      // Same category first
      others.sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
      return ok(paginate(others, context, 3))
    }],

    ['GET', /^\/api\/articles\/(\d+)\/comments$/, context => {
      findArticle(context.id)
      const found = comments
        .filter(({ articleId }) => articleId === context.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id)
      return ok(paginate(found.map(serializeComment), context, 10))
    }],

    ['POST', /^\/api\/article_comments$/, context => {
      const user = currentUser(context)
      const content = commentContent(context.body)
      const articleId = Number(text(context.body.article).match(/^\/api\/articles\/(\d+)$/)?.[1])
      if (!articles.some(({ id }) => id === articleId)) throw new HttpError(422, 'Unknown article')
      const comment: MockComment = {
        id: Math.max(...comments.map(({ id }) => id)) + 1,
        articleId,
        userId: user.id,
        content,
        createdAt: new Date().toISOString(),
        updatedAt: null
      }
      comments.push(comment)
      return ok(serializeComment(comment), 201)
    }],

    ['PUT', /^\/api\/article_comments\/(\d+)$/, context => {
      const user = currentUser(context)
      const comment = comments.find(({ id }) => id === context.id)
      if (!comment) throw new HttpError(404, 'Comment not found')
      if (comment.userId !== user.id) throw new HttpError(403, 'You can only edit your own comments')
      Object.assign(comment, { content: commentContent(context.body), updatedAt: new Date().toISOString() })
      return ok(serializeComment(comment))
    }]
  ]

  return (request: MockRequest): MockResponse | null => {
    const [path, search] = request.url.split('?')
    if (!path.startsWith('/api/') && !/^\/users\/\d+\/avatar$/.test(path)) return null

    try {
      for (const [method, pattern, handler] of routes) {
        const match = method === request.method && path.match(pattern)
        if (!match) continue
        const body = request.body && typeof request.body === 'object' ? (request.body as Record<string, unknown>) : {}
        return handler({ id: Number(match[1]), query: new URLSearchParams(search), body, request })
      }
      throw new HttpError(404, `Mock API: no route for ${request.method} ${path}`)
    } catch (error) {
      if (error instanceof HttpError) return { status: error.status, body: { message: error.message } }
      throw error
    }
  }
}
