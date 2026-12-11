import { Bell, House, LayoutGrid, Sparkles, type LucideIcon } from "lucide-react"

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Trang chủ", icon: House },
  { to: "/notifications", label: "Thông báo", icon: Bell },
  { to: "/apps", label: "Ứng dụng", icon: LayoutGrid },
  { to: "/utilities", label: "Tiện ích", icon: Sparkles },
]
