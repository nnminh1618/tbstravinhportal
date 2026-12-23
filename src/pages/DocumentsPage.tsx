import { FolderOpen } from "@gravity-ui/icons"
import { Card, Link } from "@heroui/react"

import type { PortalDocument } from "@shared/model"

import { AppTile } from "@/components/AppTile"
import { ByCategory } from "@/components/ByCategory"
import { Notice } from "@/components/Notice"
import { PageTitle } from "@/components/PageTitle"
import { PortalContent } from "@/components/PortalContent"
import { documentKind } from "@/lib/links"

export function DocumentsPage() {
  return (
    <>
      <PageTitle>Tài liệu</PageTitle>
      <Card className="motion-safe:animate-rise">
        <Card.Content>
          <PortalContent>
            {({ documents, documentCategories }) =>
              documents.length ? (
                <ByCategory items={documents} categories={documentCategories}>
                  {(items) => <DocumentList documents={items} />}
                </ByCategory>
              ) : (
                <Notice icon={FolderOpen}>Chưa có tài liệu</Notice>
              )
            }
          </PortalContent>
        </Card.Content>
      </Card>
    </>
  )
}

function DocumentList({ documents }: { documents: PortalDocument[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {documents.map(({ id, name, url }) => {
        const { label, ...tile } = documentKind(url)
        return (
          <li key={id}>
            <Link href={url} target="_blank" rel="noopener noreferrer" className="flex w-full items-center gap-3 rounded-2xl p-1 text-foreground no-underline">
              <AppTile {...tile} className="size-11" />
              <span className="flex min-w-0 flex-col">
                <span className="line-clamp-2 text-sm font-medium">{name}</span>
                <span className="truncate text-xs text-muted">{label}</span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
