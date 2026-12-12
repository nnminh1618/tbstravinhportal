/** Logo đầy đủ + tên cổng thông tin */
export function BrandLockup() {
  return (
    <span className="flex items-center gap-3">
      <img src="/logo-tbs.webp" alt="TBS Group" className="h-8 w-auto" />
      <span className="h-8 w-px bg-separator" aria-hidden />
      <span className="flex flex-col whitespace-nowrap leading-tight tracking-wide">
        <span className="text-sm font-bold text-tbs-green">TBS TRÀ VINH</span>
        <span className="text-[11px] text-muted">CỔNG THÔNG TIN NỘI BỘ</span>
      </span>
    </span>
  )
}
