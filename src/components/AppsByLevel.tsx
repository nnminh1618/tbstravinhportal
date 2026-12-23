import { Dots9 } from "@gravity-ui/icons"

import { LEVELS, type Level, type PortalData } from "@shared/model"

import { AppGrid } from "./AppGrid"
import { ByCategory } from "./ByCategory"
import { FilterTabs } from "./FilterTabs"
import { Notice } from "./Notice"

type AppsByLevelProps = {
  data: PortalData
  level: Level | null
  onLevelChange: (level: Level | null) => void
  /** Chia theo danh mục (trang Apps); bỏ qua ở trang chủ */
  grouped?: boolean
}

/** Tab theo cấp (Nhà máy, Chuỗi, Ngành), bên trong là lưới app */
export function AppsByLevel({ data, level, onLevelChange, grouped = false }: AppsByLevelProps) {
  return (
    <FilterTabs label="Cấp" options={LEVELS} value={level} onChange={onLevelChange}>
      {(current) => {
        const apps = data.apps.filter((app) => !current || app.level === current)
        if (!apps.length) return <Notice icon={Dots9}>Chưa có app</Notice>
        return grouped ? (
          <ByCategory items={apps} categories={data.categories}>
            {(items) => <AppGrid apps={items} />}
          </ByCategory>
        ) : (
          <AppGrid apps={apps} />
        )
      }}
    </FilterTabs>
  )
}
