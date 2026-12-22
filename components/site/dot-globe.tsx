'use client'

import { useEffect, useRef } from 'react'

type Vec = [number, number, number]

const TEXAS = { lat: 31.0, lon: -99.0 }
const DESTS = [
  { lat: -23.5, lon: -46.6 }, // Brazil
  { lat: -1.3, lon: 36.8 }, // Kenya
  { lat: 28.6, lon: 77.2 }, // India
  { lat: 14.6, lon: 121.0 }, // Philippines
  { lat: 51.5, lon: -0.1 }, // UK
  { lat: 19.4, lon: -99.1 }, // Mexico
]

function toVec(lat: number, lon: number): Vec {
  const phi = (lat * Math.PI) / 180
  const lam = (lon * Math.PI) / 180
  return [Math.cos(phi) * Math.sin(lam), Math.sin(phi), Math.cos(phi) * Math.cos(lam)]
}

function rotate(v: Vec, yaw: number, pitch: number): Vec {
  const [x, y, z] = v
  const cy = Math.cos(yaw), sy = Math.sin(yaw)
  const x1 = x * cy + z * sy
  const z1 = -x * sy + z * cy
  const cp = Math.cos(pitch), sp = Math.sin(pitch)
  return [x1, y * cp - z1 * sp, y * sp + z1 * cp]
}

function slerp(a: Vec, b: Vec, t: number): Vec {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const om = Math.acos(dot)
  if (om < 1e-4) return a
  const s = Math.sin(om)
  const k1 = Math.sin((1 - t) * om) / s
  const k2 = Math.sin(t * om) / s
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]
}

const POINTS: Vec[] = (() => {
  const n = 1100
  const pts: Vec[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const th = golden * i
    pts.push([Math.cos(th) * r, y, Math.sin(th) * r])
  }
  return pts
})()

