import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { Spotlight, type SpotlightActionGroupData } from "@mantine/spotlight"
import { IconSearch } from "@tabler/icons-react"

import { APPS } from "@/data/apps"
import { NAV_ITEMS } from "@/data/nav"

const APP_ACTIONS: SpotlightActionGroupData = {
  group: "Ứng dụng",
  actions: APPS.map(({ id, name, fullName, url, icon: Icon }) => ({
    id,
    label: name,
    description: fullName,
    leftSection: <Icon size={20} stroke={1.75} />,
    onClick: () => window.open(url, "_blank", "noopener,noreferrer"),
  })),
}

/** Tìm nhanh (Ctrl/⌘ + K): mở ứng dụng hoặc chuyển trang */
export function AppSpotlight() {
  const navigate = useNavigate()

  const actions = useMemo<SpotlightActionGroupData[]>(
    () => [
      APP_ACTIONS,
      {
        group: "Trang",
        actions: NAV_ITEMS.map(({ to, label, icon: Icon }) => ({
          id: to,
          label,
          leftSection: <Icon size={20} stroke={1.75} />,
          onClick: () => navigate(to),
        })),
      },
    ],
    [navigate]
  )

  return (
    <Spotlight
      actions={actions}
      nothingFound="Không tìm thấy"
      highlightQuery
      searchProps={{ leftSection: <IconSearch size={18} stroke={1.75} />, placeholder: "Tìm ứng dụng, trang..." }}
    />
  )
}
