import type { IncomingMessage } from 'node:http'
import { loadEnv, type Plugin } from 'vite'
import { createMockApi } from './handlers.ts'

async function readBody(request: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = []
  for await (const chunk of request) chunks.push(chunk)
  const content = Buffer.concat(chunks).toString()
  return content ? JSON.parse(content) : undefined
}

/**
 * Serve the API from fixtures in the dev server when API_MOCK=true
 */
export function mockApi(): Plugin {
  return {
    name: 'mock-api',
    apply: 'serve',
    configureServer(server) {
      const { mode, root, envDir, logger } = server.config
      if (loadEnv(mode, envDir || root, 'API_MOCK').API_MOCK !== 'true') return

      const handle = createMockApi({ log: message => logger.info(message, { timestamp: true }) })
      logger.info('  Mock API enabled. Accounts: demo / demo, admin / admin')

      server.middlewares.use(async (request, response, next) => {
        const url = request.url ?? '/'
        if (!url.startsWith('/api/') && !url.startsWith('/users/')) return next()

        const sendJson = (status: number, body: unknown) => {
          response.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(body))
        }

        let body: unknown
        try {
          body = await readBody(request)
        } catch {
          return sendJson(400, { message: 'Invalid JSON body' })
        }

        try {
          const result = handle({
            method: request.method ?? 'GET',
            url,
            body,
            authorization: request.headers.authorization,
            language: request.headers['accept-language'],
            origin: request.headers.origin
          })
          if (!result) return next()
          if (!result.file) return sendJson(result.status, result.body)
          response.writeHead(result.status, { 'Content-Type': result.file.type }).end(result.file.data)
        } catch (error) {
          next(error)
        }
      })
    }
  }
}
