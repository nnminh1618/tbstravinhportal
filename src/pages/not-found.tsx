import { Suspense } from "react"
import { Link } from "react-router-dom"
import { House } from "lucide-react"

import { LostSprout } from "@/components/three"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function NotFoundPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-5 md:px-8 md:py-8">
      <Card className="relative min-h-[calc(100dvh-11rem)] items-center justify-center gap-0 overflow-hidden bg-gradient-to-b from-card to-muted py-10 md:min-h-[calc(100dvh-4rem)]">
        <div className="pointer-events-none absolute top-10 left-1/2 size-72 -translate-x-1/2 rounded-full bg-brand-lime/15 blur-3xl" />
        <Suspense fallback={<div className="h-64 md:h-80" />}>
          <LostSprout className="relative h-64 w-full max-w-md md:h-80" />
        </Suspense>
        <div className="relative flex flex-col items-center gap-2 px-6 text-center">
          <p className="text-6xl font-bold tracking-tighter text-primary md:text-7xl">404</p>
          <h1 className="text-lg font-semibold md:text-xl">Không tìm thấy trang</h1>
          <Button asChild size="lg" className="mt-3">
            <Link to="/">
              <House />
              Về trang chủ
            </Link>
          </Button>
        </div>
      </Card>
    </div>
  )
}
