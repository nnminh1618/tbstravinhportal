import { lazy } from "react"

// Tải three.js tách riêng để không làm chậm lần mở trang đầu tiên
export const LeafField = lazy(() => import("./leaf-field"))
export const LostOrb = lazy(() => import("./lost-orb"))
