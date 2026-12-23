import { Hono, type Context } from "hono"

import type { AdminData, PortalData, PostDetail } from "../shared/model.js"
import { checkPassword, currentTokenHash, currentUser, hashPassword, login, logout, type SessionUser } from "./auth.js"
import type { Db, Row } from "./db.js"
import { appInput, documentInput, HttpError, password, postInput, text, userInput, username } from "./input.js"
import { prepareDatabase, type AdminSeed } from "./schema.js"

const APP_FIELDS = `id, name, description, url, category_id AS "categoryId", level, icon, color, logo_url AS "logoUrl"`
const APP_ORDER = `ORDER BY sort_order, name, id`
const POST_FIELDS = `id, kind, title, pinned, published_at AS "publishedAt"`
const POST_BODY = `body, image_url AS "imageUrl", video_url AS "videoUrl"`
const POST_ORDER = `ORDER BY pinned DESC, published_at DESC NULLS FIRST, id DESC`
const DOCUMENTS = `SELECT id, name, url, category_id AS "categoryId"`
const ACCESS_FIELDS = `audience, group_ids AS "groupIds"`

/** Điều kiện SQL duy nhất quyết định ai thấy gì; $1, $2 lấy từ viewerParams */
const VISIBLE = `(audience = 'everyone' OR (audience = 'members' AND $1::boolean) OR (audience = 'groups' AND group_ids && $2::int[]))`
const viewerParams = (user: SessionUser | null) => [user !== null, user?.group_ids ?? []]

async function readBody(c: Context) {
  const body: unknown = await c.req.json().catch(() => null)
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new HttpError(400, "Dữ liệu gửi lên không hợp lệ.")
  return body as Record<string, unknown>
}

function readId(c: Context) {
  const id = Number(c.req.param("id"))
  if (!Number.isInteger(id) || id < 1 || id >= 2 ** 31) throw new HttpError(404, "Không tìm thấy.")
  return id
}

/** Dòng vừa sửa/xóa phải có thật */
function found(rows: Row[]) {
  if (!rows.length) throw new HttpError(404, "Mục này không còn tồn tại.")
}

