import { useEffect, type CSSProperties } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"

import { BrandLogo } from "@/components/brand-logo"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { NAV_ITEMS } from "@/lib/nav"
import { cn } from "@/lib/utils"

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname.startsWith(to)
}

export function AppShell() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <TooltipProvider>
      {/* Sidebar rộng hơn mặc định để vừa "CỔNG THÔNG TIN NỘI BỘ" */}
      <SidebarProvider style={{ "--sidebar-width": "18.5rem" } as CSSProperties}>
        <AppSidebar />
        <SidebarInset className="pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
          <SiteHeader />
          <div className="flex flex-1 flex-col">
            <Outlet />
          </div>
        </SidebarInset>
        <MobileBottomNav />
      </SidebarProvider>
    </TooltipProvider>
  )
}

/** Logo đầy đủ + tên cổng thông tin hai dòng */
function BrandLockup() {
  return (
    <>
      <BrandLogo className="h-8 shrink-0" />
      <Separator orientation="vertical" className="h-7!" />
      <span className="grid leading-tight whitespace-nowrap">
        <span className="text-sm font-bold tracking-wide text-primary">TBS TRÀ VINH</span>
        <span className="text-xs tracking-wide text-muted-foreground">CỔNG THÔNG TIN NỘI BỘ</span>
      </span>
    </>
  )
}

function AppSidebar() {
  const { pathname } = useLocation()
  return (
    <Sidebar variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="h-14 gap-3">
              <Link to="/">
                <BrandLockup />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <SidebarMenuItem key={to}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(pathname, to)}
                    tooltip={label}
                    className="h-9 data-[active=true]:bg-primary/10 data-[active=true]:font-semibold data-[active=true]:text-primary"
                  >
                    <Link to={to}>
                      <Icon />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <p className="px-2 py-1 text-xs text-muted-foreground">© {new Date().getFullYear()} TBS Group</p>
      </SidebarFooter>
    </Sidebar>
  )
}

function SiteHeader() {
  const { pathname } = useLocation()
  const current = NAV_ITEMS.find((n) => isActive(pathname, n.to))
  const title = current?.label ?? "Không tìm thấy trang"

  return (
    <header className="pt-safe sticky top-0 z-30 flex shrink-0 flex-col border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:static md:rounded-t-xl">
      {/* Điện thoại: logo + tên cổng */}
      <Link to="/" aria-label="Trang chủ" className="pl-safe pr-safe flex h-16 items-center gap-3 md:hidden">
        <BrandLockup />
      </Link>
      {/* Máy tính: nút thu gọn sidebar + breadcrumb */}
      <div className="hidden h-14 items-center gap-2 px-4 md:flex lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-2 h-4!" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">TBS Trà Vinh</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  )
}

function MobileBottomNav() {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-safe backdrop-blur supports-[backdrop-filter]:bg-background/80 md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === "/"}
              className="group flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground outline-none aria-[current=page]:font-semibold aria-[current=page]:text-primary"
            >
              {/* Ô viên thuốc kiểu Material: hiện màu khi đang chọn */}
              <span
                className={cn(
                  "flex h-8 w-14 items-center justify-center rounded-full transition-colors",
                  "group-hover:bg-accent group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50",
                  "group-aria-[current=page]:bg-primary group-aria-[current=page]:text-primary-foreground"
                )}
              >
                <Icon className="size-5" />
              </span>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
