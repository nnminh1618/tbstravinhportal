import { ArrowRightFromSquare, ArrowRightToSquare, Person } from "@gravity-ui/icons"
import { Button, Link, toast } from "@heroui/react"
import { buttonVariants } from "@heroui/styles"

import { usePortal } from "@/data/portal"
import { api, errorMessage } from "@/lib/api"

/** Đăng nhập, hoặc tên người dùng + đăng xuất. compact: chỉ icon (đầu trang điện thoại) */
export function Account({ compact = false }: { compact?: boolean }) {
  const { data, reload } = usePortal()
  if (!data) return null

  if (!data.user) {
    return (
      <Link
        href="/login"
        aria-label="Đăng nhập"
        className={`${buttonVariants({ variant: "secondary", isIconOnly: compact, fullWidth: !compact })} gap-2 no-underline`}
      >
        <ArrowRightToSquare className="size-4" aria-hidden />
        {!compact && "Đăng nhập"}
      </Link>
    )
  }

  const logout = async () => {
    try {
      await api("POST", "/logout")
      await reload()
    } catch (cause) {
      toast.danger(errorMessage(cause))
    }
  }

  return (
    <div className="flex min-w-0 items-center gap-2">
      {!compact && (
        <>
          <Person className="size-4 shrink-0" aria-hidden />
          <span className="min-w-0 flex-1 truncate text-sm font-medium">{data.user.displayName}</span>
        </>
      )}
      <Button isIconOnly variant="ghost" aria-label={`Đăng xuất ${data.user.displayName}`} onPress={logout}>
        <ArrowRightFromSquare className="size-4" aria-hidden />
      </Button>
    </div>
  )
}
