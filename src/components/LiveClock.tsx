import { useEffect, useState } from "react"
import { Group, RollingNumber, Text } from "@mantine/core"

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

const pad = (n: number) => (n < 10 ? "0" : "")

/** Đồng hồ giờ:phút, chữ số lăn khi sang phút mới */
export function LiveClock({ now }: { now: Date }) {
  const h = now.getHours()
  const m = now.getMinutes()
  return (
    <Group gap={2} fw={600} role="timer" aria-label={`${h} giờ ${m} phút`}>
      <RollingNumber value={h} prefix={pad(h)} aria-hidden />
      <Text span inherit aria-hidden>
        :
      </Text>
      <RollingNumber value={m} prefix={pad(m)} aria-hidden />
    </Group>
  )
}
