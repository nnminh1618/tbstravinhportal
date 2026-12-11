import { useMemo, useState } from "react"
import { SearchIcon, SearchX } from "lucide-react"

import { AppGrid } from "@/components/app-card"
import { PageHeader } from "@/components/page-header"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 md:px-8 md:py-10">
      <PageHeader title="Ứng dụng" description="Các hệ thống nội bộ của nhà máy" />

      {APPS.length > 8 && (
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
      )}

      {results.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Tất cả ứng dụng</CardTitle>
            <CardDescription>{results.length} ứng dụng · mở trong tab mới</CardDescription>
          </CardHeader>
          <CardContent>
            <AppGrid apps={results} />
          </CardContent>
        </Card>
      ) : (
        <Empty className="border border-dashed bg-card">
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