export function DotGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext?.('2d')
    if (!canvas || !ctx) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false

    // Face Texas initially
    let yaw = (99 * Math.PI) / 180 - 0.35
    let pitch = (25 * Math.PI) / 180
    let dragging = false, lastX = 0, lastY = 0, velocity = reduce ? 0 : 0.0016
    let raf = 0, t0 = performance.now(), size = 0, dpr = 1

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = rect.width
      canvas.width = rect.width * dpr
      canvas.height = rect.width * dpr
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const texas = toVec(TEXAS.lat, TEXAS.lon)
    const dests = DESTS.map((d) => toVec(d.lat, d.lon))

    const draw = (now: number) => {
      const elapsed = (now - t0) / 1000
      if (!dragging) yaw += velocity
      const W = size * dpr
      const R = W * 0.4
      const cx = W / 2, cy = W / 2
      ctx.clearRect(0, 0, W, W)

      // sphere body
      const grad = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R)
      grad.addColorStop(0, 'rgba(17,55,70,0.05)')
      grad.addColorStop(1, 'rgba(17,55,70,0.14)')
      ctx.fillStyle = grad
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = 'rgba(17,55,70,0.35)'; ctx.lineWidth = 1.2 * dpr; ctx.stroke()

      // faint grid: latitude + longitude lines
      ctx.strokeStyle = 'rgba(17,55,70,0.1)'; ctx.lineWidth = 1 * dpr
      const drawLine = (gen: (s: number) => Vec) => {
        ctx.beginPath(); let pen = false
        for (let s = 0; s <= 72; s++) {
          const p = rotate(gen(s / 72), yaw, pitch)
          if (p[2] > 0) {
            const X = cx + p[0] * R, Y = cy - p[1] * R
            if (pen) ctx.lineTo(X, Y); else ctx.moveTo(X, Y)
            pen = true
          } else pen = false
        }
        ctx.stroke()
      }
      for (let lat = -60; lat <= 60; lat += 30) drawLine((s) => toVec(lat, -180 + s * 360))
      for (let lon = -180; lon < 180; lon += 30) drawLine((s) => toVec(-90 + s * 180, lon))

      // dots
      for (const v of POINTS) {
        const p = rotate(v, yaw, pitch)
        if (p[2] <= 0) continue
        ctx.fillStyle = `rgba(17,55,70,${0.15 + p[2] * 0.45})`
        ctx.beginPath(); ctx.arc(cx + p[0] * R, cy - p[1] * R, (0.8 + p[2] * 0.9) * dpr, 0, Math.PI * 2); ctx.fill()
      }

      // arcs from Texas
      dests.forEach((d, i) => {
        ctx.beginPath(); let pen = false
        for (let s = 0; s <= 60; s++) {
          const t = s / 60
          const base = slerp(texas, d, t)
          const lift = 1 + Math.sin(Math.PI * t) * 0.22
          const p = rotate([base[0] * lift, base[1] * lift, base[2] * lift], yaw, pitch)
          const visible = p[2] > -0.15
          if (visible) {
            const X = cx + p[0] * R, Y = cy - p[1] * R
            if (pen) ctx.lineTo(X, Y); else ctx.moveTo(X, Y)
            pen = true
          } else pen = false
        }
        ctx.setLineDash([5 * dpr, 6 * dpr])
        ctx.lineDashOffset = reduce ? 0 : -elapsed * 22 * dpr
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(232,168,56,0.9)' : 'rgba(47,125,62,0.75)'
        ctx.lineWidth = 1.6 * dpr
        ctx.stroke()
        ctx.setLineDash([])
        const e = rotate(d, yaw, pitch)
        if (e[2] > 0) {
          ctx.fillStyle = '#2F7D3E'
          ctx.beginPath(); ctx.arc(cx + e[0] * R, cy - e[1] * R, 3.2 * dpr, 0, Math.PI * 2); ctx.fill()
        }
      })

      // Texas marker
      const tx = rotate(texas, yaw, pitch)
      if (tx[2] > 0) {
        const X = cx + tx[0] * R, Y = cy - tx[1] * R
        const pulse = reduce ? 0 : (elapsed % 2) / 2
        ctx.strokeStyle = `rgba(232,168,56,${1 - pulse})`; ctx.lineWidth = 2 * dpr
        ctx.beginPath(); ctx.arc(X, Y, (7 + pulse * 14) * dpr, 0, Math.PI * 2); ctx.stroke()
        ctx.fillStyle = '#E8A838'
        ctx.beginPath(); ctx.arc(X, Y, 6 * dpr, 0, Math.PI * 2); ctx.fill()
        ctx.strokeStyle = '#113746'; ctx.lineWidth = 1.5 * dpr; ctx.stroke()
        ctx.font = `600 ${14 * dpr}px Inter, sans-serif`
        ctx.fillStyle = '#113746'
        ctx.fillText('Texas', X + 12 * dpr, Y + 5 * dpr)
      }

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture?.(e.pointerId) }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX, dy = e.clientY - lastY
      lastX = e.clientX; lastY = e.clientY
      yaw += dx * 0.008
      pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.008))
    }
    const up = () => { dragging = false }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') yaw -= 0.15
      if (e.key === 'ArrowRight') yaw += 0.15
      if (e.key === 'ArrowUp') pitch = Math.max(-1.2, pitch - 0.15)
      if (e.key === 'ArrowDown') pitch = Math.min(1.2, pitch + 0.15)
    }
    canvas.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    canvas.addEventListener('keydown', key)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect()
      canvas.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      canvas.removeEventListener('keydown', key)
    }
  }, [])

  return (
    <figure className="mx-auto w-full max-w-[480px]">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label="Interactive globe with a marker on Texas and dashed illustrative lines to other parts of the world. Drag or use arrow keys to turn it."
        className="aspect-square w-full cursor-grab touch-none select-none rounded-full active:cursor-grabbing"
      />
      <figcaption className="mt-3 text-center text-[15px] text-teal/75">
        <span className="eyebrow mr-2 font-semibold text-amber-700">Fig. 1</span>
        Illustrative outreach goals.
      </figcaption>
    </figure>
  )
}
