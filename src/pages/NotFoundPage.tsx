import { Card, Link } from "@heroui/react"
import { buttonVariants, typographyVariants } from "@heroui/styles"
import { House } from "@gravity-ui/icons"

import { Reveal } from "@/components/Reveal"
import { SadCat, Scene3D } from "@/three"

export function NotFoundPage() {
  return (
    <Reveal>
      <Card className="items-center py-8 text-center">
        <div className="h-64 w-full max-w-md sm:h-80">
          <Scene3D>
            <SadCat />
          </Scene3D>
        </div>
        <p className="text-6xl font-extrabold text-tbs-green">404</p>
        <h1 className={typographyVariants({ type: "h4" }).base()}>Không tìm thấy trang</h1>
        <Link href="/" className={`${buttonVariants()} mt-4 gap-2 no-underline`}>
          <House aria-hidden />
          Về trang chủ
        </Link>
      </Card>
    </Reveal>
  )
}
