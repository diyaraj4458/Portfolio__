import type { IncomingMessage, ServerResponse } from 'node:http'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

function readJsonBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer) => chunks.push(chunk))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim()
      if (!raw) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch {
        resolve(raw)
      }
    })
    req.on('error', reject)
  })
}

function localContactApiPlugin(mode: string): Plugin {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), '')
      for (const key of [
        'SMTP_HOST',
        'SMTP_PORT',
        'SMTP_SECURE',
        'SMTP_USER',
        'SMTP_PASS',
        'CONTACT_TO_EMAIL',
      ]) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key]
        }
      }

      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (!req.url || (req.url !== '/' && !req.url.startsWith('/?'))) {
          next()
          return
        }

        try {
          const body = await readJsonBody(req)
          const mod = await server.ssrLoadModule('/api/contact.ts')
          const handler = mod.default as (
            request: IncomingMessage & { body: unknown },
            response: ServerResponse & {
              status: (code: number) => unknown
              json: (payload: unknown) => void
            },
          ) => Promise<void>

          const wrappedReq = Object.assign(req, { body })
          const wrappedRes = Object.assign(res, {
            status(code: number) {
              res.statusCode = code
              return wrappedRes
            },
            json(payload: unknown) {
              if (!res.headersSent) {
                res.setHeader('Content-Type', 'application/json')
              }
              res.end(JSON.stringify(payload))
            },
          })

          await handler(wrappedReq, wrappedRes)
        } catch (err) {
          console.error('Local /api/contact dev middleware error:', err)
          if (!res.headersSent) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Local API error.' }))
          }
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localContactApiPlugin(mode)],
}))
