/** Logo đầy đủ + tên cổng thông tin */
export function Brand() {
  return (
    <span className="flex items-center gap-3">
      <img src="/logo-tbs.webp" alt="TBS Group" className="h-8 w-auto" />
      <span className="flex flex-col leading-tight whitespace-nowrap">
        <span className="text-sm font-semibold tracking-wide text-accent">TBS TRÀ VINH</span>
        <span className="text-xs text-muted">CỔNG THÔNG TIN NỘI BỘ</span>
      </span>
    </span>
  )
}
