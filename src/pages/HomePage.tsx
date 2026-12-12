import { Card, Link, Typography } from "@heroui/react"
import { ArrowUpRightFromSquare, Bell, Sparkles } from "@gravity-ui/icons"
import type { ReactNode } from "react"

import { AppIcon } from "@/components/AppIcon"
import { Empty } from "@/components/EmptyCard"
import { LiveClock, useNow } from "@/components/LiveClock"
import { Reveal } from "@/components/Reveal"
import { APPS } from "@/data/apps"
import { Scene3D, WavingRobot } from "@/three"

function greeting(hour: number) {
  if (hour < 11) return "Chào buổi sáng"
  if (hour < 13) return "Chào buổi trưa"
  if (hour < 18) return "Chào buổi chiều"
  return "Chào buổi tối"
}

const dateFormat = new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })

export function HomePage() {
  const now = useNow()

  return (
    <div className="flex flex-col gap-6">
      <Reveal>
        <section className="relative overflow-hidden rounded-3xl bg-tbs-green text-white">
          <div className="grid grid-cols-1 items-center md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
            <div className="flex flex-col gap-3 p-6 pb-0 sm:p-10 md:pb-10">
              <p className="flex items-center gap-2 text-sm text-white/75">
                <span className="capitalize">{dateFormat.format(now)}</span>
                <span aria-hidden>·</span>
                <LiveClock now={now} />
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                {greeting(now.getHours())}
                <span className="text-tbs-lime">!</span>
              </h1>
            </div>
            <div className="h-52 sm:h-72">
              <Scene3D>
                <WavingRobot />
              </Scene3D>
            </div>
          </div>
        </section>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal order={1} className="lg:col-span-2">
          <Section title="Thông báo mới" href="/notifications" icon={<Bell className="size-5" aria-hidden />}>
            <Empty icon={Bell} message="Chưa có thông báo" />
          </Section>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal order={2}>
            <Section title="Ứng dụng" href="/apps">
              <ul className="-mx-2 flex flex-col">
                {APPS.map((app) => (
                  <li key={app.id}>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl p-2 outline-none transition-colors hover:bg-default focus-visible:ring-2 focus-visible:ring-focus"
                    >
                      <AppIcon app={app} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold">{app.name}</span>
                        <span className="block truncate text-xs text-muted">{app.fullName}</span>
                      </span>
                      <ArrowUpRightFromSquare aria-hidden className="size-4 text-muted transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </Section>
          </Reveal>
          <Reveal order={3}>
            <Section title="Tiện ích" href="/utilities" icon={<Sparkles className="size-5" aria-hidden />}>
              <Typography color="muted" type="body-sm">
                Sắp ra mắt
              </Typography>
            </Section>
          </Reveal>
        </div>
      </div>
    </div>
  )
}

function Section({ title, href, icon, children }: { title: string; href: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <Card className="h-full">
      <Card.Header className="flex-row items-center justify-between gap-3">
        <span className="flex items-center gap-3">
          {icon && <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent-soft-foreground">{icon}</span>}
          <Card.Title render={(props) => <h2 {...props} />} className="text-base font-semibold">
            {title}
          </Card.Title>
        </span>
        <Link href={href} className="text-sm" aria-label={`Tất cả – ${title}`}>
          Tất cả
        </Link>
      </Card.Header>
      <Card.Content>{children}</Card.Content>
    </Card>
  )
}
