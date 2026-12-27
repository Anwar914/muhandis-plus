import type { Dict } from '@/lib/i18n'

export default function Footer({ t, brand }: { t: Dict['home']['footer']; brand: string }) {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <div>
        <span className="font-display text-lg font-bold text-ink">
          {brand}
          <span className="text-gold">+</span>
        </span>
        <p className="mt-1 max-w-md">{t.line}</p>
      </div>
      <div className="flex gap-5">
        <a href="https://github.com/Anwar914/muhandis-plus" target="_blank" rel="noreferrer" className="hover:text-gold-light">
          {t.github}
        </a>
        <a href="#top" className="hover:text-gold-light">
          {t.top}
        </a>
      </div>
    </footer>
  )
}
