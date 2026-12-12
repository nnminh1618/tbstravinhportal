import { Link, NavLink } from "react-router-dom"

import { BrandLockup } from "@/components/BrandLockup"
import { NAV_ITEMS } from "@/data/nav"

/** Menu bên trái cố định trên máy tính */
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-68 flex-col border-r border-separator bg-surface md:flex">
      <Link to="/" className="flex h-20 items-center px-6" aria-label="Trang chủ">
        <BrandLockup />
      </Link>

      <nav aria-label="Menu chính" className="flex flex-1 flex-col gap-1 px-3 py-2">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                isActive ? "bg-accent text-accent-foreground [&>svg]:text-tbs-lime" : "text-muted hover:bg-default hover:text-foreground"
              }`
            }
          >
            <Icon className="size-4.5" aria-hidden />
            {label}
          </NavLink>
        ))}
      </nav>

      <p className="px-6 py-5 text-xs text-muted">© {new Date().getFullYear()} TBS Group</p>
    </aside>
  )
}
