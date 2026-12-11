import { Suspense } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Bell, CalendarDays, LayoutGrid, Sparkles, type LucideIcon } from "lucide-react"

import { AppItem } from "@/components/app-card"
import { BrandMark } from "@/components/brand-logo"
import { TechWave } from "@/components/three"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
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
    <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-5 md:space-y-6 md:px-8 md:py-8">
      {/* Lời chào */}
      <Card className="relative min-h-40 gap-0 overflow-hidden border-0 bg-gradient-to-br from-brand-green to-brand-green-2 py-0 text-primary-foreground shadow-md md:min-h-52">
        <Suspense fallback={null}>
          <TechWave className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent_10%,black_60%)]" />
        </Suspense>
        <div className="pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-brand-lime/15 blur-3xl" />
        <BrandMark decorative className="pointer-events-none absolute -right-6 -bottom-8 size-36 opacity-20 md:size-48" />
        <div className="relative flex h-full min-h-40 flex-col justify-center space-y-3 p-5 md:min-h-52 md:p-8">
          <Badge variant="outline" className="gap-1.5 border-primary-foreground/20 bg-primary-foreground/10 font-normal text-primary-foreground/90">
            <CalendarDays />
            <span className="first-letter:uppercase">{today}</span>
          </Badge>
          <h1 className="text-2xl font-semibold tracking-tight md:text-4xl">
            {greeting(now)}
            <span className="text-brand-lime">.</span>
          </h1>
        </div>
      </Card>

      {/* Ứng dụng */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
              <LayoutGrid className="size-4" />
            </span>
            Ứng dụng
          </CardTitle>
          <CardAction>
            <Button asChild size="sm">
              <Link to="/app">
                Tất cả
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

      {/* Thông báo & Tiện ích */}
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <PlaceholderCard
          title="Thông báo mới"
          to="/thong-bao"
          icon={Bell}
          emptyTitle="Chưa có thông báo"
        />
        <PlaceholderCard
          title="Tiện ích"
          to="/tien-ich"
          icon={Sparkles}
          emptyTitle="Sắp ra mắt"
        />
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
        <CardTitle className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Icon className="size-4" />
          </span>
          {title}
        </CardTitle>
        <CardAction>
          <Button asChild variant="ghost" size="icon" className="size-8 text-primary hover:bg-primary/10 hover:text-primary" aria-label={`Mở ${title}`}>
            <Link to={to}>
              <ArrowRight />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Empty className="gap-3 rounded-lg border border-dashed bg-muted/30 p-6 md:p-6">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
              <Icon />
            </EmptyMedia>
            <EmptyTitle className="text-sm font-normal text-muted-foreground">{emptyTitle}</EmptyTitle>
          </EmptyHeader>
        </Empty>
      </CardContent>
    </Card>
  )
}
