import { lazy } from "react"

// Tải three.js tách riêng để không làm chậm lần mở trang đầu tiên
export const TechWave = lazy(() => import("./tech-wave"))
export const LostSprout = lazy(() => import("./lost-sprout"))
