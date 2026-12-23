import { beforeAll, beforeEach, describe, expect, it } from "vitest"

import type { AdminData, AppInput, PortalData } from "../shared/model.js"
import { createApp } from "./app.js"
import type { Db } from "./db.js"
import { pglite } from "./dev.js"
import { MIGRATIONS, prepareDatabase } from "./schema.js"

const HOST = "http://localhost"
const ADMIN = { username: "Boss", password: "boss-password" }

let db: Db
let app: ReturnType<typeof createApp>

/** Trình duyệt giả: giữ cookie giữa các lần gọi */
function browser(ip = "1.1.1.1") {
  const cookies = new Map<string, string>()
  return async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const response = await app.request(`${HOST}/api${path}`, {
      method,
      headers: { host: "localhost", origin: HOST, "x-real-ip": ip, cookie: [...cookies].map(([k, v]) => `${k}=${v}`).join("; "), ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    for (const cookie of response.headers.getSetCookie()) {
      const [, name, value] = /^([^=]+)=([^;]*)/.exec(cookie)!
      if (value) cookies.set(name!, value)
      else cookies.delete(name!)
    }
    return response
  }
}

const adminBrowser = async () => {
  const call = browser("9.9.9.9")
  expect((await call("POST", "/admin/login", ADMIN)).status).toBe(200)
  return call
}
const portal = async (call: ReturnType<typeof browser>) => (await (await call("GET", "/portal")).json()) as PortalData
const appBody = (over: Partial<AppInput> = {}): AppInput => ({
  name: "App", description: "", url: "https://example.com/", categoryId: null, level: "chain", icon: "star", color: "blue", logoUrl: null,
  sortOrder: 0, audience: "everyone", groupIds: [], ...over,
})
const create = async (call: ReturnType<typeof browser>, path: string, body: unknown) => {
  const response = await call("POST", path, body)
  expect(response.status).toBe(201)
  return ((await response.json()) as { id: number }).id
}

beforeAll(async () => {
  db = pglite()
  app = createApp(db, ADMIN)
  await app.request(`${HOST}/api/portal`)
})
beforeEach(async () => {
  await db.query(`DELETE FROM login_attempts`)
  await db.query(`DELETE FROM users WHERE NOT is_admin`)
  await db.query(`DELETE FROM apps WHERE sort_order = 0`)
  await db.query(`DELETE FROM posts`)
  await db.query(`DELETE FROM documents`)
  await db.query(`DELETE FROM groups`)
})

describe("quyền xem", () => {
  it("khách thấy hai app có sẵn", async () => {
    const data = await portal(browser())
    expect(data.user).toBeNull()
    expect(data.apps.map((a) => [a.name, a.level])).toEqual([["HTQL MMTB", "factory"], ["ANDON", "factory"]])
  })

  it("app, bài viết và tài liệu theo đúng đối tượng được xem", async () => {
    const admin = await adminBrowser()
    const hr = await create(admin, "/admin/groups", { name: "Nhân sự" })
    const it_ = await create(admin, "/admin/groups", { name: "IT" })
    const user = { displayName: "U", password: "12345678", disabled: false }
    await create(admin, "/admin/users", { ...user, username: "hr", groupIds: [hr] })
    await create(admin, "/admin/users", { ...user, username: "it", groupIds: [it_] })
    await create(admin, "/admin/apps", appBody({ name: "HR", audience: "groups", groupIds: [hr] }))
    await create(admin, "/admin/apps", appBody({ name: "Members", audience: "members" }))
    const post = { kind: "news", body: "nội dung", pinned: false, published: true }
    const secret = await create(admin, "/admin/posts", { ...post, title: "Tin HR", audience: "groups", groupIds: [hr] })
    const draft = await create(admin, "/admin/posts", { ...post, title: "Nháp", published: false, audience: "everyone", groupIds: [] })
    await create(admin, "/admin/documents", { name: "Quy chế", url: "https://docs.google.com/document/d/1", categoryId: null, audience: "groups", groupIds: [hr] })

    const see = async (username?: string) => {
      const call = browser()
      if (username) expect((await call("POST", "/login", { username, password: "12345678" })).status).toBe(200)
      const data = await portal(call)
      return { apps: data.apps.map((a) => a.name).filter((n) => ["HR", "Members"].includes(n)), posts: data.posts.map((p) => p.title), documents: data.documents.map((d) => d.name), read: (await call("GET", `/posts/${secret}`)).status, draft: (await call("GET", `/posts/${draft}`)).status }
    }
    expect(await see()).toEqual({ apps: [], posts: [], documents: [], read: 404, draft: 404 })
    expect(await see("it")).toEqual({ apps: ["Members"], posts: [], documents: [], read: 404, draft: 404 })
    expect(await see("hr")).toEqual({ apps: ["HR", "Members"], posts: ["Tin HR"], documents: ["Quy chế"], read: 200, draft: 404 })
    expect((await admin("DELETE", `/admin/groups/${hr}`)).status).toBe(409)
  })
})

describe("đăng nhập", () => {
  it("mọi API quản trị đều chặn khách và người dùng thường", async () => {
    const admin = await adminBrowser()
    await create(admin, "/admin/users", { username: "u1", displayName: "U", password: "12345678", groupIds: [], disabled: false })
    const user = browser()
    expect((await user("POST", "/login", { username: "u1", password: "12345678" })).status).toBe(200)
    const routes = app.routes.filter((r) => r.path.startsWith("/api/admin/") && r.method !== "ALL" && !/log(in|out)$/.test(r.path))
    expect(routes.length).toBeGreaterThan(15)
    for (const { method, path } of routes) {
      const url = path.replace("/api", "").replace(":id", "1")
      const body = method === "GET" ? undefined : {}
      expect((await browser()(method, url, body)).status, `${method} ${path}`).toBe(401)
      expect((await user(method, url, body)).status, `${method} ${path}`).toBe(401)
    }
  })

  it("tài khoản quản trị và người dùng không dùng lẫn cửa đăng nhập", async () => {
    const admin = await adminBrowser()
    await create(admin, "/admin/users", { username: "u2", displayName: "U", password: "12345678", groupIds: [], disabled: false })
    expect((await browser()("POST", "/login", ADMIN)).status).toBe(401)
    expect((await browser()("POST", "/admin/login", { username: "u2", password: "12345678" })).status).toBe(401)
  })

  it("sai 5 lần thì khóa, kể cả gửi song song; nơi khác vẫn vào được", async () => {
    const wrong = { ...ADMIN, password: "sai" }
    const results = await Promise.all(Array.from({ length: 8 }, () => browser("6.6.6.6")("POST", "/admin/login", wrong)))
    expect(results.filter((r) => r.status === 401).length).toBe(5)
    expect((await browser("6.6.6.6")("POST", "/admin/login", ADMIN)).status).toBe(429)
    await adminBrowser()
  })

  it("khóa tài khoản hoặc đặt lại mật khẩu thì đăng xuất ngay", async () => {
    const admin = await adminBrowser()
    const body = { username: "u3", displayName: "U", groupIds: [], disabled: false }
    const id = await create(admin, "/admin/users", { ...body, password: "12345678" })
    const user = browser()
    await user("POST", "/login", { username: "u3", password: "12345678" })
    expect((await portal(user)).user?.username).toBe("u3")
    expect((await admin("PUT", `/admin/users/${id}`, { ...body, password: "87654321" })).status).toBe(200)
    expect((await portal(user)).user).toBeNull()
    await user("POST", "/login", { username: "u3", password: "87654321" })
    await admin("PUT", `/admin/users/${id}`, { ...body, disabled: true })
    expect((await portal(user)).user).toBeNull()
  })

  it("không sửa/xóa được tài khoản quản trị qua API người dùng", async () => {
    const admin = await adminBrowser()
    const [row] = await db.query(`SELECT id FROM users WHERE is_admin`)
    expect((await admin("DELETE", `/admin/users/${row!.id}`)).status).toBe(404)
    expect((await admin("PUT", `/admin/users/${row!.id}`, { username: "x", displayName: "x", groupIds: [], disabled: true })).status).toBe(404)
  })

  it("đổi mật khẩu quản trị; khởi động lại không trả về mật khẩu cũ", async () => {
    const admin = await adminBrowser()
    const other = await adminBrowser()
    expect((await admin("POST", "/admin/password", { current: "sai", next: "new-password" })).status).toBe(400)
    expect((await admin("POST", "/admin/password", { current: ADMIN.password, next: "new-password" })).status).toBe(200)
    expect((await admin("GET", "/admin/data")).status).toBe(200)
    expect((await other("GET", "/admin/data")).status).toBe(401)
    app = createApp(db, ADMIN)
    expect((await browser()("POST", "/admin/login", ADMIN)).status).toBe(401)
    expect((await admin("POST", "/admin/password", { current: "new-password", next: ADMIN.password })).status).toBe(200)
  })

  it("chặn ghi dữ liệu từ trang web khác", async () => {
    expect((await browser()("POST", "/admin/login", ADMIN, { origin: "https://evil.example" })).status).toBe(403)
    expect((await browser()("POST", "/admin/login", ADMIN, { origin: "null" })).status).toBe(403)
  })
})

describe("kiểm tra dữ liệu nhập", () => {
  it.each([
    ["URL javascript", { url: "javascript:alert(1)" }],
    ["thiếu cấp", { level: undefined }],
    ["cấp lạ", { level: "group" as never }],
    ["icon lạ", { icon: "nope" as never }],
    ["logo không phải https", { logoUrl: "http://example.com/a.png" }],
    ["logo dạng data:", { logoUrl: "data:image/png;base64,AAAA" }],
    ["nhóm trống", { audience: "groups" as const, groupIds: [] }],
  ])("từ chối %s", async (_, over) => {
    const admin = await adminBrowser()
    expect((await admin("POST", "/admin/apps", appBody(over))).status).toBe(400)
  })

  it("danh mục app và danh mục tài liệu tách riêng", async () => {
    const admin = await adminBrowser()
    const forApp = await create(admin, "/admin/categories", { name: "Chỉ app" })
    const forDocument = await create(admin, "/admin/document-categories", { name: "Chỉ tài liệu" })
    const id = await create(admin, "/admin/documents", { name: "D", url: "https://docs.google.com/document/d/1", categoryId: forDocument, audience: "everyone", groupIds: [] })
    const data = await portal(browser())
    expect(data.categories.map((c) => c.name)).toContain("Chỉ app")
    expect(data.categories.map((c) => c.name)).not.toContain("Chỉ tài liệu")
    expect(data.documentCategories.map((c) => c.name)).toEqual(["Chỉ tài liệu"])
    expect((await admin("DELETE", `/admin/categories/${forApp}`)).status).toBe(200)
    expect((await admin("DELETE", `/admin/document-categories/${forDocument}`)).status).toBe(200)
    expect((await portal(browser())).documents.find((d) => d.id === id)).toMatchObject({ categoryId: null })
  })

  it("nâng cấp database đang chạy: tài liệu giữ danh mục, app không đổi", async () => {
    const old = pglite()
    for (const statement of MIGRATIONS[0]!) await old.query(statement)
    await old.query(`CREATE TABLE schema_version (version int NOT NULL)`)
    await old.query(`INSERT INTO schema_version VALUES (1)`)
    await old.query(`INSERT INTO documents (name, url, category_id) VALUES ('A', 'x', 3), ('B', 'x', 2), ('C', 'x', NULL)`)
    await prepareDatabase(old, {})
    expect(await old.query(`SELECT d.name, c.name AS category FROM documents d LEFT JOIN document_categories c ON c.id = d.category_id ORDER BY d.name`)).toEqual([
      { name: "A", category: "Nhân sự" },
      { name: "B", category: "Hành chính" },
      { name: "C", category: null },
    ])
    expect(await old.query(`SELECT DISTINCT c.name FROM apps a JOIN categories c ON c.id = a.category_id`)).toEqual([{ name: "Sản xuất" }])
  })

  it("lưu link logo, ảnh, video; danh sách bài không kèm nội dung; xóa danh mục không xóa app", async () => {
    const admin = await adminBrowser()
    const logoUrl = "https://cdn.jsdelivr.net/gh/tbs/logo@1/a.png"
    const categoryId = await create(admin, "/admin/categories", { name: "Tạm" })
    const id = await create(admin, "/admin/apps", appBody({ logoUrl, categoryId }))
    const read = async () => ((await (await admin("GET", "/admin/data")).json()) as AdminData).apps.find((a) => a.id === id)!
    expect(await read()).toMatchObject({ logoUrl, categoryId })
    expect((await admin("PUT", `/admin/apps/${id}`, appBody({ logoUrl, categoryId, url: "https:example.com/x" }))).status).toBe(200)
    expect((await read()).url).toBe("https://example.com/x")
    await admin("DELETE", `/admin/categories/${categoryId}`)
    await admin("PUT", `/admin/apps/${id}`, appBody({ logoUrl: "" }))
    expect(await read()).toMatchObject({ logoUrl: null, categoryId: null })

    const media = { imageUrl: logoUrl, videoUrl: "https://youtu.be/dQw4w9WgXcQ" }
    const post = await create(admin, "/admin/posts", { kind: "news", title: "T", body: "dài", pinned: false, published: true, audience: "everyone", groupIds: [], ...media })
    const guest = browser()
    expect((await portal(guest)).posts[0]).not.toHaveProperty("body")
    expect(await (await guest("GET", `/posts/${post}`)).json()).toMatchObject({ body: "dài", ...media })
  })
})

it("chưa cấu hình database thì trả 503", async () => {
  expect((await createApp(null, {}).request(`${HOST}/api/portal`)).status).toBe(503)
})
