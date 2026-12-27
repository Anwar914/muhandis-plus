'use client'
import { useState } from 'react'
import Fuse from 'fuse.js'
import type { Dict } from '@/lib/i18n'
import { MagicCard } from './magicui/magic-card'

type LessonText = Dict['home']['lessons']

const VIDEOS = [
  {id:1,title:'ميكانيكا التربة والأساسات',subject:'مدني',dur:'١٤ دق'},
  {id:2,title:'ديناميكا الموائع التطبيقية',subject:'ميكانيكا',dur:'١٨ دق'},
  {id:3,title:'الدوائر الكهربائية تيار متردد',subject:'كهرباء',dur:'١١ دق'},
  {id:4,title:'خوارزميات وهياكل البيانات',subject:'حاسوب',dur:'٢٢ دق'},
  {id:5,title:'التفاضل والتكامل الهندسي',subject:'رياضيات',dur:'١٢ دق'},
  {id:6,title:'قوانين نيوتن وميكانيكا الحركة',subject:'ميكانيكا',dur:'١٥ دق'},
  {id:7,title:'الجدول الدوري للعناصر',subject:'كيمياء',dur:'٨ دق'},
  {id:8,title:'المعادلات التفاضلية التطبيقية',subject:'رياضيات',dur:'١٩ دق'},
]

const fuse = new Fuse(VIDEOS, {
  keys: ['title','subject'],
  threshold: 0.4,
  includeScore: true,
})

export default function Search({ t }: { t: LessonText }) {
  const [query, setQuery] = useState('')
  const results = query.trim()
    ? fuse.search(query).map(r => r.item)
    : VIDEOS

  return (
    <section id="lessons" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{t.title}</h2>
      <p className="mt-3 text-muted">{t.subtitle}</p>

      <div className="relative mt-8">
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          className="w-full rounded-xl border border-gold/25 bg-surface px-4 py-3.5 text-ink placeholder:text-muted/70 focus:border-gold/60 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={t.clear}
            className="absolute end-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-surface-2 text-sm text-ink"
          >
            ✕
          </button>
        )}
      </div>

      <p className="mt-4 mb-5 text-sm text-muted" aria-live="polite">
        {query
          ? <span><span className="font-mono text-gold">{results.length}</span> {t.results} «{query}»</span>
          : <span><span className="font-mono text-gold">{results.length}</span> {t.available}</span>}
      </p>

      {results.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-8 text-center text-muted">{t.empty}</p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.map(v => (
            <li key={v.id}>
              <MagicCard
                className="h-full rounded-xl"
                gradientFrom="#c9a96e"
                gradientTo="#7d1f2c"
                gradientColor="#1f1a1d"
                gradientSize={180}
              >
                <div className="flex h-full min-h-[7.5rem] flex-col justify-between p-4">
                  <p className="font-medium text-ink">{v.title}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="rounded-full border border-gold/30 px-2.5 py-0.5 text-xs text-gold-light">{v.subject}</span>
                    <span className="text-xs text-muted">{v.dur}</span>
                  </div>
                </div>
              </MagicCard>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