export function createApp(db: Db | null, adminSeed: AdminSeed) {
  // Lỗi khởi tạo không được nhớ lại: lần gọi sau thử lại từ đầu
  let ready: Promise<void> | null = null
  const prepare = (database: Db) =>
    (ready ??= prepareDatabase(database, adminSeed).catch((error) => {
      ready = null
      throw error
    }))

  const app = new Hono<{ Variables: { db: Db; admin: SessionUser } }>().basePath("/api")

  app.onError((error, c) => {
    if (error instanceof HttpError) return c.json({ message: error.message }, error.status)
    const code = String((error as { code?: unknown }).code ?? "")
    if (code === "23505") return c.json({ message: "Tên này đã được dùng." }, 409)
    if (code === "23503") return c.json({ message: "Danh mục đã chọn không còn tồn tại." }, 409)
    console.error(error)
    // Mã 23xxx/42xxx là lỗi truy vấn; còn lại từ tầng kết nối là database không sẵn sàng
    const offline = /^(08|53|57)|^E[A-Z_]+$/.test(code) || /timeout|terminated/i.test(error.message)
    return offline
      ? c.json({ message: "Chưa kết nối được dữ liệu. Thử lại sau ít phút." }, 503)
      : c.json({ message: "Có lỗi ở máy chủ. Thử lại sau." }, 500)
  })
  app.notFound((c) => c.json({ message: "Không tìm thấy." }, 404))

  app.use(async (c, next) => {
    c.header("Cache-Control", "no-store")
    c.header("X-Content-Type-Options", "nosniff")
    // Chặn trang web khác mượn phiên đăng nhập để ghi dữ liệu
    if (!["GET", "HEAD"].includes(c.req.method)) {
      const origin = c.req.header("origin")
      if (!origin || !URL.canParse(origin) || new URL(origin).host !== (c.req.header("host") ?? new URL(c.req.url).host)) {
        throw new HttpError(403, "Yêu cầu bị từ chối.")
      }
    }
    if (!db) throw new HttpError(503, "Chưa cấu hình cơ sở dữ liệu.")
    await prepare(db)
    c.set("db", db)
    await next()
  })

  // ---------- Cổng thông tin ----------

  app.get("/portal", async (c) => {
    const { db } = c.var
    const user = await currentUser(c, db, "portal")
    const viewer = viewerParams(user)
    const [categories, documentCategories, apps, posts, documents] = await Promise.all([
      db.query(`SELECT id, name FROM categories ORDER BY name`),
      db.query(`SELECT id, name FROM document_categories ORDER BY name`),
      db.query(`SELECT ${APP_FIELDS} FROM apps WHERE ${VISIBLE} ${APP_ORDER}`, viewer),
      db.query(`SELECT ${POST_FIELDS} FROM posts WHERE published AND ${VISIBLE} ${POST_ORDER} LIMIT 200`, viewer),
      db.query(`${DOCUMENTS} FROM documents WHERE ${VISIBLE} ORDER BY name, id`, viewer),
    ])
    return c.json({
      user: user && { username: user.username, displayName: user.display_name },
      categories,
      documentCategories,
      apps,
      posts,
      documents,
    } as PortalData)
  })

  app.get("/posts/:id", async (c) => {
    const { db } = c.var
    const viewer = viewerParams(await currentUser(c, db, "portal"))
    const [post] = await db.query(`SELECT ${POST_FIELDS}, ${POST_BODY} FROM posts WHERE published AND ${VISIBLE} AND id = $3`, [...viewer, readId(c)])
    if (!post) throw new HttpError(404, "Không tìm thấy bài viết.")
    return c.json(post as PostDetail)
  })

  for (const [path, kind] of [["", "portal"], ["/admin", "admin"]] as const) {
    app.post(`${path}/login`, async (c) => {
      const body = await readBody(c)
      await login(c, c.var.db, kind, username(body.username), typeof body.password === "string" ? body.password.slice(0, 200) : "")
      return c.json({ ok: true })
    })
    app.post(`${path}/logout`, async (c) => {
      await logout(c, c.var.db, kind)
      return c.json({ ok: true })
    })
  }

  // ---------- Quản trị: mọi đường dẫn khai báo dưới đây đều cần phiên quản trị ----------

  app.use("/admin/*", async (c, next) => {
    const admin = await currentUser(c, c.var.db, "admin")
    if (!admin) throw new HttpError(401, "Phiên quản trị đã hết. Hãy đăng nhập lại.")
    c.set("admin", admin)
    await next()
  })

  app.get("/admin/data", async (c) => {
    const { db, admin } = c.var
    const [categories, documentCategories, groups, apps, posts, documents, users] = await Promise.all([
      db.query(`SELECT id, name FROM categories ORDER BY name`),
      db.query(`SELECT id, name FROM document_categories ORDER BY name`),
      db.query(`SELECT id, name FROM groups ORDER BY name`),
      db.query(`SELECT ${APP_FIELDS}, ${ACCESS_FIELDS}, sort_order AS "sortOrder" FROM apps ${APP_ORDER}`),
      db.query(`SELECT ${POST_FIELDS}, ${POST_BODY}, ${ACCESS_FIELDS}, published FROM posts ${POST_ORDER}`),
      db.query(`${DOCUMENTS}, ${ACCESS_FIELDS} FROM documents ORDER BY name, id`),
      db.query(`SELECT id, username, display_name AS "displayName", group_ids AS "groupIds", disabled FROM users WHERE NOT is_admin ORDER BY username`),
    ])
    return c.json({
      username: admin.username,
      categories,
      documentCategories,
      groups,
      apps,
      posts,
      documents,
      users,
    } as AdminData)
  })

  app.post("/admin/password", async (c) => {
    const { db, admin } = c.var
    const body = await readBody(c)
    if (!(await checkPassword(String(body.current ?? ""), admin.password_hash))) throw new HttpError(400, "Mật khẩu hiện tại không đúng.")
    await db.query(`UPDATE users SET password_hash = $1 WHERE id = $2`, [await hashPassword(password(body.next)), admin.id])
    await db.query(`DELETE FROM sessions WHERE user_id = $1 AND token_hash <> $2`, [admin.id, currentTokenHash(c, "admin")])
    return c.json({ ok: true })
  })

  // Danh mục app, danh mục tài liệu và nhóm chỉ có tên
  for (const [path, table] of [["categories", "categories"], ["document-categories", "document_categories"], ["groups", "groups"]] as const) {
    app.post(`/admin/${path}`, async (c) => {
      const name = text((await readBody(c)).name, "tên", 60)
      const [row] = await c.var.db.query(`INSERT INTO ${table} (name) VALUES ($1) RETURNING id`, [name])
      return c.json(row, 201)
    })
    app.put(`/admin/${path}/:id`, async (c) => {
      const name = text((await readBody(c)).name, "tên", 60)
      found(await c.var.db.query(`UPDATE ${table} SET name = $1 WHERE id = $2 RETURNING id`, [name, readId(c)]))
      return c.json({ ok: true })
    })
  }

  app.delete("/admin/groups/:id", async (c) => {
    const id = readId(c)
    const [used] = await c.var.db.query(
      `SELECT 1 FROM (SELECT group_ids FROM users UNION ALL SELECT group_ids FROM apps UNION ALL SELECT group_ids FROM posts UNION ALL SELECT group_ids FROM documents) t WHERE $1::int = ANY (group_ids) LIMIT 1`,
      [id]
    )
    if (used) throw new HttpError(409, "Nhóm đang được dùng cho người dùng hoặc nội dung. Gỡ nhóm ở đó trước khi xóa.")
    found(await c.var.db.query(`DELETE FROM groups WHERE id = $1 RETURNING id`, [id]))
    return c.json({ ok: true })
  })

  app.post("/admin/apps", async (c) => {
    const a = appInput(await readBody(c))
    const [row] = await c.var.db.query(
      `INSERT INTO apps (name, description, url, category_id, level, icon, color, sort_order, audience, group_ids, logo_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::int[], $11) RETURNING id`,
      [a.name, a.description, a.url, a.categoryId, a.level, a.icon, a.color, a.sortOrder, a.audience, a.groupIds, a.logoUrl]
    )
    return c.json(row, 201)
  })

  app.put("/admin/apps/:id", async (c) => {
    const id = readId(c)
    const a = appInput(await readBody(c))
    found(
      await c.var.db.query(
        `UPDATE apps SET name = $1, description = $2, url = $3, category_id = $4, level = $5, icon = $6, color = $7, sort_order = $8,
           audience = $9, group_ids = $10::int[], logo_url = $11
         WHERE id = $12 RETURNING id`,
        [a.name, a.description, a.url, a.categoryId, a.level, a.icon, a.color, a.sortOrder, a.audience, a.groupIds, a.logoUrl, id]
      )
    )
    return c.json({ ok: true })
  })

  app.post("/admin/posts", async (c) => {
    const p = postInput(await readBody(c))
    const [row] = await c.var.db.query(
      `INSERT INTO posts (kind, title, body, pinned, published, published_at, audience, group_ids, image_url, video_url)
       VALUES ($1, $2, $3, $4, $5::boolean, CASE WHEN $5::boolean THEN now() END, $6, $7::int[], $8, $9) RETURNING id`,
      [p.kind, p.title, p.body, p.pinned, p.published, p.audience, p.groupIds, p.imageUrl, p.videoUrl]
    )
    return c.json(row, 201)
  })

  app.put("/admin/posts/:id", async (c) => {
    const id = readId(c)
    const p = postInput(await readBody(c))
    // Ngày đăng = lần đầu công khai, sửa bài sau đó không đổi ngày
    found(
      await c.var.db.query(
        `UPDATE posts SET kind = $1, title = $2, body = $3, pinned = $4, published = $5::boolean,
           published_at = CASE WHEN $5::boolean THEN coalesce(published_at, now()) ELSE published_at END,
           audience = $6, group_ids = $7::int[], image_url = $8, video_url = $9
         WHERE id = $10 RETURNING id`,
        [p.kind, p.title, p.body, p.pinned, p.published, p.audience, p.groupIds, p.imageUrl, p.videoUrl, id]
      )
    )
    return c.json({ ok: true })
  })

  app.post("/admin/documents", async (c) => {
    const d = documentInput(await readBody(c))
    const [row] = await c.var.db.query(
      `INSERT INTO documents (name, url, category_id, audience, group_ids) VALUES ($1, $2, $3, $4, $5::int[]) RETURNING id`,
      [d.name, d.url, d.categoryId, d.audience, d.groupIds]
    )
    return c.json(row, 201)
  })

  app.put("/admin/documents/:id", async (c) => {
    const id = readId(c)
    const d = documentInput(await readBody(c))
    found(
      await c.var.db.query(
        `UPDATE documents SET name = $1, url = $2, category_id = $3, audience = $4, group_ids = $5::int[] WHERE id = $6 RETURNING id`,
        [d.name, d.url, d.categoryId, d.audience, d.groupIds, id]
      )
    )
    return c.json({ ok: true })
  })

  for (const [path, table] of [["apps", "apps"], ["posts", "posts"], ["documents", "documents"], ["categories", "categories"], ["document-categories", "document_categories"]] as const) {
    app.delete(`/admin/${path}/:id`, async (c) => {
      found(await c.var.db.query(`DELETE FROM ${table} WHERE id = $1 RETURNING id`, [readId(c)]))
      return c.json({ ok: true })
    })
  }

  // Người dùng cổng thông tin. "NOT is_admin": không đụng được tài khoản quản trị từ đây
  app.post("/admin/users", async (c) => {
    const u = userInput(await readBody(c))
    const [row] = await c.var.db.query(
      `INSERT INTO users (username, display_name, group_ids, disabled, password_hash) VALUES ($1, $2, $3::int[], $4, $5) RETURNING id`,
      [u.username, u.displayName, u.groupIds, u.disabled, await hashPassword(password(u.password))]
    )
    return c.json(row, 201)
  })

  app.put("/admin/users/:id", async (c) => {
    const id = readId(c)
    const u = userInput(await readBody(c))
    const hash = u.password ? await hashPassword(u.password) : null
    await c.var.db.transaction(async (query) => {
      found(
        await query(
          `UPDATE users SET username = $1, display_name = $2, group_ids = $3::int[], disabled = $4, password_hash = coalesce($5, password_hash)
           WHERE id = $6 AND NOT is_admin RETURNING id`,
          [u.username, u.displayName, u.groupIds, u.disabled, hash, id]
        )
      )
      // Đổi mật khẩu hoặc khóa tài khoản: đăng xuất mọi thiết bị
      if (hash || u.disabled) await query(`DELETE FROM sessions WHERE user_id = $1`, [id])
    })
    return c.json({ ok: true })
  })

  app.delete("/admin/users/:id", async (c) => {
    found(await c.var.db.query(`DELETE FROM users WHERE id = $1 AND NOT is_admin RETURNING id`, [readId(c)]))
    return c.json({ ok: true })
  })

  return app
}
