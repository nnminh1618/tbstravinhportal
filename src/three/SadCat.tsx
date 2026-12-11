import * as THREE from "three"
import { useMantineTheme } from "@mantine/core"

import { addLights, toonGradient, useThreeScene } from "./useThreeScene"

const TEAR_CYCLE = 3.2
/** Góc cụp tai (radian): tai rủ sang hai bên */
const EAR_DROOP = 1.45

/**
 * Trang 404: mèo cam ngồi tiếc nuối — tai cụp, mày chau, mí sụp, mắt rưng rưng,
 * thỉnh thoảng rơi nước mắt, thở dài, đuôi phe phẩy chậm, liếc theo con trỏ.
 */
export default function SadCat() {
  const { colors, white } = useMantineTheme()

  const ref = useThreeScene((scene, camera) => {
    const fur = new THREE.Color(colors.orange[5])
    const stripe = new THREE.Color(colors.orange[8])
    const cream = new THREE.Color(colors.orange[0])
    const pink = new THREE.Color(colors.pink[3])
    const ink = new THREE.Color(colors.dark[8])
    const shine = new THREE.Color(white)
    const tearColor = new THREE.Color(colors.blue[3])
    const whisker = new THREE.Color(colors.gray[6])

    camera.position.set(0, 0.5, 7)
    camera.lookAt(0, 0.4, 0)
    addLights(scene, white)

    const gradient = toonGradient()
    const toon = (color: THREE.Color) => new THREE.MeshToonMaterial({ color, gradientMap: gradient })
    const flat = (color: THREE.Color) => new THREE.MeshBasicMaterial({ color })

    const cat = new THREE.Group()
    scene.add(cat)

    // Thân ngồi + bụng kem + hai chân trước
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.15, 40, 28), toon(fur))
    body.scale.set(1, 0.95, 0.9)
    body.position.y = -0.85
    cat.add(body)
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 20), toon(cream))
    belly.scale.set(1, 1.1, 0.5)
    belly.position.set(0, -0.8, 0.72)
    cat.add(belly)
    for (const side of [-1, 1]) {
      const paw = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 16), toon(cream))
      paw.scale.set(1, 0.7, 1.2)
      paw.position.set(side * 0.42, -1.82, 0.7)
      cat.add(paw)
    }

    // Đuôi cong quanh người
    const tailPivot = new THREE.Group()
    tailPivot.position.set(0.75, -1.8, -0.3)
    cat.add(tailPivot)
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.75, 0, 0.45),
      new THREE.Vector3(0.85, 0, 1.15),
      new THREE.Vector3(0.3, 0.05, 1.55),
    ])
    tailPivot.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 32, 0.17, 12), toon(fur)))

    // Đầu cúi xuống
    const head = new THREE.Group()
    head.position.y = 0.55
    cat.add(head)
    const skull = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), toon(fur))
    skull.scale.set(1.12, 0.95, 0.95)
    head.add(skull)

    // Vằn trán
    for (const [x, tilt] of [
      [-0.22, 0.25],
      [0, 0],
      [0.22, -0.25],
    ]) {
      const mark = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.22, 4, 8), toon(stripe))
      mark.position.set(x, 0.68, 0.62)
      mark.rotation.set(-0.7, 0, tilt)
      head.add(mark)
    }

    // Tai cụp sang hai bên
    const ears: THREE.Group[] = []
    for (const side of [-1, 1]) {
      const ear = new THREE.Group()
      ear.position.set(side * 0.72, 0.48, 0)
      ear.rotation.z = side * -EAR_DROOP
      const outer = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.6, 24), toon(fur))
      outer.position.y = 0.25
      const inner = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.38, 24), toon(pink))
      inner.position.set(0, 0.2, 0.12)
      ear.add(outer, inner)
      head.add(ear)
      ears.push(ear)
    }

    // Mõm kem, mũi hồng, miệng mếu
    for (const side of [-1, 1]) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 16), toon(cream))
      cheek.scale.set(1.1, 0.85, 0.7)
      cheek.position.set(side * 0.2, -0.3, 0.8)
      head.add(cheek)
    }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), toon(pink))
    nose.scale.set(1.3, 0.8, 0.8)
    nose.position.set(0, -0.12, 0.98)
    head.add(nose)
    const frown = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 8, 20, Math.PI), flat(ink))
    frown.position.set(0, -0.48, 0.93)
    head.add(frown)

    // Râu
    const whiskerPoints: THREE.Vector3[] = []
    for (const side of [-1, 1]) {
      for (const dy of [0.06, -0.06]) {
        whiskerPoints.push(
          new THREE.Vector3(side * 0.42, -0.28 + dy, 0.85),
          new THREE.Vector3(side * 1.05, -0.32 + dy * 2.2, 0.7)
        )
      }
    }
    head.add(
      new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(whiskerPoints), new THREE.LineBasicMaterial({ color: whisker }))
    )

    // Mắt to long lanh + mày chau (đầu trong nhướng lên)
    const eyeGroup = new THREE.Group()
    head.add(eyeGroup)
    const pupils: THREE.Group[] = []
    for (const side of [-1, 1]) {
      const eye = new THREE.Group()
      eye.position.set(side * 0.38, 0.14, 0.82)
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), flat(ink))
      ball.scale.set(1, 1.15, 0.5)
      const look = new THREE.Group()
      const bigShine = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), flat(shine))
      bigShine.position.set(0.06, 0.08, 0.1)
      const smallShine = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), flat(shine))
      smallShine.position.set(-0.06, -0.07, 0.1)
      look.add(bigShine, smallShine)
      // Mí trên sụp xuống, nghiêng theo mày buồn
      const lid = new THREE.Mesh(new THREE.SphereGeometry(0.23, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(fur))
      lid.scale.set(1, 0.75, 0.62)
      lid.position.set(0, 0.07, 0.02)
      lid.rotation.z = -side * 0.35
      eye.add(ball, look, lid)
      pupils.push(look)
      eyeGroup.add(eye)

      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.2, 4, 8), flat(ink))
      brow.position.set(side * 0.38, 0.42, 0.86)
      brow.rotation.z = Math.PI / 2 - side * 0.4
      head.add(brow)
    }

    // Giọt nước mắt rơi từ mắt trái màn hình
    const tearMaterial = new THREE.MeshToonMaterial({ color: tearColor, gradientMap: gradient, transparent: true })
    const tear = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), tearMaterial)
    tear.scale.set(0.8, 1.2, 0.8)
    head.add(tear)

    // Bóng dưới chân
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.4, 40),
      new THREE.MeshBasicMaterial({ color: stripe, transparent: true, opacity: 0.15, depthWrite: false })
    )
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = -2.02
    scene.add(shadow)

    return {
      update: (t, p) => {
        // Thở dài: thân phồng xẹp chậm, đầu gục xuống rồi ngẩng lên
        const sigh = (Math.sin(t * 1.1) + 1) / 2
        body.scale.y = 0.95 + sigh * 0.04
        head.position.y = 0.55 - sigh * 0.06
        head.rotation.x = 0.22 + sigh * 0.08 - p.y * 0.12
        head.rotation.y = p.x * 0.35
        head.rotation.z = Math.sin(t * 0.7) * 0.08

        // Liếc theo con trỏ
        for (const look of pupils) look.position.set(p.x * 0.05, p.y * 0.04, 0)

        // Tai giật nhẹ thỉnh thoảng
        const twitch = t % 5 > 4.8 ? Math.sin(t * 40) * 0.08 : 0
        ears[0].rotation.z = EAR_DROOP + twitch
        ears[1].rotation.z = -EAR_DROOP - twitch

        // Đuôi quấn quanh chân, phe phẩy chậm
        tailPivot.rotation.y = Math.sin(t * 0.9) * 0.12

        // Nước mắt: lăn từ khóe mắt xuống má rồi mờ dần (t = 0 nằm ở khóe mắt)
        const k = (t % TEAR_CYCLE) / TEAR_CYCLE
        tear.position.set(-0.44, 0.0 - k * 0.55, 0.9)
        tearMaterial.opacity = k < 0.8 ? 1 : (1 - k) * 5
      },
    }
  })

  return <div ref={ref} style={{ width: "100%", height: "100%", pointerEvents: "none" }} />
}
