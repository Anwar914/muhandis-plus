'use client'

import { useMemo, useState } from 'react'
import type { Dict } from '@/lib/i18n'
import { MagicCard } from './magicui/magic-card'

type ToolText = Dict['home']['tools']

const UNITS: Record<string, number> = { kPa: 1, bar: 100, MPa: 1000, psi: 6.894757, atm: 101.325 }

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <MagicCard className="h-full rounded-2xl" gradientFrom="#c9a96e" gradientTo="#7d1f2c" gradientColor="#1f1a1d" gradientSize={240}>
      <div className="flex h-full flex-col gap-4 p-6">
        <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
        {children}
      </div>
    </MagicCard>
  )
}

export default function Tools({ t }: { t: ToolText }) {
  const [th, setTh] = useState(500)
  const [tl, setTl] = useState(25)
  const eta = Math.max(0, 1 - (tl + 273.15) / (th + 273.15))

  const [val, setVal] = useState('1')
  const [unit, setUnit] = useState('bar')
  const kpa = (parseFloat(val.replace(',', '.')) || 0) * UNITS[unit]

  const [q, setQ] = useState('')
  const terms = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? t.glossary.terms.filter((r) => r.some((x) => x.toLowerCase().includes(s))) : t.glossary.terms
  }, [q, t.glossary.terms])

  return (
    <section id="tools" className="mx-auto max-w-6xl px-5 pb-20">
      <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{t.title}</h2>
      <p className="mt-3 text-muted">{t.subtitle}</p>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <Card title={t.carnot.name}>
          {(
            [
              [t.carnot.hot, th, setTh, 100, 1500],
              [t.carnot.cold, tl, setTl, -50, 99],
            ] as const
          ).map(([label, v, set, min, max]) => (
            <label key={label} className="block text-sm">
              <span className="flex justify-between">
                <span>{label}</span>
                <span className="font-mono text-gold-light" dir="ltr">{v} °C</span>
              </span>
              <input type="range" min={min} max={max} step={5} value={v} onChange={(e) => set(+e.target.value)} className="mt-2 w-full" aria-label={label} />
            </label>
          ))}
          <div className="mt-auto">
            <div className="text-sm text-muted">{t.carnot.result}</div>
            <div className="font-mono text-4xl text-gold-light" dir="ltr">{(eta * 100).toFixed(1)}%</div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full bg-gradient-to-l from-burgundy-light to-gold transition-[width] duration-300" style={{ width: `${eta * 100}%` }} />
            </div>
            <p className="mt-2 font-mono text-xs text-muted" dir="ltr">{t.carnot.note}</p>
          </div>
        </Card>

        <Card title={t.units.name}>
          <div className="flex gap-2" dir="ltr">
            <input
              inputMode="decimal"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              aria-label={t.units.value}
              className="w-full min-w-0 rounded-lg border border-border bg-surface-2 px-3 py-2 font-mono text-ink focus:border-gold/60 focus:outline-none"
            />
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              aria-label={t.units.from}
              className="rounded-lg border border-border bg-surface-2 px-2 py-2 font-mono text-ink"
            >
              {Object.keys(UNITS).map((u) => <option key={u}>{u}</option>)}
            </select>
          </div>
          <ul className="mt-auto divide-y divide-border font-mono text-sm" dir="ltr">
            {Object.entries(UNITS).filter(([u]) => u !== unit).map(([u, f]) => (
              <li key={u} className="flex justify-between py-2">
                <span className="text-muted">{u}</span>
                <span className="text-ink tabular-nums">{(kpa / f).toPrecision(5).replace(/\.?0+$/, '')}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title={t.glossary.name}>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.glossary.placeholder}
            aria-label={t.glossary.placeholder}
            className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-ink placeholder:text-muted/70 focus:border-gold/60 focus:outline-none"
          />
          <dl className="max-h-56 divide-y divide-border overflow-y-auto pe-1 text-sm">
            {terms.map(([a, d, e]) => (
              <div key={d} className="flex items-baseline justify-between gap-3 py-2">
                <dt className="text-ink">{a}</dt>
                <dd className="text-end text-xs text-muted">
                  <span className="ltr-term text-gold-light">{d}</span>
                  <br />
                  <span className="ltr-term">{e}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </section>
  )
}
