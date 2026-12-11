import { lazy } from "react"

// three.js tải tách riêng để không làm chậm lần mở trang đầu tiên
export const WavingRobot = lazy(() => import("./WavingRobot"))
export const SadCat = lazy(() => import("./SadCat"))
export { Scene3D } from "./Scene3D"
