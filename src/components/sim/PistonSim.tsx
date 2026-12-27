'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import type { Dict } from '@/lib/i18n'

type SimText = Dict['home']['sim']

const R = 8.314 // J/(mol·K)
const N_MOL = 0.04 // mol
const N_PARTICLES = 34

// Cylinder geometry in SVG units
const CX = 200
const CYL_W = 150
const CYL_BOTTOM = 330
const CYL_TOP = 70
const V_MIN = 0.5
const V_MAX = 3

const pressure = (tC: number, vL: number) => (N_MOL * R * (tC + 273.15)) / (vL / 1000) / 1000 // kPa

function mix(a: number[], b: number[], k: number) {
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`
}

export default function PistonSim({ t }: { t: SimText }) {
  const [tC, setTC] = useState(20)
  const [vL, setVL] = useState(1.2)
  const reduce = useReducedMotion()
  const dotsRef = useRef<SVGGElement>(null)
  const state = useRef({ tC, vL })
  state.current = { tC, vL }

  const p = pressure(tC, vL)
  const pistonY = CYL_BOTTOM - ((vL - V_MIN) / (V_MAX - V_MIN)) * (CYL_BOTTOM - CYL_TOP - 40) - 40
  const heat = Math.min(1, Math.max(0, (tC + 100) / 500))
  const gasColor = mix([127, 155, 184], [168, 57, 74], heat)

  // Particle motion: speed grows with sqrt(T); positions live in refs, not React state
  const particles = useMemo(
    () =>
      Array.from({ length: N_PARTICLES }, (_, i) => ({
        x: Math.sin(i * 12.9898) * 0.5 + 0.5,
        y: Math.sin(i * 78.233) * 0.5 + 0.5,
        a: i * 2.399,
      })),
    []
  )

  useEffect(() => {
    const g = dotsRef.current
    if (!g) return
    const circles = Array.from(g.children) as SVGCircleElement[]
    let raf = 0
    let last = performance.now()

    const place = () => {
      const { vL: v } = state.current
      const top = CYL_BOTTOM - ((v - V_MIN) / (V_MAX - V_MIN)) * (CYL_BOTTOM - CYL_TOP - 40) - 40 + 16
      particles.forEach((pt, i) => {
        circles[i]?.setAttribute('cx', String(CX - CYL_W / 2 + 10 + pt.x * (CYL_W - 20)))
        circles[i]?.setAttribute('cy', String(top + 6 + pt.y * (CYL_BOTTOM - top - 14)))
      })
    }

    if (reduce) {
      place()
      return
    }

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const speed = 0.15 * Math.sqrt((state.current.tC + 273.15) / 293)
      particles.forEach((pt) => {
        pt.x += Math.cos(pt.a) * speed * dt * 2.2
        pt.y += Math.sin(pt.a) * speed * dt * 2.2
        if (pt.x < 0 || pt.x > 1) {
          pt.a = Math.PI - pt.a
          pt.x = Math.min(1, Math.max(0, pt.x))
        }
        if (pt.y < 0 || pt.y > 1) {
          pt.a = -pt.a
          pt.y = Math.min(1, Math.max(0, pt.y))
        }
      })
      place()
      raf = requestAnimationFrame(step)
    }

    // Run only while visible
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) {
        last = performance.now()
        raf = requestAnimationFrame(step)
      }
    })
    io.observe(g)
    place()
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [particles, reduce])

  // P–T chart (current volume)
  const chart = useMemo(() => {
    const W = 220
    const H = 110
    const T0 = -100
    const T1 = 400
    const pMax = pressure(T1, V_MIN)
    const X = (tc: number) => 30 + ((tc - T0) / (T1 - T0)) * (W - 40)
    const Y = (pk: number) => H - 18 - (pk / pMax) * (H - 30)
    return { W, H, X, Y, line: `M${X(T0)},${Y(pressure(T0, vL))} L${X(T1)},${Y(pressure(T1, vL))}` }
  }, [vL])

  return (
    <figure className="relative overflow-hidden rounded-2xl border border-border bg-surface/80 shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)]">
      <figcaption className="flex items-center justify-between border-b border-border px-5 py-3 text-sm">
        <span className="font-display font-bold text-ink">{t.title}</span>
        <span className="font-mono text-xs text-muted" dir="ltr">
          {t.law}
        </span>
      </figcaption>

      <div className="grid gap-0 md:grid-cols-[1.25fr_1fr]">
        {/* Blueprint drawing */}
        <svg viewBox="0 0 400 400" className="h-auto w-full" role="img" aria-label={t.title} style={{ direction: 'ltr' }}>
          <defs>
            <pattern id="bp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="rgba(201,169,110,.07)" />
            </pattern>
            <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0V6" stroke="#c9a96e" strokeOpacity=".45" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#bp-grid)" />

          {/* gas */}
          <rect
            x={CX - CYL_W / 2}
            y={pistonY + 16}
            width={CYL_W}
            height={CYL_BOTTOM - pistonY - 16}
            fill={gasColor}
            fillOpacity={0.14}
            style={{ transition: 'fill .3s' }}
          />
          <g ref={dotsRef} fill={gasColor}>
            {particles.map((_, i) => (
              <circle key={i} r="3.2" cx={CX} cy={CYL_BOTTOM - 20} />
            ))}
          </g>

          {/* cylinder walls (section view, hatched) */}
          <rect x={CX - CYL_W / 2 - 12} y={CYL_TOP} width="12" height={CYL_BOTTOM - CYL_TOP + 12} fill="url(#hatch)" stroke="#c9a96e" />
          <rect x={CX + CYL_W / 2} y={CYL_TOP} width="12" height={CYL_BOTTOM - CYL_TOP + 12} fill="url(#hatch)" stroke="#c9a96e" />
          <rect x={CX - CYL_W / 2} y={CYL_BOTTOM} width={CYL_W} height="12" fill="url(#hatch)" stroke="#c9a96e" />

          {/* piston + rod */}
          <g style={{ transition: reduce ? undefined : 'transform .25s ease-out' }} transform={`translate(0 ${pistonY})`}>
            <rect x={CX - CYL_W / 2 + 1} y="0" width={CYL_W - 2} height="16" fill="#1b181d" stroke="#e2c898" strokeWidth="1.4" />
            <line x1={CX - CYL_W / 2 + 1} y1="5" x2={CX + CYL_W / 2 - 1} y2="5" stroke="#c9a96e" strokeOpacity=".5" />
            <line x1={CX - CYL_W / 2 + 1} y1="10" x2={CX + CYL_W / 2 - 1} y2="10" stroke="#c9a96e" strokeOpacity=".5" />
            <rect x={CX - 7} y={-pistonY + 20} width="14" height={pistonY - 20} fill="#1b181d" stroke="#e2c898" strokeWidth="1.2" />
          </g>
          {/* centre line */}
          <line x1={CX} y1="20" x2={CX} y2="360" stroke="#c9a96e" strokeOpacity=".35" strokeDasharray="14 4 2 4" />

          {/* dimension: gas height ∝ V */}
          <g stroke="#e2c898" strokeWidth="1" fill="#e2c898">
            <line x1={CX + CYL_W / 2 + 30} y1={pistonY + 16} x2={CX + CYL_W / 2 + 30} y2={CYL_BOTTOM} />
            <line x1={CX + CYL_W / 2 + 14} y1={pistonY + 16} x2={CX + CYL_W / 2 + 36} y2={pistonY + 16} strokeOpacity=".6" />
            <line x1={CX + CYL_W / 2 + 14} y1={CYL_BOTTOM} x2={CX + CYL_W / 2 + 36} y2={CYL_BOTTOM} strokeOpacity=".6" />
            <path d={`M${CX + CYL_W / 2 + 30},${pistonY + 16} l-3,8 h6 z M${CX + CYL_W / 2 + 30},${CYL_BOTTOM} l-3,-8 h6 z`} stroke="none" />
            <text
              x={CX + CYL_W / 2 + 40}
              y={(pistonY + 16 + CYL_BOTTOM) / 2}
              fontSize="12"
              fontFamily="JetBrains Mono, monospace"
              stroke="none"
              dominantBaseline="middle"
            >
              V={vL.toFixed(2)} L
            </text>
          </g>

          {/* title block */}
          <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#a39b90">
            <rect x="14" y="356" width="372" height="30" fill="none" stroke="#c9a96e" strokeOpacity=".5" />
            <line x1="250" y1="356" x2="250" y2="386" stroke="#c9a96e" strokeOpacity=".5" />
            <text x="22" y="375">{t.sheet}</text>
            <text x="258" y="375">n = 0.04 mol, M 1:5</text>
          </g>
        </svg>

        {/* Readouts + controls */}
        <div className="flex flex-col gap-5 border-t border-border p-5 md:border-s md:border-t-0">
          <div>
            <div className="text-sm text-muted">{t.pressure}</div>
            <div className="font-mono text-4xl font-medium text-gold-light tabular-nums" dir="ltr">
              {p.toFixed(1)} <span className="text-lg text-muted">kPa</span>
            </div>
          </div>

          <label className="block">
            <span className="flex justify-between text-sm">
              <span>{t.temperature}</span>
              <span className="font-mono text-gold-light" dir="ltr">
                {tC} °C = {(tC + 273.15).toFixed(0)} K
              </span>
            </span>
            <input
              type="range"
              min={-100}
              max={400}
              step={5}
              value={tC}
              onChange={(e) => setTC(+e.target.value)}
              className="mt-2 w-full"
              aria-label={t.temperature}
            />
          </label>

          <label className="block">
            <span className="flex justify-between text-sm">
              <span>{t.volume}</span>
              <span className="font-mono text-gold-light" dir="ltr">
                {vL.toFixed(2)} L
              </span>
            </span>
            <input
              type="range"
              min={V_MIN}
              max={V_MAX}
              step={0.05}
              value={vL}
              onChange={(e) => setVL(+e.target.value)}
              className="mt-2 w-full"
              aria-label={t.volume}
            />
          </label>

          <div>
            <div className="mb-1 text-xs text-muted">{t.chart}</div>
            <svg viewBox={`0 0 ${chart.W} ${chart.H}`} className="w-full" style={{ direction: 'ltr' }} aria-hidden="true">
              <line x1="30" y1={chart.H - 18} x2={chart.W - 6} y2={chart.H - 18} stroke="#a39b90" strokeOpacity=".5" />
              <line x1="30" y1="6" x2="30" y2={chart.H - 18} stroke="#a39b90" strokeOpacity=".5" />
              <path d={chart.line} stroke="#c9a96e" strokeWidth="2" fill="none" />
              <circle cx={chart.X(tC)} cy={chart.Y(p)} r="4.5" fill="#a8394a" stroke="#efe9df" strokeWidth="1.5" />
              <text x="32" y="14" fontSize="9" fill="#a39b90" fontFamily="JetBrains Mono, monospace">P</text>
              <text x={chart.W - 14} y={chart.H - 6} fontSize="9" fill="#a39b90" fontFamily="JetBrains Mono, monospace">T</text>
            </svg>
          </div>

          <p className="text-sm leading-relaxed text-muted">{t.hint}</p>
        </div>
      </div>
    </figure>
  )
}
