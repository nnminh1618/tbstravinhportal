import { useEffect } from "react"
import { Link, NavLink, Outlet, useLocation, useMatch } from "react-router-dom"
import { Bell } from "lucide-react"

import { BrandLogo, BrandMark } from "@/components/brand-logo"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { NAV_ITEMS } from "@/lib/nav"
import { cn } from "@/lib/utils"

export function AppShell() {
  const { pathname } = useLocation()
  // Trang xem ứng dụng dùng toàn màn hình trên mobile
  const immersive = Boolean(useMatch("/app/:id"))

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="min-h-dvh bg-background">
      <DesktopSidebar />

      {!immersive && <MobileHeader />}

      <main
        className={cn(
          "md:pl-64",
          immersive ? "pb-0" : "pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0"
        )}
      >
        <Outlet />
      </main>

      {!immersive && <MobileBottomNav />}
    </div>
  )
}

function MobileHeader() {
  return (
    <header className="pt-safe sticky top-0 z-40 border-b bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/70 md:hidden">
      <div className="flex h-14 items-center gap-3 px-4">
        <Link to="/" className="flex items-center gap-2.5">
          <BrandMark className="size-8" />
          <div className="leading-tight">
            <div className="text-[15px] font-bold tracking-tight text-brand-green dark:text-foreground">
              TBS Trà Vinh
            </div>
            <div className="text-[11px] font-medium text-muted-foreground">Portal nội bộ</div>
          </div>
        </Link>
        <div className="ml-auto">
          <Button asChild variant="ghost" size="icon" aria-label="Thông báo">
            <Link to="/thong-bao">
              <Bell className="size-5" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}

function MobileBottomNav() {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t bg-background/90 backdrop-blur-lg supports-[backdrop-filter]:bg-background/80 md:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-4">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === "/"}
              className="group flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors aria-[current=page]:text-brand-green dark:aria-[current=page]:text-brand-lime"
            >
              <span className="flex h-7 w-14 items-center justify-center rounded-full transition-all group-active:scale-95 group-aria-[current=page]:bg-brand-lime/25">
                <Icon className="size-[22px] group-aria-[current=page]:stroke-[2.4]" />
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
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r bg-sidebar md:flex">
      <div className="flex h-24 items-center px-6">
        <Link to="/" aria-label="Trang chủ">
          <BrandLogo className="h-12" />
        </Link>
      </div>
      <div className="px-6 pb-4">
        <div className="text-sm font-bold tracking-tight text-brand-green dark:text-foreground">
          TBS TRÀ VINH PORTAL
        </div>
        <div className="text-xs text-muted-foreground">Cổng thông tin nội bộ</div>
      </div>
      <Separator />
      <nav aria-label="Điều hướng chính" className="flex-1 space-y-1 p-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className="flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground aria-[current=page]:bg-sidebar-primary aria-[current=page]:text-sidebar-primary-foreground"
          >
            <Icon className="size-[18px]" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-6 text-xs text-muted-foreground">© {new Date().getFullYear()} TBS Group · Trà Vinh</div>
    </aside>
  )
}
