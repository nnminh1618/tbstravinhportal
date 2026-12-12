import { Sparkles } from "@gravity-ui/icons"

import { EmptyCard } from "@/components/EmptyCard"
import { PageHeader } from "@/components/PageHeader"
import { Reveal } from "@/components/Reveal"

export function UtilitiesPage() {
  return (
    <div className="flex flex-col gap-6">
      <Reveal>
        <PageHeader title="Tiện ích" icon={Sparkles} />
      </Reveal>
      <Reveal order={1}>
        <EmptyCard icon={Sparkles} message="Tiện ích sắp ra mắt" />
      </Reveal>
    </div>
  )
}
