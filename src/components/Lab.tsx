import type { Dict } from '@/lib/i18n'
import { BentoCard, BentoGrid } from './magicui/bento-grid'
import ThermoEmbed from './sim/ThermoEmbed'
import { CyclesDiagram, HsDiagram, PhDiagram, TsDiagram, TvDiagram } from './diagrams'

type LabText = Dict['home']['lab']

const BG = { ph: PhDiagram, hs: HsDiagram, ts: TsDiagram, cycles: CyclesDiagram, tv: TvDiagram }
const SPAN: Record<string, string> = { ph: 'md:col-span-2', hs: 'md:col-span-1', ts: 'md:col-span-1', cycles: 'md:col-span-1', tv: 'md:col-span-1' }

// The diagram is the card's visual; the icon slot stays empty.
function NoIcon() {
  return null
}

export default function Lab({ t }: { t: LabText }) {
  return (
    <section id="lab" className="border-y border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{t.title}</h2>
        <p className="mt-3 max-w-2xl text-muted">{t.subtitle}</p>

        <div className="mt-10">
          <ThermoEmbed t={t} />
        </div>

        <BentoGrid className="mt-6 auto-rows-[19rem] grid-cols-1 md:grid-cols-3">
          {t.cards.map((c) => {
            const Bg = BG[c.key as keyof typeof BG]
            return (
              <BentoCard
                key={c.key}
                name={c.name}
                description={c.desc}
                href={`/thermo/index.html#unit-${c.unit}`}
                cta={c.cta}
                Icon={NoIcon}
                background={<Bg />}
                className={`col-span-1 bg-surface text-start ${SPAN[c.key]} [&_h3]:text-ink [&_p]:text-muted`}
              />
            )
          })}
        </BentoGrid>
      </div>
    </section>
  )
}
