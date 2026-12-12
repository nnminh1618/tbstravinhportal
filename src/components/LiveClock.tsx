import { useEffect, useState } from "react"

/** Thời điểm hiện tại, cập nhật đúng lúc sang phút mới */
export function useNow() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let id: number
    const schedule = () => {
      id = window.setTimeout(() => {
        setNow(new Date())
        schedule()
      }, 60_000 - (Date.now() % 60_000))
    }
    schedule()
    return () => window.clearTimeout(id)
  }, [])

  return now
}

const two = (n: number) => String(n).padStart(2, "0")

/** Đồng hồ giờ:phút, chữ số mới trượt vào khi đổi phút */
export function LiveClock({ now }: { now: Date }) {
  const h = now.getHours()
  const m = now.getMinutes()
  return (
    <span role="timer" aria-label={`${h} giờ ${m} phút`} className="font-semibold tabular-nums">
      <span key={h} aria-hidden className="inline-block animate-reveal motion-reduce:animate-none">
        {two(h)}
      </span>
      <span aria-hidden>:</span>
      <span key={m} aria-hidden className="inline-block animate-reveal motion-reduce:animate-none">
        {two(m)}
      </span>
    </span>
  )
}
