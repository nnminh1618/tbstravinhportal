import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import type { Context } from "hono"
import { deleteCookie, getCookie, setCookie } from "hono/cookie"

import type { Db } from "./db.js"
import { HttpError } from "./input.js"

export type SessionKind = "portal" | "admin"
export type SessionUser = { id: number; username: string; display_name: string; password_hash: string; group_ids: number[] }

const COOKIES = {
  portal: { name: "tbs_portal", path: "/api", maxAge: 30 * 24 * 3600 },
  admin: { name: "tbs_admin", path: "/api/admin", maxAge: 12 * 3600 },
}
const WINDOW = "15 minutes"
const MAX_PER_IP = 5
const MAX_PER_USERNAME = 30

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, 32, { N: 32768, maxmem: 64 * 1024 * 1024 }, (error, key) => (error ? reject(error) : resolve(key)))
  )

export async function hashPassword(password: string) {
  const salt = randomBytes(16)
  return `${salt.toString("base64")}.${(await derive(password, salt)).toString("base64")}`
}

export async function checkPassword(password: string, stored: string) {
  const [salt = "", key = ""] = stored.split(".")
  const expected = Buffer.from(key, "base64")
  const actual = await derive(password, Buffer.from(salt, "base64"))
  return expected.length === actual.length && timingSafeEqual(expected, actual)
}

/** Không phải mật khẩu của ai: để tên không tồn tại cũng tốn thời gian như tên có thật */
const DUMMY_HASH = `${Buffer.alloc(16).toString("base64")}.${Buffer.alloc(32).toString("base64")}`

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex")

const cookieOptions = (c: Context, kind: SessionKind) => ({
  path: COOKIES[kind].path,
  httpOnly: true,
  sameSite: "Strict" as const,
  secure: new URL(c.req.url).hostname !== "localhost",
})

/** IP do Vercel ghi (tên miền trỏ thẳng về Vercel, không qua proxy khác) */
const clientIp = (c: Context) => c.req.header("x-real-ip") ?? c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ?? "local"

export async function login(c: Context, db: Db, kind: SessionKind, username: string, password: string) {
  const ip = clientIp(c)
  // Ghi lượt thử TRƯỚC khi so mật khẩu và chỉ đếm tới chính lượt này, để gửi song song không lách được giới hạn
  const [attempt] = await db.query(`INSERT INTO login_attempts (kind, username, ip) VALUES ($1, $2, $3) RETURNING id`, [kind, username, ip])
  const [count] = await db.query<{ total: number; by_ip: number }>(
    `SELECT count(*)::int AS total, (count(*) FILTER (WHERE ip = $3))::int AS by_ip
     FROM login_attempts WHERE kind = $1 AND username = $2 AND at > now() - interval '${WINDOW}' AND id <= $4`,
    [kind, username, ip, attempt!.id]
  )
  if (count!.by_ip > MAX_PER_IP || count!.total > MAX_PER_USERNAME) {
    await db.query(`DELETE FROM login_attempts WHERE id = $1`, [attempt!.id])
    throw new HttpError(429, "Đăng nhập sai quá nhiều lần. Thử lại sau 15 phút.")
  }

  const [user] = await db.query<SessionUser>(`SELECT * FROM users WHERE username = $1 AND is_admin = $2 AND NOT disabled`, [username, kind === "admin"])
  const valid = await checkPassword(password, user?.password_hash ?? DUMMY_HASH)
  if (!user || !valid) throw new HttpError(401, "Sai tên đăng nhập hoặc mật khẩu.")

  await db.query(`DELETE FROM login_attempts WHERE (kind = $1 AND username = $2 AND ip = $3) OR at < now() - interval '1 day'`, [kind, username, ip])
  await db.query(`DELETE FROM sessions WHERE expires_at < now()`)

  const token = randomBytes(32).toString("base64url")
  const { name, maxAge } = COOKIES[kind]
  // Kiểm lại lúc ghi: mật khẩu vừa bị đặt lại hoặc tài khoản vừa bị khóa thì không tạo phiên
  const created = await db.query(
    `INSERT INTO sessions (token_hash, user_id, kind, expires_at)
     SELECT $1::text, id, $2::text, now() + $3::int * interval '1 second' FROM users
     WHERE id = $4 AND password_hash = $5 AND NOT disabled FOR UPDATE
     RETURNING token_hash`,
    [hashToken(token), kind, maxAge, user.id, user.password_hash]
  )
  if (!created.length) throw new HttpError(401, "Sai tên đăng nhập hoặc mật khẩu.")
  setCookie(c, name, token, { ...cookieOptions(c, kind), maxAge })
}

/** Người dùng của phiên hiện tại; cookie hết hạn bị xóa và coi như chưa đăng nhập */
export async function currentUser(c: Context, db: Db, kind: SessionKind) {
  const token = getCookie(c, COOKIES[kind].name)
  if (!token) return null
  const [user] = await db.query<SessionUser>(
    `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.kind = $2 AND s.expires_at > now() AND NOT u.disabled AND u.is_admin = $3`,
    [hashToken(token), kind, kind === "admin"]
  )
  if (!user) deleteCookie(c, COOKIES[kind].name, cookieOptions(c, kind))
  return user ?? null
}

export async function logout(c: Context, db: Db, kind: SessionKind) {
  const token = getCookie(c, COOKIES[kind].name)
  if (token) await db.query(`DELETE FROM sessions WHERE token_hash = $1`, [hashToken(token)])
  deleteCookie(c, COOKIES[kind].name, cookieOptions(c, kind))
}

export const currentTokenHash = (c: Context, kind: SessionKind) => hashToken(getCookie(c, COOKIES[kind].name) ?? "")
