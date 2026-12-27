import type { Dict } from '@/lib/i18n'
import PistonSim from './sim/PistonSim'
import { AnimatedGridPattern } from './magicui/animated-grid-pattern'
import CtaButton from './CtaButton'
import { NumberTicker } from './magicui/number-ticker'
import { cn } from '@/lib/utils'

type HomeText = Dict['home']

export default function Hero({ t }: { t: HomeText }) {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <AnimatedGridPattern
        numSquares={18}
        maxOpacity={0.12}
        duration={5}
        width={48}
        height={48}
        className={cn(
          '-z-10 fill-gold/30 stroke-gold/10 text-gold',
          '[mask-image:radial-gradient(70%_60%_at_50%_30%,white,transparent)]'
        )}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-16 lg:grid-cols-[1fr_1.15fr] lg:pt-20">
        <div>
          <p className="mb-4 text-sm font-medium text-gold">{t.hero.label}</p>
          <h1 className="font-display text-4xl leading-[1.2] font-extrabold text-ink sm:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{t.hero.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CtaButton target="#lab">{t.hero.cta_start}</CtaButton>
            <a
              href="#paths"
              className="rounded-full border border-border px-6 py-3 text-ink transition-colors hover:border-gold/60"
            >
              {t.hero.cta_browse}
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-7">
            {t.stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-3xl font-medium text-gold-light" dir="ltr" aria-label={`${s.value}${s.suffix}`}>
                  <NumberTicker value={s.value} className="text-gold-light dark:text-gold-light" aria-hidden="true" />
                  <span aria-hidden="true">{s.suffix}</span>
                </div>
                <p className="mt-1 text-sm leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <PistonSim t={t.sim} />
      </div>
    </section>
  )
}
