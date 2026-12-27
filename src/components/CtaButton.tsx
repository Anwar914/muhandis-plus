'use client'

import { ShimmerButton } from './magicui/shimmer-button'

// Primary call to action: a Magic UI Shimmer Button that scrolls to a section.
export default function CtaButton({ target, children }: { target: string; children: React.ReactNode }) {
  return (
    <ShimmerButton
      type="button"
      background="#7d1f2c"
      shimmerColor="#e2c898"
      shimmerDuration="3.5s"
      className="px-7 py-3 font-semibold"
      onClick={() => {
        const el = document.querySelector(target)
        if (el) {
          el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
          history.replaceState(null, '', target)
        }
      }}
    >
      {children}
    </ShimmerButton>
  )
}
