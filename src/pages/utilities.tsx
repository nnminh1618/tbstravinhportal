import { Sparkles } from "lucide-react"

import { ComingSoon } from "@/components/coming-soon"
import { PageHeader } from "@/components/page-header"

export function UtilitiesPage() {
  return (
    <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
      <PageHeader title="Tiện ích" icon={Sparkles} />
      <ComingSoon
        icon={Sparkles}
        title="Tiện ích sắp ra mắt"
        description="Đang được xây dựng."
      />
    </div>
  )
}
