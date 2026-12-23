import { Card } from "@heroui/react"
import { Navigate } from "react-router-dom"

import { LoginForm } from "@/components/LoginForm"
import { PageTitle } from "@/components/PageTitle"
import { PortalContent } from "@/components/PortalContent"
import { usePortal } from "@/data/portal"

export function LoginPage() {
  const { data, reload } = usePortal()
  if (data?.user) return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-sm lg:pt-16">
      <PageTitle>Đăng nhập</PageTitle>
      <Card className="motion-safe:animate-rise">
        <Card.Content>
          <PortalContent>{() => <LoginForm path="/login" onSuccess={reload} />}</PortalContent>
        </Card.Content>
      </Card>
    </div>
  )
}
