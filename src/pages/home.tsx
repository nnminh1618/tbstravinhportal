import { AppGrid } from "@/components/app-card"
import { Card } from "@/components/ui/card"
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
    <div className="mx-auto w-full max-w-3xl space-y-8 px-4 py-6 md:px-8 md:py-10">
      <header className="space-y-1">
        <p className="text-sm text-muted-foreground first-letter:uppercase">{today}</p>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{greeting(now)}</h1>
      </header>

      <section className="space-y-3" aria-labelledby="home-apps">
        <SectionTitle id="home-apps" title="Ứng dụng" />
        <Card className="px-3 py-4 md:px-5">
          <AppGrid apps={APPS} />
        </Card>
      </section>

      <section className="space-y-3" aria-labelledby="home-notices">
        <SectionTitle id="home-notices" title="Thông báo mới" />
        <Card className="px-4 py-6 text-center text-sm text-muted-foreground">
          Hiện chưa có thông báo nào.
        </Card>
      </section>
    </div>
  )
}

function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="text-sm font-semibold text-muted-foreground">
      {title}
    </h2>
  )
}
