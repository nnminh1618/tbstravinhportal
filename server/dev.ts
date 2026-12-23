import { PGlite } from "@electric-sql/pglite"
import { getRequestListener } from "@hono/node-server"
import { loadEnv, type Plugin } from "vite"

import type { Db } from "./db.js"

/** Postgres chạy trong tiến trình cho máy dev và test (không cần cài database). Bỏ trống thư mục = chỉ trong bộ nhớ */
export function pglite(directory?: string): Db {
  const db = new PGlite(directory)
  return {
    query: async <T>(sql: string, params?: unknown[]) => (await db.query<T>(sql, params)).rows,
    transaction: (run) => db.transaction((tx) => run(async <T>(sql: string, params?: unknown[]) => (await tx.query<T>(sql, params)).rows)) as never,
  }
}

/** `npm run dev`: phục vụ /api và /admin giống Vercel, dữ liệu lưu ở .data/ */
export function devApi(): Plugin {
  return {
    name: "dev-api",
    apply: "serve",
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, "ADMIN_")
      let db: Db | undefined
      let current: { module: object; listener: ReturnType<typeof getRequestListener> } | undefined

      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0]
        if (path === "/admin" || path === "/admin/") req.url = "/admin.html"
        if (!path?.startsWith("/api/")) return next()
        try {
          const module = (await server.ssrLoadModule("/server/app.ts")) as typeof import("./app.js")
          if (current?.module !== module) {
            const app = module.createApp((db ??= pglite(".data")), { username: env.ADMIN_USERNAME, password: env.ADMIN_PASSWORD })
            current = { module, listener: getRequestListener((request) => app.fetch(request)) }
          }
          await current.listener(req, res)
        } catch (error) {
          next(error)
        }
      })
    },
  }
}
