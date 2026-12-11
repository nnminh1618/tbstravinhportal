import { Sparkles } from "lucide-react"

import { ComingSoon } from "@/components/coming-soon"
import { PageHeader } from "@/components/page-header"

export function UtilitiesPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 md:px-8 md:py-10">
      <PageHeader title="Tiện ích" description="Công cụ hỗ trợ công việc hằng ngày" />
      <ComingSoon
        icon={Sparkles}
        title="Tiện ích sắp ra mắt"
        description="Các tiện ích nội bộ đang được xây dựng và sẽ sớm có mặt."
      />
    </div>
  )
}
