import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import { createMockApi, type MockResponse } from './handlers.ts'

// Response bodies are plain JSON whose shape is what these tests check
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = any

let handle: ReturnType<typeof createMockApi>
let logs: string[]

beforeEach(() => {
  logs = []
  handle = createMockApi({ log: message => logs.push(message) })
})

function call(method: string, url: string, body?: unknown, token?: string): MockResponse & { body: Json } {
  const response = handle({ method, url, body, authorization: token && `Bearer ${token}`, language: 'fr', origin: 'http://localhost:5173' })
  assert.ok(response, `${method} ${url} should be handled`)
  return response as MockResponse & { body: Json }
}

const login = (username: string, password = username) => call('POST', '/api/login_check', { username, password })

test('ignores paths that are not part of the API', () => {
  assert.equal(handle({ method: 'GET', url: '/en/articles' }), null)
  assert.equal(handle({ method: 'GET', url: '/src/main.ts' }), null)
})

test('unknown API routes return an explicit 404', () => {
  const response = call('GET', '/api/nope')
  assert.equal(response.status, 404)
  assert.match(response.body.message, /GET \/api\/nope/)
})

test('login returns a JWT valid for one hour and never the password', () => {
  const { status, body } = login('demo')
  assert.equal(status, 200)
  assert.deepEqual(body.user, { id: 1, username: 'demo', roles: ['ROLE_USER'], slug: 'demo' })
  const payload = JSON.parse(Buffer.from(body.token.split('.')[1], 'base64url').toString())
  assert.ok(Math.abs(payload.exp - Date.now() / 1000 - 3600) < 5)
  assert.deepEqual(login('admin').body.user.roles, ['ROLE_USER', 'ROLE_ADMIN', 'ROLE_SUPER_ADMIN'])
})

test('login rejects bad credentials', () => {
  assert.equal(login('demo', 'wrong').status, 401)
  assert.equal(login('nobody').status, 401)
  assert.equal(call('POST', '/api/login_check').status, 401)
})

test('refresh renews the session', () => {
  const { refresh_token } = login('demo').body
  const refreshed = call('POST', '/api/token/refresh', { refresh_token })
  assert.equal(refreshed.status, 200)
  assert.equal(call('GET', '/api/users/1', undefined, refreshed.body.token).status, 200)
  assert.equal(call('POST', '/api/token/refresh', { refresh_token: 'nope' }).status, 401)
})

test('registration creates a usable account and rejects duplicates', () => {
  const data = { username: 'newbie', email: 'newbie@example.com', plainPassword: 'secret123' }
  assert.equal(call('POST', '/api/users', data).status, 201)
  assert.equal(login('newbie', 'secret123').status, 200)
  assert.equal(call('POST', '/api/users', { ...data, email: 'other@example.com' }).status, 422)
  assert.equal(call('POST', '/api/users', { ...data, username: 'other' }).status, 422)
  assert.equal(call('POST', '/api/users', {}).status, 422)
})

test('the token of a user lost on restart is rejected', () => {
  call('POST', '/api/users', { username: 'gone', email: 'gone@example.com', plainPassword: 'secret123' })
  const { token, refresh_token, user } = login('gone', 'secret123').body
  handle = createMockApi()
  assert.equal(call('GET', `/api/users/${user.id}`, undefined, token).status, 401)
  assert.equal(call('POST', '/api/token/refresh', { refresh_token }).status, 401)
})

test('profile can only be changed by its owner', () => {
  const { token } = login('demo').body
  assert.equal(call('GET', '/api/users/1').status, 401)
  assert.equal(call('GET', '/api/users/1', undefined, token).body.email, 'demo@example.com')
  const updated = call('PUT', '/api/users/1', { username: 'renamed', roles: ['ROLE_ADMIN'] }, token)
  assert.equal(updated.body.username, 'renamed')
  assert.deepEqual(updated.body.roles, ['ROLE_USER'])
  assert.equal(updated.body.password, undefined)
  assert.equal(call('PUT', '/api/users/1', { username: 'admin' }, token).status, 422)
  assert.equal(call('PUT', '/api/users/2', { username: 'hacked' }, token).status, 403)
})

test('changing the password requires the current one', () => {
  const { token } = login('demo').body
  assert.equal(call('POST', '/api/users/change-password', { currentPassword: 'x', newPassword: 'secret123' }, token).status, 400)
  assert.equal(call('POST', '/api/users/change-password', { currentPassword: 'demo', newPassword: 'secret123' }, token).status, 200)
  assert.equal(login('demo', 'secret123').status, 200)
})

