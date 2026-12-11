import { Suspense } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Bell, LayoutGrid, Sparkles, type LucideIcon } from "lucide-react"

import { AppItem } from "@/components/app-card"
import { CardIcon } from "@/components/page-header"
import { TechWave } from "@/components/three"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { APPS } from "@/lib/apps"

function greeting(date: Date) {
  const h = date.getHours()
  if (h < 11) return "Chào buổi sáng"
  if (h < 13) return "Chào buổi trưa"
  if (h < 18) return "Chào buổi chiều"
  return "Chào buổi tối"
}

export function HomePage() {
  const now = new Date()
  const today = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).format(now)

  return (
    <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
      {/* Lời chào + hiệu ứng 3D */}
      <Card className="relative overflow-hidden border-primary bg-primary text-primary-foreground">
        <Suspense fallback={null}>
          <TechWave className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent_15%,black_65%)]" />
        </Suspense>
        <CardHeader className="relative py-6 md:py-10">
          <CardDescription className="text-primary-foreground/70 first-letter:uppercase">{today}</CardDescription>
          <CardTitle className="text-2xl font-semibold tracking-tight md:text-3xl">{greeting(now)}
            <span className="text-brand-lime">.</span>
          </CardTitle>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2.5">
            <CardIcon icon={LayoutGrid} />
            Ứng dụng
          </CardTitle>
          <CardAction>
            <Button asChild variant="outline" size="sm">
              <Link to="/app">
                Xem tất cả
                <ArrowRight />
              </Link>
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {APPS.map((app) => (
            <AppItem key={app.id} app={app} />
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <PlaceholderCard title="Thông báo mới" to="/thong-bao" icon={Bell} emptyTitle="Chưa có thông báo" />
        <PlaceholderCard title="Tiện ích" to="/tien-ich" icon={Sparkles} emptyTitle="Sắp ra mắt" />
      </div>
    </div>
  )
}

function PlaceholderCard({
  title,
  to,
  icon: Icon,
  emptyTitle,
}: {
  title: string
  to: string
  icon: LucideIcon
  emptyTitle: string
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5">
          <CardIcon icon={Icon} />
          {title}
        </CardTitle>
        <CardAction>
          <Button asChild variant="ghost" size="icon" className="size-8" aria-label={`Mở ${title}`}>
            <Link to={to}>
              <ArrowRight />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Empty className="border border-dashed p-6 md:p-8">
          <EmptyHeader>
            <EmptyTitle className="text-sm font-normal text-muted-foreground">{emptyTitle}</EmptyTitle>
          </EmptyHeader>
        </Empty>
      </CardContent>
    </Card>
  )
}
