// src/app/layout.tsx
import type { Metadata, Viewport } from 'next'
// Self-hosted fonts (no request to Google at build or run time)
import '@fontsource/cairo/400.css'
import '@fontsource/cairo/500.css'
import '@fontsource/cairo/600.css'
import '@fontsource/cairo/700.css'
import '@fontsource/tajawal/500.css'
import '@fontsource/tajawal/700.css'
import '@fontsource/tajawal/800.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import './globals.css'
import { getDict } from '@/lib/i18n'

const t = getDict('ar').meta

export const metadata: Metadata = {
  title: t.title,
  description: t.description,
  keywords: t.keywords,
}

export const viewport: Viewport = {
  themeColor: '#0b0a0c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className="bg-background text-ink antialiased">{children}</body>
    </html>
  )
}
