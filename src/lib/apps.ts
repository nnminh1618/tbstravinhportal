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
}

export const APPS: PortalApp[] = [
  {
    id: "htql-mmtb",
    name: "HTQL MMTB",
    fullName: "Hệ thống quản lý máy móc thiết bị",
    description: "Theo dõi, bảo trì và quản lý máy móc thiết bị tại xưởng.",
    url: "https://script.google.com/macros/s/AKfycbw9SeNTsTR02cwtJMW8pxsPaHBJ7p5oFyOaQVdRmjb39xVVv0LQjPN86fcr2iaL9-tm/exec",
    icon: Factory,
    tone: "bg-gradient-to-br from-brand-green-2 to-brand-green text-brand-lime",
  },
  {
    id: "andon",
    name: "ANDON",
    fullName: "Andon – Quản lý hiện trường",
    description: "Báo động, ghi nhận và xử lý sự cố trên chuyền sản xuất.",
    url: "https://script.google.com/macros/s/AKfycbyCglQ3mQ-SmkLHbfq32w92--VCpsQ0XMr_sf0jlZsQ3700GORZGCPeltRFSU68y2g0/exec",
    icon: Siren,
    tone: "bg-gradient-to-br from-brand-lime to-brand-leaf text-primary-foreground",
  },
]
