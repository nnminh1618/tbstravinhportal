import { IconBuildingFactory2, IconUrgent, type Icon } from "@tabler/icons-react"

export type PortalApp = {
  id: string
  name: string
  fullName: string
  /** Luôn mở link gốc trong tab mới (không nhúng iframe) */
  url: string
  icon: Icon
  /** Màu ô icon, lấy từ theme */
  color: "tbsGreen.9" | "tbsLime.6"
}

export const APPS: PortalApp[] = [
  {
    id: "htql-mmtb",
    name: "HTQL MMTB",
    fullName: "Hệ thống quản lý máy móc thiết bị",
    url: "https://script.google.com/macros/s/AKfycbw9SeNTsTR02cwtJMW8pxsPaHBJ7p5oFyOaQVdRmjb39xVVv0LQjPN86fcr2iaL9-tm/exec",
    icon: IconBuildingFactory2,
    color: "tbsGreen.9",
  },
  {
    id: "andon",
    name: "ANDON",
    fullName: "Andon – Quản lý hiện trường",
    url: "https://script.google.com/macros/s/AKfycbyCglQ3mQ-SmkLHbfq32w92--VCpsQ0XMr_sf0jlZsQ3700GORZGCPeltRFSU68y2g0/exec",
    icon: IconUrgent,
    color: "tbsLime.6",
  },
]
