import { useEffect, useRef } from 'react'
import { fitCanvas, usePrefersReducedMotion } from './hooks'

const N = 72 // spine points
const GAP = 6 // px between spine points
const HEAD_R = 30

interface Dust {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  r: number
}

/** Body radius along the spine: swells just behind the head, tapers to the tail. */
const radiusAt = (i: number) => {
  const k = i / (N - 1)
  return 3 + (HEAD_R - 3) * Math.pow(1 - k, 0.85) * (1 + 0.12 * Math.sin(Math.min(1, k * 4) * Math.PI))
}

/**
 * A smooth, slithering sandworm that steers toward the pointer with a limited
 * turning rate (so it moves in curves, never snaps), leaves a groove in the
 * sand, kicks up dust, and opens a three-petal maw when it gets close.
 */
export default function Sandworm() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let w = 0
    let h = 0
    const { ctx, dispose } = fitCanvas(canvas, (cw, ch) => {
      w = cw
      h = ch
    })

    let heading = 0
    let speed = 2
    const spine = Array.from({ length: N }, (_, i) => ({ x: w * 0.3 - i * GAP, y: h * 0.55 }))
    const trail: { x: number; y: number }[] = []
    const dust: Dust[] = []
    const target = { x: w / 2, y: h / 2, active: false, last: 0 }
    let open = 0

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      target.x = e.clientX - r.left
      target.y = e.clientY - r.top
      target.active = true
      target.last = performance.now()
    }
    const onLeave = () => (target.active = false)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)

    let raf = 0
    let t = 0
    let prev = performance.now()

    const frame = (now: number) => {
      const dt = Math.min(2.5, (now - prev) / 16.67) // 1 = one 60fps frame
      prev = now
      t += 0.016 * dt

      // --- steering -------------------------------------------------------
      let tx = target.x
      let ty = target.y
      if (!target.active || now - target.last > 2500) {
        tx = w / 2 + Math.cos(t * 0.45) * w * 0.36
        ty = h / 2 + Math.sin(t * 0.8) * h * 0.28
      }
      // keep the lure away from the edges so the worm's loops stay in view
      tx = Math.max(90, Math.min(w - 90, tx))
      ty = Math.max(70, Math.min(h - 70, ty))
      const head = spine[0]
      const dist = Math.hypot(tx - head.x, ty - head.y)
      let diff = Math.atan2(ty - head.y, tx - head.x) - heading
      diff = Math.atan2(Math.sin(diff), Math.cos(diff)) // wrap to [-PI, PI]
      const turn = 0.045 + 0.08 * (60 / (dist + 60))
      heading += Math.max(-turn, Math.min(turn, diff)) * dt
      const want = Math.max(1.3, Math.min(7.5, dist * 0.045))
      speed += (want - speed) * 0.05 * dt
      head.x += Math.cos(heading) * speed * dt
      head.y += Math.sin(heading) * speed * dt
      // soft walls
      head.x = Math.max(-20, Math.min(w + 20, head.x))
      head.y = Math.max(-20, Math.min(h + 20, head.y))

      for (let i = 1; i < N; i++) {
        const a = spine[i - 1]
        const b = spine[i]
        const ang = Math.atan2(b.y - a.y, b.x - a.x)
        b.x = a.x + Math.cos(ang) * GAP
        b.y = a.y + Math.sin(ang) * GAP
      }

      trail.unshift({ x: head.x, y: head.y })
      if (trail.length > 160) trail.pop()

      open += ((dist < 110 ? 1 : 0) - open) * 0.07 * dt

      // dust kicked up beside the head
      if (Math.random() < 0.6 * dt) {
        const side = Math.random() < 0.5 ? 1 : -1
        const nx = -Math.sin(heading) * side
        const ny = Math.cos(heading) * side
        dust.push({
          x: head.x + nx * HEAD_R * 0.9,
          y: head.y + ny * HEAD_R * 0.9,
          vx: nx * (0.6 + Math.random()) + Math.cos(heading) * 0.4,
          vy: ny * (0.6 + Math.random()) + Math.sin(heading) * 0.4,
          life: 1,
          r: 6 + Math.random() * 8,
        })
      }

      // --- draw -----------------------------------------------------------
      ctx.clearRect(0, 0, w, h)

      // groove in the sand
      ctx.lineCap = 'butt'
      ctx.lineJoin = 'round'
      for (let i = trail.length - 1; i > 0; i--) {
        const k = 1 - i / trail.length
        ctx.strokeStyle = `rgba(10,4,0,${0.12 * k})`
        ctx.lineWidth = HEAD_R * 1.6 * k
        ctx.beginPath()
        ctx.moveTo(trail[i].x, trail[i].y)
        ctx.lineTo(trail[i - 1].x, trail[i - 1].y)
        ctx.stroke()
      }

      // dust
      for (let i = dust.length - 1; i >= 0; i--) {
        const d = dust[i]
        d.x += d.vx * dt
        d.y += d.vy * dt
        d.vx *= 0.96
        d.vy *= 0.96
        d.r += 0.25 * dt
        d.life -= 0.022 * dt
        if (d.life <= 0) {
          dust.splice(i, 1)
          continue
        }
        const puff = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r)
        puff.addColorStop(0, `rgba(222,170,110,${0.2 * d.life})`)
        puff.addColorStop(1, 'rgba(222,170,110,0)')
        ctx.fillStyle = puff
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // slither: displace the spine sideways with a travelling wave
      const pts = spine.map((p, i) => {
        const n = spine[Math.min(N - 1, i + 1)]
        const m = spine[Math.max(0, i - 1)]
        const ang = Math.atan2(m.y - n.y, m.x - n.x)
        const amp = 5 * Math.min(1, i / 10) * (1 - i / N)
        const off = Math.sin(i * 0.2 - t * 7) * amp
        const nx = -Math.sin(ang)
        const ny = Math.cos(ang)
        return { x: p.x + nx * off, y: p.y + ny * off, nx, ny, ang, r: radiusAt(i) }
      })

      const left = pts.map((p) => ({ x: p.x + p.nx * p.r, y: p.y + p.ny * p.r }))
      const right = pts.map((p) => ({ x: p.x - p.nx * p.r, y: p.y - p.ny * p.r }))
      const outline = () => {
        ctx.beginPath()
        ctx.moveTo(left[0].x, left[0].y)
        for (let i = 1; i < N - 1; i++) {
          ctx.quadraticCurveTo(left[i].x, left[i].y, (left[i].x + left[i + 1].x) / 2, (left[i].y + left[i + 1].y) / 2)
        }
        const tail = pts[N - 1]
        ctx.arc(tail.x, tail.y, tail.r, tail.ang - Math.PI / 2 + Math.PI, tail.ang + Math.PI / 2 + Math.PI, true)
        for (let i = N - 2; i > 0; i--) {
          ctx.quadraticCurveTo(right[i].x, right[i].y, (right[i].x + right[i - 1].x) / 2, (right[i].y + right[i - 1].y) / 2)
        }
        ctx.lineTo(right[0].x, right[0].y)
        ctx.closePath()
      }

      // shadow + body
      ctx.save()
      ctx.shadowColor = 'rgba(0,0,0,0.55)'
      ctx.shadowBlur = 24
      ctx.shadowOffsetY = 12
      outline()
      const hd = pts[0]
      const body = ctx.createLinearGradient(hd.x, hd.y, pts[N - 1].x, pts[N - 1].y)
      body.addColorStop(0, '#a8703f')
      body.addColorStop(0.5, '#7d4f2a')
      body.addColorStop(1, '#4a2c16')
      ctx.fillStyle = body
      ctx.fill()
      ctx.restore()

      // rounded highlight along the back
      ctx.beginPath()
      for (let i = 0; i < N; i++) {
        const p = pts[i]
        const x = p.x + p.nx * p.r * 0.35
        const y = p.y + p.ny * p.r * 0.35
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = 'rgba(255,218,163,0.18)'
      ctx.lineWidth = HEAD_R * 0.5
      ctx.stroke()
      ctx.lineWidth = HEAD_R * 0.18
      ctx.strokeStyle = 'rgba(255,230,190,0.16)'
      ctx.stroke()

      // ring segments wrapping around the body
      for (let i = 2; i < N - 2; i += 3) {
        const p = pts[i]
        const bow = p.r * 0.45
        const cx = p.x - Math.cos(p.ang) * bow
        const cy = p.y - Math.sin(p.ang) * bow
        ctx.beginPath()
        ctx.moveTo(left[i].x, left[i].y)
        ctx.quadraticCurveTo(cx, cy, right[i].x, right[i].y)
        ctx.strokeStyle = 'rgba(30,14,4,0.45)'
        ctx.lineWidth = 1.6
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(left[i].x - Math.cos(p.ang) * 2, left[i].y - Math.sin(p.ang) * 2)
        ctx.quadraticCurveTo(cx - Math.cos(p.ang) * 2, cy - Math.sin(p.ang) * 2, right[i].x - Math.cos(p.ang) * 2, right[i].y - Math.sin(p.ang) * 2)
        ctx.strokeStyle = 'rgba(255,210,150,0.12)'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // --- head / maw ---------------------------------------------------------
      const dir = Math.atan2(pts[0].y - pts[2].y, pts[0].x - pts[2].x)
      const mx = hd.x + Math.cos(dir) * 4
      const my = hd.y + Math.sin(dir) * 4
      const R = HEAD_R * (0.92 + open * 0.25)
      ctx.save()
      ctx.translate(mx, my)
      ctx.rotate(dir)

      // three petals fold outward as it opens
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2 + Math.PI / 3 + Math.sin(t * 3) * 0.05
        const reach = R * (0.95 + open * 0.75)
        const spread = 0.95
        ctx.beginPath()
        ctx.moveTo(Math.cos(a - spread) * R * 0.85, Math.sin(a - spread) * R * 0.85)
        ctx.quadraticCurveTo(Math.cos(a - 0.35) * reach * 1.1, Math.sin(a - 0.35) * reach * 1.1, Math.cos(a) * reach, Math.sin(a) * reach)
        ctx.quadraticCurveTo(Math.cos(a + 0.35) * reach * 1.1, Math.sin(a + 0.35) * reach * 1.1, Math.cos(a + spread) * R * 0.85, Math.sin(a + spread) * R * 0.85)
        ctx.closePath()
        ctx.fillStyle = '#8f5d33'
        ctx.fill()
        ctx.strokeStyle = 'rgba(30,14,4,0.5)'
        ctx.lineWidth = 1.2
        ctx.stroke()
        // inner face of petal, lined with teeth
        if (open > 0.05) {
          for (let j = -3; j <= 3; j++) {
            const ta = a + j * 0.18
            const r0 = R * 0.82
            const r1 = r0 + (reach - r0) * 0.75 * open * (1 - Math.abs(j) / 5)
            ctx.beginPath()
            ctx.moveTo(Math.cos(ta) * r0, Math.sin(ta) * r0)
            ctx.lineTo(Math.cos(ta) * r1, Math.sin(ta) * r1)
            ctx.strokeStyle = `rgba(255,236,205,${0.75 * open})`
            ctx.lineWidth = 1.4
            ctx.stroke()
          }
        }
      }

      // throat
      const throat = ctx.createRadialGradient(0, 0, 1, 0, 0, R * 0.85)
      throat.addColorStop(0, `rgba(255,150,61,${0.55 + open * 0.45})`)
      throat.addColorStop(0.35, 'rgba(120,40,8,0.95)')
      throat.addColorStop(1, 'rgba(18,8,2,1)')
      ctx.beginPath()
      ctx.arc(0, 0, R * 0.85, 0, Math.PI * 2)
      ctx.fillStyle = throat
      ctx.fill()
      // rings of baleen-like teeth spiralling inward
      for (let ring = 0; ring < 2; ring++) {
        const count = 28 - ring * 8
        const outer = R * (0.82 - ring * 0.22)
        const inner = outer - R * 0.16
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2 + t * (ring ? -0.5 : 0.35)
          ctx.beginPath()
          ctx.moveTo(Math.cos(a) * outer, Math.sin(a) * outer)
          ctx.lineTo(Math.cos(a + 0.05) * inner, Math.sin(a + 0.05) * inner)
          ctx.strokeStyle = `rgba(255,230,195,${0.65 - ring * 0.25})`
          ctx.lineWidth = 1.2
          ctx.stroke()
        }
      }
      ctx.restore()

      if (!reduced) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      dispose()
    }
  }, [reduced])

  return <canvas ref={ref} className="sandworm" aria-label="An animated sandworm that follows your cursor" role="img" />
}
