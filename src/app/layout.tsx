// src/app/layout.tsx
import type { Metadata } from 'next'
import { Cairo, Tajawal } from 'next/font/google'
import './globals.css'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  weight: ['400', '500', '600', '700'],
})

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  variable: '--font-tajawal',
  weight: ['400', '500', '700'],
})

export const metadata: Metadata = {
  title: 'دراسةفليكس | StudyFlix بالعربية',
  description: 'منصة التعلم التفاعلية بالعربية — آلاف الفيديوهات التعليمية',
  keywords: ['تعلم', 'فيديو تعليمي', 'دراسة', 'مناهج', 'studyflix arabic'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${tajawal.variable}`}>
        {children}
      </body>
    </html>
  )
}
