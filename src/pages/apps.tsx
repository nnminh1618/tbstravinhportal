import { useMemo, useState } from "react"
import { SearchIcon, SearchX } from "lucide-react"

import { AppCard } from "@/components/app-card"
import { PageHeader } from "@/components/page-header"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { APPS } from "@/lib/apps"

function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
}

export function AppsPage() {
  const [query, setQuery] = useState("")

  const results = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return APPS
    return APPS.filter((a) =>
      normalize(`${a.name} ${a.fullName} ${a.description}`).includes(q)
    )
  }, [query])

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5 px-4 py-5 md:px-8 md:py-8">
      <PageHeader title="Ứng dụng" description={`${APPS.length} ứng dụng nội bộ`} />

      <div className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          inputMode="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm ứng dụng..."
          className="h-11 rounded-xl bg-card pl-10"
          aria-label="Tìm ứng dụng"
        />
      </div>

      {results.length > 0 ? (
        <div className="grid gap-3">
          {results.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      ) : (
        <Empty className="border bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX />
            </EmptyMedia>
            <EmptyTitle className="text-base">Không tìm thấy ứng dụng</EmptyTitle>
            <EmptyDescription>Thử tìm với từ khoá khác.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}
