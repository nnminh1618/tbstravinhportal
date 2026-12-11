import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ExternalLink, RotateCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import { getApp } from "@/lib/apps"
import { cn } from "@/lib/utils"

export function AppViewerPage() {
  const { id } = useParams()
  const app = getApp(id)
  const [loaded, setLoaded] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  if (!app) {
    return (
      <div className="flex min-h-dvh items-center justify-center p-4">
        <Empty className="border bg-card">
          <EmptyHeader>
            <EmptyTitle>Không tìm thấy ứng dụng</EmptyTitle>
            <EmptyDescription>Ứng dụng này không tồn tại hoặc đã bị gỡ.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button asChild>
              <Link to="/app">Về danh sách ứng dụng</Link>
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    )
  }

  const Icon = app.icon

  return (
    <div className="flex h-dvh flex-col">
      <header className="pt-safe z-30 border-b bg-background/90 backdrop-blur-lg">
        <div className="flex h-14 items-center gap-2 px-2 md:px-4">
          <Button asChild variant="ghost" size="icon" aria-label="Quay lại">
            <Link to="/app">
              <ArrowLeft className="size-5" />
            </Link>
          </Button>
          <div className={cn("flex size-8 items-center justify-center rounded-lg", app.tone)}>
            <Icon className="size-4" />
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate text-sm font-semibold">{app.name}</div>
            <div className="truncate text-[11px] text-muted-foreground">{app.fullName}</div>
          </div>
          {app.embeddable && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Tải lại"
              onClick={() => {
                setLoaded(false)
                setReloadKey((k) => k + 1)
              }}
            >
              <RotateCw className="size-[18px]" />
            </Button>
          )}
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <a href={app.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              <span className="hidden sm:inline">Mở tab mới</span>
            </a>
          </Button>
        </div>
      </header>

      {app.embeddable ? (
        <div className="relative flex-1 bg-muted/40">
          {!loaded && (
            <div className="absolute inset-0 space-y-3 p-4">
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-48 w-full" />
            </div>
          )}
          <iframe
            key={reloadKey}
            src={app.url}
            title={app.fullName}
            onLoad={() => setLoaded(true)}
            className={cn(
              "absolute inset-0 size-full border-0 bg-background transition-opacity",
              loaded ? "opacity-100" : "opacity-0"
            )}
            allow="clipboard-write; camera; geolocation; fullscreen"
          />
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center p-4">
          <Empty className="border bg-card">
            <EmptyHeader>
              <EmptyMedia variant="icon" className={cn("size-14 rounded-2xl", app.tone)}>
                <Icon className="size-7" />
              </EmptyMedia>
              <EmptyTitle>{app.name}</EmptyTitle>
              <EmptyDescription>
                Ứng dụng này không hỗ trợ hiển thị bên trong portal. Vui lòng mở trong tab mới.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button asChild size="lg" className="rounded-full">
                <a href={app.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink />
                  Mở {app.name}
                </a>
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      )}
    </div>
  )
}
