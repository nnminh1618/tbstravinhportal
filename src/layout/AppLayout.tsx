import { useEffect } from "react"
import { Link, Outlet, useLocation } from "react-router-dom"

import { BrandLockup } from "@/components/BrandLockup"

import { BottomNav } from "./BottomNav"
import { Sidebar } from "./Sidebar"

/** Khung: sidebar trên máy tính (≥ md), header + thanh điều hướng dưới trên điện thoại */
export function AppLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />

      <header className="sticky top-0 z-30 border-b border-separator bg-surface px-4 pt-[env(safe-area-inset-top)] md:hidden">
        <Link to="/" className="flex h-14 items-center" aria-label="Trang chủ">
          <BrandLockup />
        </Link>
      </header>

      <main className="px-4 pt-5 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:ml-68 md:px-8 md:py-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
