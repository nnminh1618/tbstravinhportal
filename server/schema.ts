import { hashPassword } from "./auth.js"
import type { Db } from "./db.js"

const SCRIPT_URL = "https://script.google.com/macros/s"

/**
 * Mỗi phần tử là một phiên bản cấu trúc dữ liệu, chạy đúng một lần theo thứ tự.
 * Muốn đổi cấu trúc: THÊM phần tử mới ở cuối, không sửa phần tử đã phát hành.
 */
export const MIGRATIONS: string[][] = [
  [
    `CREATE TABLE groups (id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text NOT NULL UNIQUE)`,
    `CREATE TABLE users (
      id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      username text NOT NULL UNIQUE,
      display_name text NOT NULL,
      password_hash text NOT NULL,
      is_admin boolean NOT NULL DEFAULT false,
      disabled boolean NOT NULL DEFAULT false,
      group_ids int[] NOT NULL DEFAULT '{}'
    )`,
    `CREATE TABLE sessions (
      token_hash text PRIMARY KEY,
      user_id int NOT NULL REFERENCES users ON DELETE CASCADE,
      kind text NOT NULL CHECK (kind IN ('portal', 'admin')),
      expires_at timestamptz NOT NULL
    )`,
    `CREATE INDEX ON sessions (user_id)`,
    `CREATE TABLE login_attempts (
      id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      kind text NOT NULL, username text NOT NULL, ip text NOT NULL,
      at timestamptz NOT NULL DEFAULT now()
    )`,
    `CREATE INDEX ON login_attempts (kind, username, at)`,
    `CREATE TABLE categories (id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text NOT NULL UNIQUE)`,
    `CREATE TABLE apps (
      id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      name text NOT NULL,
      description text NOT NULL DEFAULT '',
      url text NOT NULL,
      category_id int REFERENCES categories ON DELETE SET NULL,
      level text NOT NULL CHECK (level IN ('factory', 'chain', 'sector')),
      icon text NOT NULL,
      color text NOT NULL,
      logo_url text,
      sort_order int NOT NULL DEFAULT 0,
      audience text NOT NULL DEFAULT 'everyone' CHECK (audience IN ('everyone', 'members', 'groups')),
      group_ids int[] NOT NULL DEFAULT '{}'
    )`,
    `CREATE TABLE posts (
      id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      kind text NOT NULL CHECK (kind IN ('news', 'notice')),
      title text NOT NULL,
      body text NOT NULL DEFAULT '',
      image_url text,
      video_url text,
      pinned boolean NOT NULL DEFAULT false,
      published boolean NOT NULL DEFAULT false,
      published_at timestamptz,
      audience text NOT NULL DEFAULT 'everyone' CHECK (audience IN ('everyone', 'members', 'groups')),
      group_ids int[] NOT NULL DEFAULT '{}'
    )`,
    `CREATE TABLE documents (
      id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      name text NOT NULL,
      url text NOT NULL,
      category_id int REFERENCES categories ON DELETE SET NULL,
      audience text NOT NULL DEFAULT 'everyone' CHECK (audience IN ('everyone', 'members', 'groups')),
      group_ids int[] NOT NULL DEFAULT '{}'
    )`,
    `INSERT INTO categories (name) VALUES ('Sản xuất'), ('Hành chính'), ('Nhân sự')`,
    `INSERT INTO apps (name, description, url, category_id, level, icon, color, sort_order)
     SELECT a.name, a.description, a.url, c.id, 'factory', a.icon, a.color, a.sort_order
     FROM (VALUES
       ('HTQL MMTB', 'Hệ thống quản lý máy móc thiết bị', '${SCRIPT_URL}/AKfycbw9SeNTsTR02cwtJMW8pxsPaHBJ7p5oFyOaQVdRmjb39xVVv0LQjPN86fcr2iaL9-tm/exec', 'wrench', 'sky', 1),
       ('ANDON', 'Quản lý hiện trường', '${SCRIPT_URL}/AKfycbyCglQ3mQ-SmkLHbfq32w92--VCpsQ0XMr_sf0jlZsQ3700GORZGCPeltRFSU68y2g0/exec', 'traffic-light', 'orange', 2)
     ) AS a (name, description, url, icon, color, sort_order), categories c WHERE c.name = 'Sản xuất'`,
  ],
  // Tài liệu có danh mục riêng, bảng categories chỉ còn của app; tài liệu đã phân loại giữ nguyên tên danh mục
  [
    `CREATE TABLE document_categories (id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name text NOT NULL UNIQUE)`,
    `INSERT INTO document_categories (name) SELECT name FROM categories WHERE id IN (SELECT category_id FROM documents) ORDER BY id`,
    `ALTER TABLE documents DROP CONSTRAINT documents_category_id_fkey`,
    `UPDATE documents d SET category_id = n.id FROM categories o JOIN document_categories n ON n.name = o.name WHERE o.id = d.category_id`,
    `ALTER TABLE documents ADD FOREIGN KEY (category_id) REFERENCES document_categories ON DELETE SET NULL`,
  ],
]

export type AdminSeed = { username?: string; password?: string }

/** Tạo/nâng cấp bảng và tài khoản quản trị đầu tiên; khóa để nhiều hàm chạy cùng lúc không giẫm nhau */
export async function prepareDatabase(db: Db, admin: AdminSeed) {
  await db.transaction(async (query) => {
    await query(`SELECT pg_advisory_xact_lock(727401)`)
    await query(`CREATE TABLE IF NOT EXISTS schema_version (version int NOT NULL)`)
    const [row] = await query<{ version: number }>(`SELECT coalesce(max(version), 0)::int AS version FROM schema_version`)
    for (let version = row!.version; version < MIGRATIONS.length; version++) {
      for (const statement of MIGRATIONS[version]!) await query(statement)
      await query(`INSERT INTO schema_version VALUES ($1)`, [version + 1])
    }

    // Chỉ khi CHƯA có tài khoản quản trị nào: đổi biến môi trường sau đó không đổi được mật khẩu
    if (admin.username && admin.password && !(await query(`SELECT 1 FROM users WHERE is_admin`)).length) {
      await query(`INSERT INTO users (username, display_name, password_hash, is_admin) VALUES ($1, $1, $2, true)`, [
        admin.username.trim().toLowerCase(),
        await hashPassword(admin.password),
      ])
    }
  })
}