test('password reset logs a link whose token works once', () => {
  const request = { email: 'demo@example.com', callBackUrl: '/reset-password?token=[token]' }
  assert.equal(call('POST', '/api/users/reset-password/send-link', request).status, 200)
  const token = logs.join().match(/http:\/\/localhost:5173\/fr\/reset-password\?token=([\w-]+)/)?.[1]
  assert.ok(token)
  assert.equal(call('POST', '/api/users/reset-password/confirm', { token, plainPassword: 'secret123' }).status, 200)
  assert.equal(login('demo', 'secret123').status, 200)
  assert.equal(call('POST', '/api/users/reset-password/confirm', { token, plainPassword: 'again1234' }).status, 400)
})

test('avatar is a generated SVG until one is uploaded', () => {
  const initial = call('GET', '/users/1/avatar?t=123')
  assert.equal(initial.file?.type, 'image/svg+xml')
  assert.match(initial.file!.data.toString(), /DE/)
  const { token } = login('demo').body
  const imageData = `data:image/png;base64,${Buffer.from('png').toString('base64')}`
  assert.equal(call('POST', '/api/users/upload-avatar', { imageData }, token).status, 200)
  assert.deepEqual(call('GET', '/users/1/avatar').file, { type: 'image/png', data: Buffer.from('png') })
  assert.equal(call('POST', '/api/users/upload-avatar', { imageData: 'nope' }, token).status, 400)
  assert.equal(call('GET', '/users/999/avatar').status, 404)
})

test('generated avatar escapes the username', () => {
  call('POST', '/api/users', { username: '<b', email: 'b@example.com', plainPassword: 'secret123' })
  const { user } = login('<b', 'secret123').body
  assert.match(call('GET', `/users/${user.id}/avatar`).file!.data.toString(), /&lt;B/)
})

test('articles are paginated, sorted and searchable', () => {
  const list = (query: string) => call('GET', `/api/articles?${query}`).body
  const titles = (body: Json) => body['hydra:member'].map((a: Json) => a.title)
  const first = list('page=1&itemsPerPage=10')
  assert.equal(first['hydra:totalItems'], 24)
  assert.equal(first['hydra:member'].length, 10)
  assert.equal(list('page=3&itemsPerPage=10')['hydra:member'].length, 4)
  const dates = first['hydra:member'].map((a: Json) => a.publishedAt)
  assert.deepEqual(dates, [...dates].sort().reverse())
  const asc = titles(list('itemsPerPage=24&order%5Btitle%5D=asc'))
  assert.deepEqual(titles(list('itemsPerPage=24&order%5Btitle%5D=desc')), [...asc].reverse())
  const word = asc[0].split(' ')[0]
  const found = list(`search=${encodeURIComponent(word.toUpperCase())}`)
  assert.ok(found['hydra:totalItems'] >= 1 && found['hydra:totalItems'] < 24)
  assert.equal(list('search=zzzzzz')['hydra:totalItems'], 0)
})

test('odd pagination values fall back to sane results', () => {
  assert.equal(call('GET', '/api/articles?page=0&itemsPerPage=abc').body['hydra:member'].length, 12)
  assert.equal(call('GET', '/api/articles?page=99').body['hydra:member'].length, 0)
})

test('article detail and related articles', () => {
  assert.equal(call('GET', '/api/articles/1').body['@id'], '/api/articles/1')
  assert.equal(call('GET', '/api/articles/999').status, 404)
  const related = call('GET', '/api/articles/1/related?itemsPerPage=3').body['hydra:member']
  assert.equal(related.length, 3)
  assert.ok(related.every((a: Json) => a.id !== 1))
})

test('comments can be listed, added and edited by their author only', () => {
  const comments = () => call('GET', '/api/articles/1/comments?page=1&itemsPerPage=10').body
  const before = comments()['hydra:totalItems']
  assert.ok(before > 10)
  const { token } = login('demo').body
  const data = { content: '<p>Hello</p>', article: '/api/articles/1' }
  assert.equal(call('POST', '/api/article_comments', data).status, 401)
  assert.equal(call('POST', '/api/article_comments', { ...data, content: '<p> </p>' }, token).status, 422)
  assert.equal(call('POST', '/api/article_comments', { ...data, article: '/api/articles/999' }, token).status, 422)
  const created = call('POST', '/api/article_comments', data, token)
  assert.equal(created.status, 201)
  assert.equal(comments()['hydra:totalItems'], before + 1)
  assert.deepEqual(comments()['hydra:member'][0], created.body)
  assert.equal(created.body.user.username, 'demo')
  const url = `/api/article_comments/${created.body.id}`
  assert.equal(call('PUT', url, { content: '<p>Edited</p>' }, login('admin').body.token).status, 403)
  const edited = call('PUT', url, { content: '<p>Edited</p>' }, token)
  assert.equal(edited.body.content, '<p>Edited</p>')
  assert.ok(edited.body.updatedAt)
})
