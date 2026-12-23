import { createContext, use, useCallback, useEffect, useState, type ReactNode } from "react"

import type { PortalData } from "@shared/model"

import { api, errorMessage } from "@/lib/api"

type Portal = {
  /** null khi chưa tải xong lần đầu */
  data: PortalData | null
  error: string | null
  reload: () => Promise<void>
}

const PortalContext = createContext<Portal | null>(null)

/** Tải một lần những gì người xem hiện tại được phép thấy; gọi lại sau khi đăng nhập/đăng xuất */
export function PortalProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortalData | null>(null)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setError(null)
    try {
      setData(await api<PortalData>("GET", "/portal"))
    } catch (cause) {
      // Không giữ lại nội dung của người vừa đăng xuất (máy dùng chung)
      setData(null)
      setError(errorMessage(cause))
    }
  }, [])

  useEffect(() => void reload(), [reload])

  return <PortalContext value={{ data, error, reload }}>{children}</PortalContext>
}

export function usePortal() {
  const portal = use(PortalContext)
  if (!portal) throw new Error("usePortal phải nằm trong PortalProvider")
  return portal
}
