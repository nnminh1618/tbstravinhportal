import { Card, Link } from "@heroui/react"
import { useState, type ReactNode } from "react"

import type { Level } from "@shared/model"

import { AppsByLevel } from "@/components/AppsByLevel"
import { Hero } from "@/components/Hero"
import { PortalContent } from "@/components/PortalContent"
import { PostList } from "@/components/PostList"

/** Thẻ khối trang chủ: tiêu đề + link "Xem tất cả" sang trang riêng */
function Section({ id, title, href, delay, children }: { id: string; title: string; href: string; delay: string; children: ReactNode }) {
  return (
    <Card
      render={(props) => <section aria-labelledby={id} {...props} />}
      className="motion-safe:animate-rise"
      style={{ animationDelay: delay }}
    >
      <Card.Header className="flex-row items-center justify-between">
        <Card.Title id={id} render={(props) => <h2 {...props} />} className="text-base font-semibold">
          {title}
        </Card.Title>
        <Link href={href} aria-describedby={id} className="text-sm no-underline">
          Xem tất cả
        </Link>
      </Card.Header>
      <Card.Content>{children}</Card.Content>
    </Card>
  )
}

export function HomePage() {
  const [level, setLevel] = useState<Level | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <Hero />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Section id="home-apps" title="Apps" href="/apps" delay="80ms">
          <PortalContent>{(data) => <AppsByLevel data={data} level={level} onLevelChange={setLevel} />}</PortalContent>
        </Section>
        <Section id="home-news" title="Thông báo" href="/notifications" delay="160ms">
          <PortalContent>{({ posts }) => <PostList posts={posts.slice(0, 3)} />}</PortalContent>
        </Section>
      </div>
    </div>
  )
}
