import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { Box } from "@mantine/core"

import { AppSpotlight } from "./AppSpotlight"
import { SiteFooter } from "./SiteFooter"
import { SiteHeader } from "./SiteHeader"

/** Khung cổng thông tin: header menu ngang, nội dung, chân trang */
export function SiteLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <Box mih="100dvh" display="flex" style={{ flexDirection: "column" }}>
      <SiteHeader />
      <Box component="main" flex={1} bg="gray.0">
        <Outlet />
      </Box>
      <SiteFooter />
      <AppSpotlight />
    </Box>
  )
}
