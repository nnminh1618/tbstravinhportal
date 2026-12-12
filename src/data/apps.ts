import { Bulb, Gear } from "@gravity-ui/icons"

import type { Icon } from "./nav"

export type PortalApp = {
  id: string
  name: string
  fullName: string
  /** Link gốc – luôn mở ở tab mới */
  url: string
  icon: Icon
  /** Nền ô icon: xanh TBS hoặc lime TBS */
  tone: "green" | "lime"
}

export const APPS: PortalApp[] = [
  {
    id: "htql-mmtb",
    name: "HTQL MMTB",
    fullName: "Hệ thống quản lý máy móc thiết bị",
    url: "https://script.google.com/macros/s/AKfycbw9SeNTsTR02cwtJMW8pxsPaHBJ7p5oFyOaQVdRmjb39xVVv0LQjPN86fcr2iaL9-tm/exec",
    icon: Gear,
    tone: "green",
  },
  {
    id: "andon",
    name: "ANDON",
    fullName: "Andon – Quản lý hiện trường",
    url: "https://script.google.com/macros/s/AKfycbyCglQ3mQ-SmkLHbfq32w92--VCpsQ0XMr_sf0jlZsQ3700GORZGCPeltRFSU68y2g0/exec",
    icon: Bulb,
    tone: "lime",
  },
]
