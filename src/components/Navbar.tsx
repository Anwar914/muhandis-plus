'use client'

import { useState } from 'react'
import type { Dict } from '@/lib/i18n'

type NavText = Dict['home']['nav']

export default function Navbar({ t }: { t: NavText }) {
  const [open, setOpen] = useState(false)
  const links: [string, string][] = [
    ['#paths', t.paths],
    ['#lab', t.lab],
    ['#lessons', t.lessons],
    ['#tools', t.tools],
    ['#projects', t.projects],
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <a href="#top" className="font-display text-2xl font-bold text-ink" aria-label="مهندس+">
          {t.brand}
          <span className="text-gold">+</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm text-muted lg:flex">
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} className="transition-colors hover:text-gold-light">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden rounded-lg border border-border px-4 py-1.5 text-sm text-ink transition-colors hover:border-gold/50 sm:block"
          >
            {t.login}
          </button>
          <button
            type="button"
            className="rounded-lg bg-burgundy px-4 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-burgundy-light"
          >
            {t.register}
          </button>
          <button
            type="button"
            className="ms-1 grid h-9 w-9 place-items-center rounded-lg border border-border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
              <path
                d={open ? 'M5 5l10 10M15 5 5 15' : 'M3 6h14M3 10h14M3 14h14'}
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-nav" className="border-t border-border px-5 py-3 lg:hidden">
          {links.map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2.5 text-ink hover:bg-surface"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
