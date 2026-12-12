import { useEffect, useState } from "react"

/** Thời điểm hiện tại, cập nhật đúng đầu mỗi phút (và ngay khi tab hiện lại, vì timer bị hãm khi tab ẩn) */
export function useNow() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timer = 0
    const tick = () => {
      window.clearTimeout(timer)
      const current = new Date()
      setNow(current)
      timer = window.setTimeout(tick, 60_000 - (current.getSeconds() * 1000 + current.getMilliseconds()))
    }
    const onVisible = () => {
      if (document.visibilityState === "visible") tick()
    }

    tick()
    document.addEventListener("visibilitychange", onVisible)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener("visibilitychange", onVisible)
    }
  }, [])

  return now
}
