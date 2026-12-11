import { Sparkles } from "lucide-react"

import { ComingSoon } from "@/components/coming-soon"
import { PageHeader } from "@/components/page-header"

export function UtilitiesPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-5 md:space-y-6 md:px-8 md:py-8">
      <PageHeader title="Tiện ích" icon={Sparkles} />
      <ComingSoon
        icon={Sparkles}
        title="Tiện ích sắp ra mắt"
        description="Đang được xây dựng."
      />
    </div>
  )
}
