import { Link } from "react-router-dom"
import { ArrowRight, Bell, CalendarDays, LayoutGrid, Sparkles, type LucideIcon } from "lucide-react"

import { AppItem } from "@/components/app-card"
import { BrandMark } from "@/components/brand-logo"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyDescription,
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
      <Card className="relative gap-0 overflow-hidden border-0 bg-gradient-to-br from-brand-green to-brand-green-2 py-0 text-primary-foreground shadow-md">
        <div className="pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-brand-lime/15 blur-3xl" />
        <BrandMark className="pointer-events-none absolute -right-6 -bottom-8 size-36 opacity-20 md:size-48" />
        <div className="relative space-y-3 p-5 md:p-7">
          <Badge variant="outline" className="gap-1.5 border-primary-foreground/20 bg-primary-foreground/10 font-normal text-primary-foreground/90">
            <CalendarDays />
            <span className="first-letter:uppercase">{today}</span>
          </Badge>
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {greeting(now)}
              <span className="text-brand-lime">.</span>
            </h1>
            <p className="text-sm text-primary-foreground/75">
              Chào mừng đến cổng thông tin nội bộ TBS Trà Vinh.
            </p>
          </div>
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
          <CardDescription>Mở nhanh các hệ thống nội bộ</CardDescription>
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
          description="Tin tức từ ban lãnh đạo và các phòng ban"
          to="/thong-bao"
          icon={Bell}
          emptyTitle="Chưa có thông báo"
          emptyDescription="Thông báo mới sẽ hiển thị tại đây."
        />
        <PlaceholderCard
          title="Tiện ích"
          description="Công cụ hỗ trợ công việc hằng ngày"
          to="/tien-ich"
          icon={Sparkles}
          emptyTitle="Sắp ra mắt"
          emptyDescription="Các tiện ích nội bộ đang được xây dựng."
        />
      </div>
    </div>
  )
}

function PlaceholderCard({
  title,
  description,
  to,
  icon: Icon,
  emptyTitle,
  emptyDescription,
}: {
  title: string
  description: string
  to: string
  icon: LucideIcon
  emptyTitle: string
  emptyDescription: string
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
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <Button asChild variant="ghost" size="icon" className="size-8 text-primary hover:bg-primary/10 hover:text-primary" aria-label={`Mở ${title}`}>
            <Link to={to}>
              <ArrowRight />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Empty className="rounded-lg border border-dashed bg-muted/30 p-6 md:p-6">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
              <Icon />
            </EmptyMedia>
            <EmptyTitle className="text-sm">{emptyTitle}</EmptyTitle>
            <EmptyDescription className="text-xs">{emptyDescription}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </CardContent>
    </Card>
  )
}
