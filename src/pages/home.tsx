import { Link } from "react-router-dom"
import { ArrowRight, Bell, CalendarDays, Sparkles } from "lucide-react"

import { AppTile } from "@/components/app-card"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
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
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(now)

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7 px-4 py-5 md:px-8 md:py-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-green via-brand-green to-brand-green-2 p-5 text-white shadow-lg shadow-brand-green/20 md:p-8">
        <img
          src={`${import.meta.env.BASE_URL}logo-mark.webp`}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -right-6 -bottom-8 size-44 opacity-25 md:size-64"
        />
        <div className="pointer-events-none absolute -top-16 -left-10 size-48 rounded-full bg-brand-lime/20 blur-3xl" />
        <div className="relative space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium capitalize text-white/90 backdrop-blur">
            <CalendarDays className="size-3.5" />
            {today}
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-brand-lime">{greeting(now)} 👋</p>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">TBS Trà Vinh Portal</h1>
            <p className="max-w-md text-sm text-white/75">
              Cổng thông tin nội bộ – truy cập nhanh ứng dụng, thông báo và tiện ích của nhà máy.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="rounded-full bg-brand-lime font-semibold text-brand-green hover:bg-brand-lime/90"
          >
            <Link to="/app">
              Mở ứng dụng
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      {/* Apps */}
      <section className="space-y-3">
        <SectionTitle title="Ứng dụng" to="/app" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {APPS.map((app) => (
            <AppTile key={app.id} app={app} />
          ))}
        </div>
      </section>

      {/* Notifications */}
      <section className="space-y-3">
        <SectionTitle title="Thông báo mới" to="/thong-bao" />
        <Card className="py-0">
          <Empty className="p-8 md:p-10">
            <EmptyHeader>
              <EmptyMedia variant="icon" className="bg-brand-lime/20 text-brand-green dark:text-brand-lime">
                <Bell />
              </EmptyMedia>
              <EmptyTitle className="text-base">Chưa có thông báo</EmptyTitle>
              <EmptyDescription>Các thông báo nội bộ mới nhất sẽ hiển thị tại đây.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Card>
      </section>

      {/* Utilities */}
      <section className="space-y-3">
        <SectionTitle title="Tiện ích" to="/tien-ich" />
        <Link to="/tien-ich" className="group block outline-none">
          <Card className="flex-row items-center gap-4 p-4 transition-all group-hover:shadow-md group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50 group-active:scale-[0.99]">
            <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-brand-green dark:text-brand-lime">
              <Sparkles className="size-5" />
            </div>
            <div className="flex-1">
              <div className="font-semibold">Tiện ích nội bộ</div>
              <div className="text-xs text-muted-foreground">Sắp ra mắt</div>
            </div>
            <ArrowRight className="size-4 text-muted-foreground" />
          </Card>
        </Link>
      </section>
    </div>
  )
}

function SectionTitle({ title, to }: { title: string; to: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>
      <Button asChild variant="link" size="sm" className="h-auto px-0 text-brand-leaf">
        <Link to={to}>Xem tất cả</Link>
      </Button>
    </div>
  )
}
