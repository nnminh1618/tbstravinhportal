import type { ReactNode } from "react"

/** Khối hiện dần từ dưới lên; `order` tạo độ trễ nối tiếp. Tắt khi giảm chuyển động. */
export function Reveal({ order = 0, className = "", children }: { order?: number; className?: string; children: ReactNode }) {
  return (
    <div className={`animate-reveal motion-reduce:animate-none ${className}`} style={{ animationDelay: `${order * 70}ms` }}>
      {children}
    </div>
  )
}
