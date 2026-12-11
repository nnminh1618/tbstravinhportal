import { Factory, Siren, type LucideIcon } from "lucide-react"

export type PortalApp = {
  id: string
  name: string
  fullName: string
  description: string
  url: string
  icon: LucideIcon
  /** Tailwind classes cho ô icon */
  tone: string
  /**
   * true  → có thể mở ngay trong portal (iframe).
   * false → trang đích chặn nhúng (X-Frame-Options), luôn mở tab mới.
   * Với Google Apps Script: thêm
   *   .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
   * trong doGet() để cho phép nhúng.
   */
  embeddable: boolean
}

export const APPS: PortalApp[] = [
  {
    id: "htql-mmtb",
    name: "HTQL MMTB",
    fullName: "Hệ thống quản lý máy móc thiết bị",
    description: "Theo dõi, bảo trì và quản lý máy móc thiết bị tại xưởng.",
    url: "https://script.google.com/macros/s/AKfycbw9SeNTsTR02cwtJMW8pxsPaHBJ7p5oFyOaQVdRmjb39xVVv0LQjPN86fcr2iaL9-tm/exec",
    icon: Factory,
    tone: "bg-brand-green text-brand-lime",
    embeddable: true,
  },
  {
    id: "andon",
    name: "ANDON",
    fullName: "Andon – Quản lý hiện trường",
    description: "Báo động, ghi nhận và xử lý sự cố trên chuyền sản xuất.",
    url: "https://script.google.com/macros/s/AKfycbyCglQ3mQ-SmkLHbfq32w92--VCpsQ0XMr_sf0jlZsQ3700GORZGCPeltRFSU68y2g0/exec",
    icon: Siren,
    tone: "bg-brand-lime text-brand-green",
    embeddable: false,
  },
]

export function getApp(id: string | undefined) {
  return APPS.find((a) => a.id === id)
}
