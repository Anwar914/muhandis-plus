'use client'

import { forwardRef, useRef } from 'react'
import type { Dict } from '@/lib/i18n'
import { AnimatedBeam } from './magicui/animated-beam'
import { cn } from '@/lib/utils'

type PathText = Dict['home']['paths']
type NodeKey = keyof PathText['nodes']
type Status = 'available' | 'project' | 'soon'

const NODES: Record<NodeKey, { status: Status; href?: string }> = {
  math: { status: 'soon' },
  mech: { status: 'soon' },
  mat: { status: 'soon' },
  thermo: { status: 'available', href: '/thermo/index.html' },
  fluid: { status: 'project', href: 'https://github.com/Anwar914/fluid-mechanics-ar-en' },
  control: { status: 'project', href: 'https://github.com/Anwar914/mizan-control-streamlit' },
  drawing: { status: 'project', href: 'https://github.com/Anwar914/mastara-engineering-drawing' },
  energy: { status: 'soon' },
}
const INPUTS: NodeKey[] = ['math', 'mech', 'mat']
const OUTPUTS: NodeKey[] = ['fluid', 'control', 'drawing', 'energy']

const Node = forwardRef<HTMLDivElement, { k: NodeKey; t: PathText; big?: boolean }>(({ k, t, big }, ref) => {
  const n = t.nodes[k]
  const meta = NODES[k]
  const badge = { available: t.available, project: t.project, soon: t.soon }[meta.status]
  const body = (
    <>
      <span
        className={cn(
          'mb-2 inline-block rounded-full px-2 py-0.5 text-[11px]',
          meta.status === 'available' && 'bg-burgundy text-ink',
          meta.status === 'project' && 'border border-gold/40 text-gold-light',
          meta.status === 'soon' && 'border border-border text-muted'
        )}
      >
        {badge}
      </span>
      <h3 className={cn('font-display font-bold text-ink', big ? 'text-2xl' : 'text-base')}>{n.ar}</h3>
      <p className="mt-1 text-xs leading-relaxed break-words text-muted">
        <span className="ltr-term">{n.de}</span>
        <br />
        <span className="ltr-term">{n.en}</span>
      </p>
    </>
  )
  return (
    <div
      ref={ref}
      className={cn(
        'relative z-10 rounded-xl border bg-surface p-4',
        big ? 'border-gold/60 p-6 shadow-[0_0_60px_-20px_rgba(201,169,110,.45)]' : 'border-border'
      )}
    >
      {meta.href ? (
        <a
          href={meta.href}
          className="block focus-visible:outline-none"
          {...(meta.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
          aria-label={`${t.open}: ${n.ar}`}
        >
          {body}
        </a>
      ) : (
        body
      )}
    </div>
  )
})
Node.displayName = 'Node'

export default function Paths({ t }: { t: PathText }) {
  const box = useRef<HTMLDivElement>(null)
  const center = useRef<HTMLDivElement>(null)
  const ins = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)]
  const outs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)]

  return (
    <section id="paths" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{t.title}</h2>
      <p className="mt-3 max-w-2xl text-muted">{t.subtitle}</p>

      <div ref={box} className="relative mt-12 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr_1fr] lg:gap-16">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 lg:gap-6">
          {INPUTS.map((k, i) => (
            <Node key={k} k={k} t={t} ref={ins[i]} />
          ))}
        </div>

        <div className="mx-auto w-full max-w-sm">
          <Node k="thermo" t={t} ref={center} big />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
          {OUTPUTS.map((k, i) => (
            <Node key={k} k={k} t={t} ref={outs[i]} />
          ))}
        </div>

        {ins.map((r, i) => (
          <AnimatedBeam
            key={`in-${i}`}
            containerRef={box}
            fromRef={r}
            toRef={center}
            curvature={(i - 1) * 30}
            reverse
            duration={4}
            delay={i * 0.4}
            pathColor="#c9a96e"
            pathOpacity={0.18}
            gradientStartColor="#e2c898"
            gradientStopColor="#c9a96e"
          />
        ))}
        {outs.map((r, i) => (
          <AnimatedBeam
            key={`out-${i}`}
            containerRef={box}
            fromRef={center}
            toRef={r}
            curvature={(i - 1.5) * 24}
            reverse
            duration={4}
            delay={1.2 + i * 0.3}
            pathColor="#c9a96e"
            pathOpacity={0.18}
            gradientStartColor="#a8394a"
            gradientStopColor="#e2c898"
          />
        ))}
      </div>
    </section>
  )
}
