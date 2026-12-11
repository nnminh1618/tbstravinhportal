import { useEffect } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"

import { BrandLogo } from "@/components/brand-logo"
import { Separator } from "@/components/ui/separator"
import { NAV_ITEMS } from "@/lib/nav"
import { cn } from "@/lib/utils"

export function AppShell() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="min-h-dvh bg-background">
      <DesktopSidebar />

      <MobileHeader />

      <main className="pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-0 md:pl-72">
        <Outlet />
      </main>

      <MobileBottomNav />
    </div>
  )
}

/** Logo đầy đủ + tên cổng thông tin hai dòng */
function BrandLockup({ className, logoClassName }: { className?: string; logoClassName?: string }) {
  return (
    <Link
      to="/"
      aria-label="Trang chủ"
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className
      )}
    >
      <BrandLogo className={cn("h-9", logoClassName)} />
      <Separator orientation="vertical" className="h-8! bg-border" />
      <span className="leading-tight whitespace-nowrap">
        <span className="block text-sm font-bold tracking-wide text-primary">TBS TRÀ VINH</span>
        <span className="block text-xs font-medium tracking-wider text-muted-foreground">CỔNG THÔNG TIN NỘI BỘ</span>
      </span>
    </Link>
  )
}

function MobileHeader() {
  return (
    <header className="pt-safe sticky top-0 z-40 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70 md:hidden">
      <div className="pl-safe pr-safe flex h-16 items-center">
        <BrandLockup />
      </div>
      {/* Vạch nhấn thương hiệu thay cho viền xám */}
      <div className="h-0.5 bg-gradient-to-r from-brand-green via-brand-leaf to-brand-lime" />
    </header>
  )
}

function MobileBottomNav() {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] md:hidden"
    >
      <ul className="pointer-events-auto mx-auto grid max-w-md grid-cols-4 gap-1 rounded-2xl border bg-card/90 p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === "/"}
              className={cn(
                "group flex h-14 flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium text-muted-foreground transition-all duration-200 outline-none",
                "active:scale-95 focus-visible:ring-[3px] focus-visible:ring-ring/50",
                "aria-[current=page]:bg-gradient-to-b aria-[current=page]:from-brand-green-2 aria-[current=page]:to-brand-green aria-[current=page]:font-semibold aria-[current=page]:text-primary-foreground aria-[current=page]:shadow-md aria-[current=page]:shadow-brand-green/30"
              )}
            >
              <Icon className="size-5 transition-transform group-aria-[current=page]:-translate-y-px group-aria-[current=page]:text-brand-lime" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function DesktopSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r bg-sidebar md:flex">
      <div className="px-4 pt-5 pb-4">
        <BrandLockup className="p-1" />
      </div>
      <div className="mx-4 h-0.5 rounded-full bg-gradient-to-r from-brand-green via-brand-leaf to-brand-lime" />
      <nav aria-label="Điều hướng chính" className="flex-1 space-y-1 p-3 pt-4">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={cn(
              "group relative flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-sidebar-foreground/70 transition-colors outline-none",
              "hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
              "aria-[current=page]:bg-gradient-to-r aria-[current=page]:from-brand-green-2 aria-[current=page]:to-brand-green aria-[current=page]:font-semibold aria-[current=page]:text-primary-foreground aria-[current=page]:shadow-md aria-[current=page]:shadow-brand-green/25"
            )}
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:text-primary group-aria-[current=page]:bg-primary-foreground/10 group-aria-[current=page]:text-brand-lime">
              <Icon className="size-4" />
            </span>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-6 py-4 text-xs text-muted-foreground">© {new Date().getFullYear()} TBS Group</div>
    </aside>
  )
}
