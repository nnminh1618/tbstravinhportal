import { Link, Typography } from "@heroui/react"
import { buttonVariants } from "@heroui/styles"

import { Notice } from "@/components/Notice"
import { SadCat, Scene3D } from "@/three"

export function NotFoundPage() {
  return (
    <Notice
      visual={
        <div className="h-64 w-full max-w-sm sm:h-72">
          <Scene3D>
            <SadCat />
          </Scene3D>
        </div>
      }
    >
      <Typography.Heading level={1} className="text-2xl text-foreground">
        Không tìm thấy trang
      </Typography.Heading>
      Lỗi 404
      <Link href="/" className={`${buttonVariants()} mt-4 no-underline`}>
        Về trang chủ
      </Link>
    </Notice>
  )
}
