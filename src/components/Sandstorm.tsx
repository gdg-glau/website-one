import { useEffect, useRef } from 'react'
import { fitCanvas, usePrefersReducedMotion } from './hooks'

interface Grain {
  x: number
  y: number
  vx: number // velocity on top of the wind
  vy: number
  speed: number // personal wind factor
  r: number
  a: number
  spice: boolean
  phase: number
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
}

interface Ring {
  x: number
  y: number
  t: number
}

const SKIP = 'input, textarea, select, label, .sandworm'

/**
 * Full-screen sand + spice particles.
 * - moving the cursor drags sand along with it
 * - click: shockwave + spark burst
 * - press and hold: a dust devil swirls around the pointer
 * - scrolling whips up the wind
 */
export default function Sandstorm() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let w = 0
    let h = 0
    let grains: Grain[] = []
    const sparks: Spark[] = []
    const rings: Ring[] = []

    const spawn = (anywhere: boolean): Grain => {
      const spice = Math.random() < 0.12
      return {
        x: anywhere ? Math.random() * w : -20,
        y: Math.random() * h,
        vx: 0,
        vy: 0,
        speed: 0.5 + Math.random() * 1.5,
        r: spice ? 1 + Math.random() * 2 : 0.5 + Math.random() * 1.1,
        a: 0.18 + Math.random() * 0.5,
        spice,
        phase: Math.random() * Math.PI * 2,
      }
    }
    const { ctx, dispose } = fitCanvas(canvas, (cw, ch) => {
      w = cw
      h = ch
      const count = Math.min(520, Math.floor((w * h) / 3400))
      grains = Array.from({ length: count }, () => spawn(true))
    })

    const pointer = { x: -9999, y: -9999, px: -9999, py: -9999, vx: 0, vy: 0, down: false, downAt: 0 }
    let scrollBoost = 0
    let lastScroll = window.scrollY

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest?.(SKIP)) return
      pointer.down = true
      pointer.downAt = performance.now()
    }
    const onUp = (e: PointerEvent) => {
      if (!pointer.down) return
      pointer.down = false
      const held = performance.now() - pointer.downAt
      burst(e.clientX, e.clientY, held > 400 ? 2.2 : 1)
    }
    const onScroll = () => {
      const d = window.scrollY - lastScroll
      lastScroll = window.scrollY
      scrollBoost = Math.min(6, scrollBoost + Math.abs(d) * 0.04)
      for (const g of grains) g.y -= d * 0.15 * g.speed // depth parallax
    }

    const burst = (x: number, y: number, power: number) => {
      rings.push({ x, y, t: 0 })
      for (const g of grains) {
        const dx = g.x - x
        const dy = g.y - y
        const d = Math.hypot(dx, dy) || 1
        if (d < 300 * power) {
          const f = (1 - d / (300 * power)) * 14 * power
          g.vx += (dx / d) * f
          g.vy += (dy / d) * f
        }
      }
      const n = Math.round(26 * power)
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const s = 2 + Math.random() * 7 * power
        sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1 })
      }
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('scroll', onScroll, { passive: true })

    let raf = 0
    let t = 0
    const frame = () => {
      t += 0.016
      ctx.clearRect(0, 0, w, h)

      // smoothed pointer velocity
      if (pointer.px > -9000) {
        pointer.vx += (pointer.x - pointer.px - pointer.vx) * 0.3
        pointer.vy += (pointer.y - pointer.py - pointer.vy) * 0.3
      }
      pointer.px = pointer.x
      pointer.py = pointer.y
      scrollBoost *= 0.95

      const gust = 1 + Math.sin(t * 0.4) * 0.5 + Math.sin(t * 1.3) * 0.2 + scrollBoost
      const holding = pointer.down && performance.now() - pointer.downAt > 120
      const devil = holding ? Math.min(1, (performance.now() - pointer.downAt - 120) / 900) : 0

      if (holding) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 140 + devil * 80)
        glow.addColorStop(0, `rgba(255,150,60,${0.18 * devil})`)
        glow.addColorStop(1, 'rgba(255,150,60,0)')
        ctx.fillStyle = glow
        ctx.fillRect(pointer.x - 240, pointer.y - 240, 480, 480)
      }

      for (const g of grains) {
        const dx = g.x - pointer.x
        const dy = g.y - pointer.y
        const d2 = dx * dx + dy * dy
        const d = Math.sqrt(d2) || 1

        // drag sand along with the cursor's motion
        if (d < 170) {
          const f = 1 - d / 170
          g.vx += pointer.vx * 0.045 * f
          g.vy += pointer.vy * 0.045 * f
          g.vx += (dx / d) * 0.25 * f
          g.vy += (dy / d) * 0.25 * f
        }
        // dust devil: swirl + pull inward
        if (holding && d < 320) {
          const f = (1 - d / 320) * devil
          g.vx += (-dy / d) * 1.6 * f - (dx / d) * 0.55 * f
          g.vy += (dx / d) * 1.6 * f - (dy / d) * 0.55 * f
        }

        g.vx *= 0.93
        g.vy *= 0.93
        const mx = g.speed * gust + g.vx
        const my = Math.sin(t * 2 + g.phase) * 0.25 + g.vy
        g.x += mx
        g.y += my
        if (g.x > w + 20 || g.x < -40 || g.y < -20 || g.y > h + 20) Object.assign(g, spawn(false))

        if (g.spice) {
          const pulse = 0.6 + Math.sin(t * 3 + g.phase) * 0.4
          ctx.globalAlpha = 0.14 * pulse
          ctx.fillStyle = '#ff963d'
          ctx.beginPath()
          ctx.arc(g.x, g.y, g.r * 4, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalAlpha = Math.min(1, g.a + 0.3 * pulse)
          ctx.fillStyle = '#ffdaa3'
          ctx.beginPath()
          ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2)
          ctx.fill()
        } else {
          // streak along the direction of travel: faster sand = longer streak
          const len = Math.min(16, 1.5 + Math.hypot(mx, my) * 1.6)
          const sp = Math.hypot(mx, my) || 1
          ctx.globalAlpha = g.a
          ctx.strokeStyle = '#deaa6e'
          ctx.lineWidth = g.r
          ctx.beginPath()
          ctx.moveTo(g.x, g.y)
          ctx.lineTo(g.x - (mx / sp) * len, g.y - (my / sp) * len)
          ctx.stroke()
        }
      }

      // shockwave rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i]
        r.t += 0.025
        if (r.t >= 1) {
          rings.splice(i, 1)
          continue
        }
        const ease = 1 - Math.pow(1 - r.t, 3)
        ctx.globalAlpha = (1 - r.t) * 0.7
        ctx.strokeStyle = '#ff963d'
        ctx.lineWidth = 2 + (1 - r.t) * 4
        ctx.beginPath()
        ctx.arc(r.x, r.y, 10 + ease * 260, 0, Math.PI * 2)
        ctx.stroke()
      }

      // sparks
      ctx.fillStyle = '#ffdaa3'
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.95
        s.vy = s.vy * 0.95 + 0.06
        s.life -= 0.018
        if (s.life <= 0) {
          sparks.splice(i, 1)
          continue
        }
        ctx.globalAlpha = s.life
        ctx.beginPath()
        ctx.arc(s.x, s.y, 1 + s.life * 2, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      raf = requestAnimationFrame(frame)
    }

    if (reduced) {
      frame()
      cancelAnimationFrame(raf)
    } else {
      raf = requestAnimationFrame(frame)
    }
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('scroll', onScroll)
      dispose()
    }
  }, [reduced])

  return <canvas ref={ref} className="sandstorm" aria-hidden="true" />
}
