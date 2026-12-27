import type { Dict } from '@/lib/i18n'

type ProjText = Dict['home']['projects']

const S = { stroke: '#c9a96e', strokeWidth: 1.6, fill: 'none' } as const
const DRAW: Record<string, React.ReactNode> = {
  hp: (
    <>
      <rect x="10" y="14" width="80" height="62" rx="3" {...S} />
      <circle cx="38" cy="45" r="20" {...S} />
      <path d="M38 25v40M18 45h40M24 31l28 28M52 31 24 59" {...S} strokeOpacity=".4" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M66 ${26 + i * 9}h18`} {...S} />)}
      <path d="M90 60h16v-30" stroke="#a8394a" strokeWidth="2" fill="none" />
    </>
  ),
  plant: (
    <>
      <rect x="8" y="40" width="30" height="40" {...S} />
      <path d="M14 40V20h8v20" {...S} />
      <path d="M50 30h34l8 14H42z" {...S} />
      <circle cx="98" cy="62" r="10" {...S} />
      <path d="M38 50h10M67 44v18h21" stroke="#a8394a" strokeWidth="2" fill="none" />
      <path d="M98 72v8H38" stroke="#7f9bb8" strokeWidth="2" fill="none" />
    </>
  ),
  engine: (
    <>
      <rect x="36" y="8" width="36" height="48" {...S} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M28 ${16 + i * 10}h52`} {...S} strokeOpacity=".5" />)}
      <rect x="40" y="30" width="28" height="10" fill="#1b181d" stroke="#e2c898" strokeWidth="1.4" />
      <path d="M54 40 L46 64" {...S} />
      <circle cx="54" cy="70" r="14" {...S} />
      <circle cx="46" cy="66" r="2.5" fill="#c9a96e" />
      <path d="M54 2v6" stroke="#a8394a" strokeWidth="2" />
    </>
  ),
  gt: (
    <>
      <path d="M8 30 L40 38 V62 L8 70 Z" {...S} />
      <rect x="40" y="38" width="30" height="24" {...S} />
      <path d="M70 38 L104 26 V74 L70 62 Z" {...S} />
      <path d="M4 50h108" {...S} strokeDasharray="8 3 2 3" strokeOpacity=".6" />
      <path d="M46 50 q6 -8 12 0 q6 8 12 0" stroke="#a8394a" strokeWidth="2" fill="none" />
    </>
  ),
}

export default function Projects({ t }: { t: ProjText }) {
  return (
    <section id="projects" className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{t.title}</h2>
        <p className="mt-3 max-w-2xl text-muted">{t.subtitle}</p>

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {t.items.map((p) => (
            <li key={p.key} className="flex gap-5 rounded-2xl border border-border bg-background p-5">
              <svg viewBox="0 0 112 84" className="h-24 w-32 shrink-0" aria-hidden="true">
                <rect x=".5" y=".5" width="111" height="83" fill="none" stroke="#c9a96e" strokeOpacity=".15" />
                {DRAW[p.key]}
              </svg>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-ink">{p.name}</h3>
                <p className="ltr-term text-xs text-gold">{p.de}</p>
                <p className="mt-3 text-xs text-muted">{t.compute}</p>
                <ul className="mt-1 list-disc space-y-0.5 ps-5 text-sm text-ink/90 marker:text-gold">
                  {p.points.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <a href={`/thermo/index.html#unit-${p.unit}`} className="mt-3 inline-block text-sm text-gold hover:text-gold-light hover:underline">
                  {t.open}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
