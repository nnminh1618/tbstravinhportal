import { Suspense } from "react"
import { Link } from "react-router-dom"
import { House } from "lucide-react"

import { LostSprout } from "@/components/three"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function NotFoundPage() {
  return (
    <div className="flex flex-1 flex-col p-4 md:p-6">
      <Card className="flex-1 items-center justify-center gap-0 py-10">
        <Suspense fallback={<div className="h-64 md:h-80" />}>
          <LostSprout className="h-64 w-full max-w-md md:h-80" />
        </Suspense>
        <div className="flex flex-col items-center gap-2 px-6 text-center">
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
