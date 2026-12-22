'use client'

import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches ?? false
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
    if (!fine || reduced) return
    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, visible = false
    const onMove = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY
      if (!visible) { visible = true; rx = x; ry = y }
      const target = e.target as HTMLElement | null
      const interactive = !!target?.closest?.('a, button, [role="button"], select, label, input, textarea')
      ringRef.current?.classList?.toggle?.('cursor-hover', interactive)
    }
    const onLeave = () => { visible = false; if (ringRef.current) ringRef.current.style.opacity = '0' }
    const tick = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
      if (ringRef.current) { ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`; ringRef.current.style.opacity = visible ? '1' : '0' }
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  if (!enabled) return null
  return (
    <>
      <style>{`.cursor-ring{transition:width .2s,height .2s,margin .2s,border-color .2s,background-color .2s}.cursor-ring.cursor-hover{width:48px;height:48px;margin:-24px 0 0 -24px;border-color:#E8A838;background-color:rgba(232,168,56,.12)}`}</style>
      <div ref={ringRef} aria-hidden="true" className="cursor-ring pointer-events-none fixed left-0 top-0 z-[9999] -ml-4 -mt-4 h-8 w-8 rounded-full border-2 border-teal/40 opacity-0" />
    </>
  )
}
