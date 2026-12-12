import { Link, useLocation } from "react-router-dom"

import { NAV_ITEMS } from "@/data/nav"

const WIDTH = 100 / NAV_ITEMS.length

/** Thanh điều hướng dưới trên điện thoại; viên nền trượt theo mục đang chọn */
export function BottomNav() {
  const { pathname } = useLocation()
  const index = NAV_ITEMS.findIndex(({ to }) => to === pathname)

  return (
    <nav
      aria-label="Menu chính"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-separator bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="relative grid h-16" style={{ gridTemplateColumns: `repeat(${NAV_ITEMS.length}, 1fr)` }}>
        {index >= 0 && (
          <span
            aria-hidden
            className="absolute top-2 h-8 w-14 -translate-x-1/2 rounded-full bg-accent transition-[left] duration-300 ease-out motion-reduce:transition-none"
            style={{ left: `${index * WIDTH + WIDTH / 2}%` }}
          />
        )}
        {NAV_ITEMS.map(({ to, label, icon: Icon }, i) => {
          const active = i === index
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center justify-start gap-1 pt-2 text-[11px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus ${
                active ? "text-accent" : "text-muted"
              }`}
            >
              <span className="grid h-8 w-14 place-items-center">
                <Icon aria-hidden className={`size-5 transition-colors ${active ? "text-tbs-lime" : ""}`} />
              </span>
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
