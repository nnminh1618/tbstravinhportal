import { Card } from "@heroui/react"
import { useSearchParams } from "react-router-dom"

import { POST_KINDS } from "@shared/model"

import { FilterTabs } from "@/components/FilterTabs"
import { PageTitle } from "@/components/PageTitle"
import { PortalContent } from "@/components/PortalContent"
import { PostList } from "@/components/PostList"

export function NotificationsPage() {
  const [params, setParams] = useSearchParams()
  const kind = POST_KINDS.find(({ id }) => id === params.get("kind"))?.id ?? null

  return (
    <>
      <PageTitle>Thông báo</PageTitle>
      <Card className="motion-safe:animate-rise">
        <Card.Content>
          <PortalContent>
            {({ posts }) => (
              <FilterTabs label="Loại bài" options={POST_KINDS} value={kind} onChange={(next) => setParams(next ? { kind: next } : {}, { replace: true })}>
                {(current) => <PostList posts={posts.filter((post) => !current || post.kind === current)} />}
              </FilterTabs>
            )}
          </PortalContent>
        </Card.Content>
      </Card>
    </>
  )
}
