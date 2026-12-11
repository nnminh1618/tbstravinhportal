import { useEffect } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"

import { BrandLogo, BrandMark } from "@/components/brand-logo"
import { NAV_ITEMS } from "@/lib/nav"

export function AppShell() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="min-h-dvh bg-background">
      <DesktopSidebar />

      <MobileHeader />

      <main className="pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0 md:pl-60">
        <Outlet />
      </main>

      <MobileBottomNav />
    </div>
  )
}

function MobileHeader() {
  return (
    <header className="pt-safe sticky top-0 z-40 border-b bg-background/90 backdrop-blur-lg supports-[backdrop-filter]:bg-background/75 md:hidden">
      <div className="pl-safe pr-safe flex h-14 items-center">
        <Link to="/" className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" aria-label="Trang chủ">
          <span className="flex size-9 items-center justify-center rounded-lg border bg-card shadow-xs">
            <BrandMark className="size-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold">TBS Trà Vinh</span>
            <span className="block text-xs text-muted-foreground">Cổng thông tin nội bộ</span>
          </span>
        </Link>
      </div>
    </header>
  )
}

function MobileBottomNav() {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 backdrop-blur-lg supports-[backdrop-filter]:bg-background/85 md:hidden"
    >
      <ul className="pl-safe pr-safe mx-auto grid h-16 max-w-md grid-cols-4">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === "/"}
              className="group flex h-full flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground transition-colors outline-none aria-[current=page]:text-primary"
            >
              <span className="flex h-7 w-14 items-center justify-center rounded-full transition-colors group-active:bg-muted group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50 group-aria-[current=page]:bg-primary/10">
                <Icon className="size-5 group-aria-[current=page]:stroke-[2.25]" />
              </span>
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
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r bg-sidebar md:flex">
      <div className="p-3">
        <Link
          to="/"
          aria-label="Trang chủ"
          className="flex items-center gap-3 rounded-lg p-2 outline-none hover:bg-sidebar-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <span className="flex size-10 items-center justify-center rounded-lg border bg-card shadow-xs">
            <BrandMark className="size-7" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold">TBS Trà Vinh</span>
            <span className="block text-xs text-muted-foreground">Cổng thông tin nội bộ</span>
          </span>
        </Link>
      </div>
      <nav aria-label="Điều hướng chính" className="flex-1 space-y-0.5 px-3">
        <div className="px-3 pt-2 pb-1.5 text-xs font-medium text-muted-foreground">Menu</div>
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className="group flex h-9 items-center gap-3 rounded-md px-3 text-sm font-medium text-sidebar-foreground/70 transition-colors outline-none hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-foreground"
          >
            <Icon className="size-4 group-aria-[current=page]:text-primary" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="m-3 flex items-center gap-3 rounded-lg border bg-card p-3 shadow-xs">
        <BrandLogo className="h-6" />
        <span className="text-xs leading-tight text-muted-foreground">
          © {new Date().getFullYear()} TBS Group
          <br />
          Nhà máy Trà Vinh
        </span>
      </div>
    </aside>
  )
}
