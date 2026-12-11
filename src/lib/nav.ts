import { Bell, House, LayoutGrid, Sparkles, type LucideIcon } from "lucide-react"

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Trang chủ", icon: House },
  { to: "/thong-bao", label: "Thông báo", icon: Bell },
  { to: "/app", label: "Ứng dụng", icon: LayoutGrid },
  { to: "/tien-ich", label: "Tiện ích", icon: Sparkles },
]
