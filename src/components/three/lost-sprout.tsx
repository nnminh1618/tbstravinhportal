import * as THREE from "three"

import { cn } from "@/lib/utils"
import { useThreeScene } from "./use-three-scene"

/** Dải màu 3 bậc cho chất liệu hoạt hình (toon) */
function toonGradient() {
  const data = new Uint8Array([90, 170, 255])
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RedFormat)
  tex.minFilter = tex.magFilter = THREE.NearestFilter
  tex.needsUpdate = true
  return tex
}

/**
 * Trang 404: bé "mầm lá" TBS bị lạc — thân tròn, mầm lá trên đầu đung đưa,
 * mắt nhìn theo con trỏ, chớp mắt, nhún nhảy và nghiêng đầu ngơ ngác.
 */
export default function LostSprout({ className }: { className?: string }) {
  const ref = useThreeScene<HTMLDivElement>(
    ({ scene, camera, token }) => {
      const leaf = token("--brand-leaf")
      const lime = token("--brand-lime")
      const green = token("--brand-green")
      const blush = token("--destructive").lerp(token("--card"), 0.45)
      const white = token("--card")
      const ink = token("--foreground")

      camera.position.set(0, 0.4, 7.4)
      camera.lookAt(0, 0.2, 0)

      scene.add(new THREE.AmbientLight(0xffffff, 1.6))
      const key = new THREE.DirectionalLight(0xffffff, 2.2)
      key.position.set(3, 5, 6)
      scene.add(key)

      const grad = toonGradient()
      const toon = (color: THREE.Color) => new THREE.MeshToonMaterial({ color, gradientMap: grad })

      const buddy = new THREE.Group()
      scene.add(buddy)

      // Thân
      const body = new THREE.Mesh(new THREE.SphereGeometry(1.35, 48, 32), toon(leaf))
      buddy.add(body)

      // Mắt (tròng trắng + con ngươi + đốm sáng)
      const eyes = new THREE.Group()
      eyes.position.set(0, 0.25, 1.12)
      buddy.add(eyes)
      const pupils: THREE.Group[] = []
      for (const side of [-1, 1]) {
        const eye = new THREE.Group()
        eye.position.x = side * 0.46
        const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 16), toon(white))
        sclera.scale.z = 0.55
        eye.add(sclera)
        const pupil = new THREE.Group()
        const iris = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), toon(ink))
        iris.scale.z = 0.5
        const shine = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 12, 8),
          new THREE.MeshBasicMaterial({ color: white })
        )
        shine.position.set(0.06, 0.07, 0.09)
        pupil.add(iris, shine)
        pupil.position.z = 0.13
        eye.add(pupil)
        pupils.push(pupil)
        eyes.add(eye)
      }

      // Má hồng
      for (const side of [-1, 1]) {
        const cheek = new THREE.Mesh(
          new THREE.CircleGeometry(0.17, 24),
          new THREE.MeshBasicMaterial({ color: blush, transparent: true, opacity: 0.6 })
        )
        cheek.position.set(side * 0.78, -0.12, 1.16)
        cheek.lookAt(side * 2.2, -0.3, 4)
        buddy.add(cheek)
      }

      // Miệng chữ "o" ngơ ngác
      const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.035, 12, 24), toon(green))
      mouth.position.set(0, -0.2, 1.3)
      mouth.scale.y = 1.25
      buddy.add(mouth)

      // Mầm lá trên đầu
      const sprout = new THREE.Group()
      sprout.position.y = 1.28
      buddy.add(sprout)
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.5, 12), toon(green))
      stem.position.y = 0.22
      sprout.add(stem)
      for (const side of [-1, 1]) {
        const blade = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 16), toon(lime))
        blade.scale.set(1, 0.42, 0.22)
        blade.position.set(side * 0.3, 0.52, 0)
        blade.rotation.z = side * 0.5
        sprout.add(blade)
      }

      // Bóng dưới chân
      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(1, 32),
        new THREE.MeshBasicMaterial({ color: green, transparent: true, opacity: 0.18, depthWrite: false })
      )
      shadow.rotation.x = -Math.PI / 2
      shadow.position.y = -1.75
      scene.add(shadow)

      // Đốm lá nhỏ bay quanh
      const motes = Array.from({ length: 5 }, (_, i) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), toon(i % 2 ? lime : leaf))
        m.scale.set(1, 0.5, 0.3)
        scene.add(m)
        return { m, a: (i / 5) * Math.PI * 2, r: 2.3 + (i % 2) * 0.4, s: 0.5 + i * 0.07 }
      })

      return {
        update: (t, p) => {
          // Nhún nhảy + co giãn nhẹ
          const hop = Math.abs(Math.sin(t * 2.2))
          buddy.position.y = hop * 0.35
          const squash = 1 - (1 - hop) * 0.06
          body.scale.set(2 - squash, squash, 2 - squash)
          shadow.scale.setScalar(1 - hop * 0.25)
          ;(shadow.material as THREE.MeshBasicMaterial).opacity = 0.2 - hop * 0.08

          // Nghiêng đầu ngơ ngác + quay theo con trỏ
          buddy.rotation.z = Math.sin(t * 0.9) * 0.12
          buddy.rotation.y = p.x * 0.45
          buddy.rotation.x = -p.y * 0.2

          // Con ngươi nhìn theo con trỏ
          for (const pupil of pupils) pupil.position.set(p.x * 0.09, p.y * 0.08, 0.13)

          // Chớp mắt khoảng 3,5 giây một lần
          const blink = t % 3.5 < 0.12 ? 0.1 : 1
          eyes.scale.y += (blink - eyes.scale.y) * 0.5

          // Mầm lá đung đưa
          sprout.rotation.z = Math.sin(t * 3) * 0.18

          for (const o of motes) {
            const a = o.a + t * o.s
            o.m.position.set(Math.cos(a) * o.r, 0.3 + Math.sin(a * 2) * 0.5, Math.sin(a) * 1.2)
            o.m.rotation.set(t, a, t * 0.5)
          }
        },
      }
    },
    { fov: 40, z: 9 }
  )

  return <div ref={ref} className={cn("pointer-events-none", className)} />
}
