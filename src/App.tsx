import { Route, Routes } from "react-router-dom"

import { SiteLayout } from "@/layout/SiteLayout"
import { AppsPage } from "@/pages/AppsPage"
import { HomePage } from "@/pages/HomePage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { NotificationsPage } from "@/pages/NotificationsPage"
import { UtilitiesPage } from "@/pages/UtilitiesPage"

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="apps" element={<AppsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="utilities" element={<UtilitiesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
