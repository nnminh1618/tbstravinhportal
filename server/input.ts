import {
  AUDIENCES,
  COLOR_KEYS,
  ICON_KEYS,
  LEVELS,
  MIN_PASSWORD,
  POST_KINDS,
  type Access,
  type AppInput,
  type DocumentInput,
  type PostInput,
  type UserInput,
} from "../shared/model.js"

export class HttpError extends Error {
  constructor(
    readonly status: 400 | 401 | 403 | 404 | 409 | 429 | 503,
    message: string
  ) {
    super(message)
  }
}

type Body = Record<string, unknown>
const bad = (message: string) => new HttpError(400, message)

export function text(value: unknown, label: string, max: number, required = true) {
  const result = typeof value === "string" ? value.trim() : ""
  if (required && !result) throw bad(`Hãy nhập ${label}.`)
  if (result.length > max) throw bad(`Phần ${label} dài quá ${max} ký tự.`)
  return result
}

function oneOf<T extends string>(value: unknown, options: readonly T[], label: string) {
  if (!options.includes(value as T)) throw bad(`Hãy chọn ${label}.`)
  return value as T
}

const ids = (options: readonly { id: string }[]) => options.map(({ id }) => id)

const isId = (value: unknown): value is number => Number.isInteger(value) && (value as number) > 0 && (value as number) < 2 ** 31

function idList(value: unknown) {
  if (!Array.isArray(value) || !value.every(isId)) throw bad("Danh sách nhóm không hợp lệ.")
  return [...new Set(value)]
}

function access(body: Body): Access {
  const audience = oneOf(body.audience, ids(AUDIENCES), "ai được xem") as Access["audience"]
  const groupIds = audience === "groups" ? idList(body.groupIds) : []
  if (audience === "groups" && !groupIds.length) throw bad("Hãy chọn ít nhất một nhóm được xem.")
  return { audience, groupIds }
}

/** Mật khẩu giữ nguyên khoảng trắng người dùng gõ */
export function password(value: unknown) {
  if (typeof value !== "string" || value.length < MIN_PASSWORD) throw bad(`Mật khẩu cần ít nhất ${MIN_PASSWORD} ký tự.`)
  if (value.length > 200) throw bad("Mật khẩu quá dài.")
  return value
}

export const username = (value: unknown) => text(value, "tên đăng nhập", 50).toLowerCase()

/** Link phải là http(s); ảnh bắt buộc https vì trình duyệt chặn ảnh http trên trang https */
function link(value: unknown, label: string, protocols = ["https:", "http:"]) {
  const url = text(value, label, 2000)
  if (!URL.canParse(url) || !protocols.includes(new URL(url).protocol)) {
    throw bad(`Phần ${label} phải là link bắt đầu bằng ${protocols.map((protocol) => `${protocol}//`).join(" hoặc ")}`)
  }
  // Lưu dạng chuẩn hóa: "https:abc.com" hợp lệ nhưng trình duyệt lại hiểu là đường dẫn trong portal
  return new URL(url).href
}

const optional = (value: unknown, read: () => string) => (value === null || value === undefined || value === "" ? null : read())

function category(value: unknown) {
  if (value !== null && !isId(value)) throw bad("Danh mục không hợp lệ.")
  return value
}

export function appInput(body: Body): AppInput {
  const sortOrder = body.sortOrder ?? 0
  if (!Number.isInteger(sortOrder) || Math.abs(sortOrder as number) > 9999) throw bad("Thứ tự phải là số nguyên.")
  return {
    name: text(body.name, "tên app", 60),
    description: text(body.description, "mô tả", 200, false),
    url: link(body.url, "URL"),
    categoryId: category(body.categoryId),
    level: oneOf(body.level, ids(LEVELS), "cấp") as AppInput["level"],
    icon: oneOf(body.icon, ICON_KEYS, "icon"),
    color: oneOf(body.color, COLOR_KEYS, "màu nền"),
    sortOrder: sortOrder as number,
    logoUrl: optional(body.logoUrl, () => link(body.logoUrl, "link logo", ["https:"])),
    ...access(body),
  }
}

export function postInput(body: Body): PostInput {
  return {
    kind: oneOf(body.kind, ids(POST_KINDS), "loại bài") as PostInput["kind"],
    title: text(body.title, "tiêu đề", 200),
    body: text(body.body, "nội dung", 20_000, false),
    imageUrl: optional(body.imageUrl, () => link(body.imageUrl, "link ảnh", ["https:"])),
    videoUrl: optional(body.videoUrl, () => link(body.videoUrl, "link video")),
    pinned: body.pinned === true,
    published: body.published === true,
    ...access(body),
  }
}

export function documentInput(body: Body): DocumentInput {
  return {
    name: text(body.name, "tên tài liệu", 200),
    url: link(body.url, "link tài liệu"),
    categoryId: category(body.categoryId),
    ...access(body),
  }
}

export function userInput(body: Body): UserInput {
  return {
    username: username(body.username),
    displayName: text(body.displayName, "tên hiển thị", 100),
    groupIds: idList(body.groupIds),
    disabled: body.disabled === true,
    password: body.password ? password(body.password) : undefined,
  }
}
