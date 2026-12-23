import type { ColorKey, IconKey } from "@shared/model"

const parse = (url: string) => (URL.canParse(url) ? new URL(url) : null)

/** Link file trên GitHub (trang xem hoặc raw) → link ảnh qua jsDelivr; link khác giữ nguyên */
export function imageLink(url: string) {
  const link = parse(url)
  const path = link?.pathname.replace("/refs/heads/", "/").replace("/refs/tags/", "/") ?? ""
  const match =
    link?.hostname === "github.com"
      ? /^\/([^/]+)\/([^/]+)\/(?:blob|raw)\/([^/]+)\/(.+)$/.exec(path)
      : link?.hostname === "raw.githubusercontent.com"
        ? /^\/([^/]+)\/([^/]+)\/([^/]+)\/(.+)$/.exec(path)
        : null
  return match ? `https://cdn.jsdelivr.net/gh/${match[1]}/${match[2]}@${match[3]}/${match[4]}` : url
}

/** Địa chỉ trình phát nhúng cho video YouTube và Google Drive; null nếu chỉ mở được bằng link */
export function videoEmbed(url: string) {
  const link = parse(url)
  if (!link) return null
  const host = link.hostname.replace(/^(www|m)\./, "")
  const path = link.pathname.split("/").filter(Boolean)
  if (host === "youtu.be" || host === "youtube.com") {
    const id =
      host === "youtu.be" ? path[0] : path[0] === "watch" ? link.searchParams.get("v") : ["shorts", "live", "embed"].includes(path[0]!) ? path[1] : null
    return id && /^[\w-]+$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null
  }
  if (host === "drive.google.com" && path[0] === "file" && path[1] === "d" && path[2]) return `https://drive.google.com/file/d/${path[2]}/preview`
  return null
}

type DocumentKind = { label: string; icon: IconKey; color: ColorKey }

/** Loại tài liệu Google đoán từ link, để chọn icon và màu */
export function documentKind(url: string): DocumentKind {
  const link = parse(url)
  const [first] = link?.pathname.split("/").filter(Boolean) ?? []
  if (link?.hostname === "docs.google.com") {
    if (first === "document") return { label: "Google Docs", icon: "file", color: "blue" }
    if (first === "spreadsheets") return { label: "Google Sheets", icon: "chart-column", color: "green" }
    if (first === "presentation") return { label: "Google Slides", icon: "chart-pie", color: "amber" }
    if (first === "forms") return { label: "Google Forms", icon: "check-list", color: "violet" }
  }
  if (link?.hostname === "drive.google.com") {
    return link.pathname.includes("/folders/")
      ? { label: "Thư mục Drive", icon: "folder", color: "slate" }
      : { label: "Google Drive", icon: "cloud", color: "teal" }
  }
  return { label: link?.hostname ?? "Link", icon: "link", color: "sky" }
}
