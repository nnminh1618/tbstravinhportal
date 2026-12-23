/** Kiểu dữ liệu và danh mục cố định dùng chung cho API, cổng thông tin và trang quản trị */

export const LEVELS = [
  { id: "factory", label: "Nhà máy" },
  { id: "chain", label: "Chuỗi" },
  { id: "sector", label: "Ngành" },
] as const
export type Level = (typeof LEVELS)[number]["id"]

export const POST_KINDS = [
  { id: "notice", label: "Thông báo" },
  { id: "news", label: "Tin tức" },
] as const
export type PostKind = (typeof POST_KINDS)[number]["id"]

export const AUDIENCES = [
  { id: "everyone", label: "Mọi người (kể cả chưa đăng nhập)" },
  { id: "members", label: "Người đã đăng nhập" },
  { id: "groups", label: "Chỉ các nhóm được chọn" },
] as const
export type Audience = (typeof AUDIENCES)[number]["id"]

/** Khóa icon lưu trong dữ liệu; hình tương ứng ở src/data/appIcons.ts */
export const ICON_KEYS = [
  "wrench", "traffic-light", "factory", "gear", "worker", "hammer", "speedometer", "stopwatch", "cube", "box", "boxes", "pipeline",
  "scissors", "shirt", "palette", "flask", "microscope", "magnet", "bolt", "power", "flame", "droplet", "snowflake", "sun",
  "chart-column", "chart-line", "chart-pie", "chart-mixed", "pulse", "target", "calculator", "database", "server", "cloud", "cpu", "display",
  "smartphone", "printer", "qr-code", "code", "globe", "link", "puzzle", "robot", "person", "persons", "badge", "graduation",
  "briefcase", "suitcase", "calendar", "clock", "alarm", "check-list", "check", "seal", "file", "file-check", "folder", "archive",
  "tray", "book", "books", "receipt", "money", "card", "percent", "cart", "bag", "tag", "gift", "medal",
  "envelope", "comments", "megaphone", "bell", "phone", "headphones", "camera", "video", "map-pin", "route", "car", "plane",
  "house", "cup", "heart", "health", "pill", "life-ring", "shield", "lock", "key", "fingerprint", "eye", "warning",
  "bulb", "rocket", "star", "sparkles", "flag", "layers", "hierarchy", "scales",
] as const
export type IconKey = (typeof ICON_KEYS)[number]

export const COLOR_KEYS = ["sky", "blue", "indigo", "violet", "pink", "red", "orange", "amber", "green", "teal", "cyan", "slate"] as const
export type ColorKey = (typeof COLOR_KEYS)[number]

/** Ai được xem một nội dung */
export type Access = { audience: Audience; groupIds: number[] }

export type Category = { id: number; name: string }
export type Group = { id: number; name: string }

export type PortalApp = {
  id: number
  name: string
  description: string
  url: string
  categoryId: number | null
  level: Level
  icon: IconKey
  color: ColorKey
  /** Link ảnh logo; null thì dùng icon + màu */
  logoUrl: string | null
}

/** Bài trong danh sách; nội dung chỉ tải khi mở bài (PostDetail) */
export type Post = { id: number; kind: PostKind; title: string; pinned: boolean; publishedAt: string }
export type PostDetail = Post & { body: string; imageUrl: string | null; videoUrl: string | null }

/** Tài liệu là link Google (Docs, Sheets, Drive...) */
export type PortalDocument = { id: number; name: string; url: string; categoryId: number | null }

export type PortalUser = { username: string; displayName: string }

export type PortalData = { user: PortalUser | null; categories: Category[]; documentCategories: Category[]; apps: PortalApp[]; posts: Post[]; documents: PortalDocument[] }

export type AdminApp = PortalApp & Access & { sortOrder: number }
export type AdminPost = Omit<PostDetail, "publishedAt"> & Access & { published: boolean; publishedAt: string | null }
export type AdminDocument = PortalDocument & Access
export type AdminUser = PortalUser & { id: number; groupIds: number[]; disabled: boolean }

export type AdminData = {
  username: string
  /** Danh mục của app; tài liệu có danh sách riêng */
  categories: Category[]
  documentCategories: Category[]
  groups: Group[]
  apps: AdminApp[]
  posts: AdminPost[]
  documents: AdminDocument[]
  users: AdminUser[]
}

export type AppInput = Omit<AdminApp, "id">
export type DocumentInput = Omit<AdminDocument, "id">
export type PostInput = Omit<AdminPost, "id" | "publishedAt">
/** password: bắt buộc khi tạo, bỏ trống khi sửa = giữ mật khẩu cũ */
export type UserInput = Omit<AdminUser, "id"> & { password?: string }

export const MIN_PASSWORD = 8
