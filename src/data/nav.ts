import { IconBell, IconHome, IconLayoutGrid, IconSparkles, type Icon } from "@tabler/icons-react"

export type NavItem = { to: string; label: string; icon: Icon }

export const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Trang chủ", icon: IconHome },
  { to: "/notifications", label: "Thông báo", icon: IconBell },
  { to: "/apps", label: "Ứng dụng", icon: IconLayoutGrid },
  { to: "/utilities", label: "Tiện ích", icon: IconSparkles },
]

export function isNavActive(pathname: string, to: string) {
  return pathname === to || (to !== "/" && pathname.startsWith(`${to}/`))
}
