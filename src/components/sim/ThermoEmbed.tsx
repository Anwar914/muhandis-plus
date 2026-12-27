'use client'

import { useState } from 'react'
import type { Dict } from '@/lib/i18n'

type LabText = Dict['home']['lab']

// Click-to-load frame: the 2 MB course is fetched only when the learner asks for it.
export default function ThermoEmbed({ t }: { t: LabText }) {
  const [on, setOn] = useState(false)
  return (
    <div className="overflow-hidden rounded-2xl border border-gold/30 bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-burgundy-light" aria-hidden="true" />
          <span className="font-display font-bold text-ink">{t.frame_title}</span>
        </div>
        <a href="/thermo/index.html" target="_blank" rel="noreferrer" className="text-sm text-gold hover:text-gold-light">
          {t.fullscreen}
        </a>
      </div>
      <div className="relative h-[78vh] min-h-[520px]">
        {on ? (
          <iframe src="/thermo/index.html" title={t.iframe_title} className="absolute inset-0 h-full w-full border-0" allow="fullscreen" />
        ) : (
          <button
            type="button"
            onClick={() => setOn(true)}
            className="group absolute inset-0 grid place-items-center bg-[radial-gradient(60%_60%_at_50%_45%,rgba(125,31,44,.35),transparent)]"
          >
            <svg viewBox="0 0 480 260" className="absolute inset-0 m-auto h-[70%] w-[min(90%,720px)] opacity-35" aria-hidden="true">
              <path d="M40 240 C 90 90, 190 20, 240 18 C 290 20, 390 90, 440 240" fill="none" stroke="#c9a96e" strokeOpacity=".5" strokeWidth="1.5" />
              <path d="M150 90 H340 L370 170 H190 Z" fill="none" stroke="#efe9df" strokeOpacity=".5" strokeWidth="2" />
            </svg>
            <span className="relative flex flex-col items-center gap-2 rounded-2xl bg-background/70 px-6 py-5 backdrop-blur-sm">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-burgundy text-ink shadow-[0_0_40px_rgba(168,57,74,.6)] transition-transform group-hover:scale-105">
                <svg viewBox="0 0 20 20" className="h-6 w-6" aria-hidden="true">
                  <path d="M6 4l10 6-10 6z" fill="currentColor" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold text-ink">{t.load}</span>
              <span className="text-xs text-muted">{t.load_note}</span>
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
