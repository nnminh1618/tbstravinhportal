import { TrafficLight, Wrench } from "@gravity-ui/icons"

import type { Icon } from "./nav"

export type PortalApp = {
  id: string
  name: string
  description: string
  /** Link gốc – luôn mở ở tab mới */
  url: string
  icon: Icon
  /** Nền ô icon riêng cho từng app (class Tailwind: gradient dọc) */
  tile: string
}

export const APPS: PortalApp[] = [
  {
    id: "htql-mmtb",
    name: "HTQL MMTB",
    description: "Hệ thống quản lý máy móc thiết bị",
    url: "https://script.google.com/macros/s/AKfycbw9SeNTsTR02cwtJMW8pxsPaHBJ7p5oFyOaQVdRmjb39xVVv0LQjPN86fcr2iaL9-tm/exec",
    icon: Wrench,
    tile: "from-sky-400 to-blue-600",
  },
  {
    id: "andon",
    name: "ANDON",
    description: "Quản lý hiện trường",
    url: "https://script.google.com/macros/s/AKfycbyCglQ3mQ-SmkLHbfq32w92--VCpsQ0XMr_sf0jlZsQ3700GORZGCPeltRFSU68y2g0/exec",
    icon: TrafficLight,
    tile: "from-amber-400 to-orange-600",
  },
]
