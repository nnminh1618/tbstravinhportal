import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { Link, Surface } from "@heroui/react"

import { Brand } from "@/components/Brand"

import { Account } from "./Account"
import { MainNav } from "./MainNav"

/** Khung: sidebar trên máy tính (≥ lg); logo trên cùng + thanh điều hướng dưới trên điện thoại */
export function AppShell() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="min-h-dvh lg:flex">
      <Surface variant="secondary" render={(props) => <aside {...props} />} className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-8 p-5 lg:flex">
        <Link href="/" aria-label="Trang chủ" className="no-underline">
          <Brand />
        </Link>
        <MainNav orientation="vertical" />
        <div className="mt-auto">
          <Account />
        </div>
      </Surface>

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between gap-2 sticky top-0 z-20 bg-background/70 px-5 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-3 backdrop-blur-xl lg:hidden">
          <Link href="/" aria-label="Trang chủ" className="no-underline">
            <Brand />
          </Link>
          <Account compact />
        </header>
        <main className="mx-auto w-full max-w-5xl px-5 pt-3 pb-[calc(7rem+env(safe-area-inset-bottom))] lg:px-10 lg:py-10">
          <Outlet />
        </main>
      </div>

      {/* Thanh điều hướng nổi dạng kính mờ */}
      <Surface
        variant="secondary"
        className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 rounded-3xl bg-surface-secondary/75 p-1 shadow-overlay backdrop-blur-xl lg:hidden"
      >
        <MainNav orientation="horizontal" />
      </Surface>
    </div>
  )
}
