import { Card } from "@heroui/react"
import { Calendar, Clock } from "@gravity-ui/icons"

import { greetingFor } from "@/data/greetings"
import { Scene3D, WavingRobot } from "@/three"

import { useNow } from "./useNow"

const dateFormat = new Intl.DateTimeFormat("vi-VN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
})
const timeFormat = new Intl.DateTimeFormat("vi-VN", {
  hour: "2-digit",
  minute: "2-digit",
})

/** Hero trang chủ: nền công nghệ xanh đậm, ngày + giờ nhỏ cùng hàng, lời chào trắng (dấu "!" lime), câu chúc theo ngày, robot 3D */
export function Hero() {
  const now = useNow()
  const date = dateFormat.format(now)
  const { title, wish } = greetingFor(now)

  return (
    <Card className="hero-tech relative grid grid-cols-1 items-center overflow-hidden p-6 text-white sm:grid-cols-[minmax(0,1fr)_14rem] sm:p-8 motion-safe:animate-rise">
      <div className="relative z-10 flex flex-col items-start gap-3">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/80 sm:text-sm">
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <Calendar className="size-4" aria-hidden />
            {date.charAt(0).toUpperCase() + date.slice(1)}
          </span>
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <Clock className="size-4" aria-hidden />
            <time dateTime={now.toISOString()} className="font-medium text-white tabular-nums">
              {timeFormat.format(now)}
            </time>
          </span>
        </p>
        <div className="pr-24 sm:pr-0">
          <h1 className="text-2xl leading-snug font-semibold tracking-tight sm:text-4xl">
            {title}
            <span className="text-tbs-lime">!</span>
          </h1>
          <p className="mt-1 text-sm text-white/80">{wish}</p>
        </div>
      </div>

      {/* Điện thoại: robot nép góc phải; từ sm: cột riêng */}
      <div className="absolute right-0 bottom-0 h-24 w-24 sm:relative sm:-my-6 sm:h-52 sm:w-auto">
        <Scene3D>
          <WavingRobot />
        </Scene3D>
      </div>
    </Card>
  )
}
