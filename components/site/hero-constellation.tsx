'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function useSafeReduce() {
  const pref = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && !!pref
}

const NODES = [
  { id: 'ai', label: 'AI & Robotics', x: 120, y: 110, color: '#113746', lx: 120, ly: 64 },
  { id: 'health', label: 'Health & Bio-Med', x: 480, y: 110, color: '#2F7D3E', lx: 480, ly: 64 },
  { id: 'community', label: 'Community Outreach', x: 300, y: 420, color: '#8A5A12', lx: 300, ly: 478 },
]
const CENTER = { x: 300, y: 245 }

/** The main figure: three subjects connected through LiftUp. */
export function ConstellationFigure() {
  const reduce = useSafeReduce()
  return (
    <figure className="relative w-full">
      <svg viewBox="0 0 600 510" className="h-auto w-full" role="img" aria-labelledby="fig-title">
        <title id="fig-title">Diagram: AI &amp; Robotics, Health &amp; Bio-Med and Community Outreach connected through LiftUp STEM</title>
        {/* outer triangle */}
        {[[0, 1], [1, 2], [2, 0]].map(([a, b], k) => (
          <motion.line
            key={`o${k}`}
            x1={NODES[a]?.x} y1={NODES[a]?.y} x2={NODES[b]?.x} y2={NODES[b]?.y}
            stroke="#113746" strokeOpacity={0.16} strokeWidth={2}
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 0.3 + k * 0.2 }}
          />
        ))}
        {/* spokes to center, with flowing dashes */}
        {NODES.map((n, k) => (
          <g key={`s${n.id}`}>
            <motion.line
              x1={n.x} y1={n.y} x2={CENTER.x} y2={CENTER.y}
              stroke={n.color} strokeWidth={3} strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.9 + k * 0.25 }}
            />
            {!reduce && (
              <motion.circle
                r={5} fill="#E8A838"
                initial={{ cx: n.x, cy: n.y, opacity: 0 }}
                animate={{ cx: [n.x, CENTER.x], cy: [n.y, CENTER.y], opacity: [0, 1, 0] }}
                transition={{ duration: 2.4, delay: 2 + k * 0.8, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
              />
            )}
          </g>
        ))}
        {/* category nodes */}
        {NODES.map((n, k) => (
          <g key={n.id}>
            {!reduce && (
              <motion.circle
                cx={n.x} cy={n.y} r={22} fill="none" stroke={n.color} strokeWidth={2}
                style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, delay: k * 0.6, ease: 'easeOut' }}
              />
            )}
            <motion.circle
              cx={n.x} cy={n.y} r={22} fill={n.color}
              initial={reduce ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              style={{ transformOrigin: `${n.x}px ${n.y}px` }}
              transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.2 + k * 0.15 }}
            />
            <text x={n.lx} y={n.ly} textAnchor="middle" fill="#113746" fontSize="21" fontWeight={600} fontFamily="var(--font-display)">
              {n.label}
            </text>
          </g>
        ))}
        {/* center */}
        {!reduce && (
          <motion.circle
            cx={CENTER.x} cy={CENTER.y} r={46} fill="#E8A838"
            style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
            animate={{ scale: [1, 1.55], opacity: [0.35, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <motion.circle
          cx={CENTER.x} cy={CENTER.y} r={46} fill="#E8A838"
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
          transition={{ type: 'spring', stiffness: 160, damping: 12, delay: 0.7 }}
        />
        <text x={CENTER.x} y={CENTER.y + 7} textAnchor="middle" fill="#113746" fontSize="21" fontWeight={700} fontFamily="var(--font-display)">
          LiftUp
        </text>
      </svg>
      <figcaption className="eyebrow mt-2 text-center text-teal/70">
        Three subjects, one community of learners
      </figcaption>
    </figure>
  )
}
