import { Suspense } from "react"
import { Link } from "react-router-dom"
import { House } from "lucide-react"

import { LostOrb } from "@/components/three"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function NotFoundPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-5 md:px-8 md:py-8">
      <Card className="relative min-h-[calc(100dvh-11rem)] items-center justify-center gap-0 overflow-hidden border-0 bg-gradient-to-b from-brand-green to-brand-green-2 py-0 text-primary-foreground shadow-md md:min-h-[calc(100dvh-4rem)]">
        <div className="pointer-events-none absolute -bottom-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-brand-lime/20 blur-3xl" />
        <Suspense fallback={null}>
          <LostOrb className="absolute inset-x-0 top-0 h-[60%]" />
        </Suspense>
        <div className="relative mt-[38vh] flex flex-col items-center gap-3 px-6 pb-10 text-center md:mt-[34vh]">
          <p className="text-6xl font-bold tracking-tighter text-brand-lime md:text-7xl">404</p>
          <h1 className="text-xl font-semibold md:text-2xl">Không tìm thấy trang</h1>
          <Button asChild size="lg" variant="secondary" className="mt-2">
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
