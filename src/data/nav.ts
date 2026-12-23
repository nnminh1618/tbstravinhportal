import { Bell, Dots9, FolderOpen, House, Sparkles } from "@gravity-ui/icons"
import type { ComponentType, SVGProps } from "react"

export type Icon = ComponentType<SVGProps<SVGSVGElement>>

export const NAV_ITEMS: { to: string; label: string; icon: Icon }[] = [
  { to: "/", label: "Trang chủ", icon: House },
  { to: "/notifications", label: "Thông báo", icon: Bell },
  { to: "/apps", label: "Apps", icon: Dots9 },
  { to: "/documents", label: "Tài liệu", icon: FolderOpen },
  { to: "/utilities", label: "Tiện ích", icon: Sparkles },
]
