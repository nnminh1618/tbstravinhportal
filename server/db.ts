import { attachDatabasePool } from "@vercel/functions"
import pg from "pg"

export type Row = Record<string, any>
export type Query = <T extends Row = Row>(sql: string, params?: unknown[]) => Promise<T[]>
export type Db = { query: Query; transaction: <T>(run: (query: Query) => Promise<T>) => Promise<T> }

/** Postgres thật (Vercel). Chạy local và test dùng PGlite, xem server/dev.ts */
export function postgres(connectionString: string): Db {
  const pool = new pg.Pool({ connectionString, max: 3, idleTimeoutMillis: 5_000, connectionTimeoutMillis: 8_000 })
  // Kết nối nhàn rỗi bị cắt không được làm sập cả hàm
  pool.on("error", (error) => console.error("postgres pool", error.message))
  attachDatabasePool(pool)

  return {
    query: async (sql, params) => (await pool.query(sql, params)).rows,
    async transaction(run) {
      const client = await pool.connect()
      let broken: Error | undefined
      try {
        await client.query("BEGIN")
        const result = await run(async (sql, params) => (await client.query(sql, params)).rows)
        await client.query("COMMIT")
        return result
      } catch (error) {
        await client.query("ROLLBACK").catch((e: Error) => (broken = e))
        throw error
      } finally {
        client.release(broken)
      }
    },
  }
}
