import { useLayoutEffect, useRef, type ReactNode } from 'react'
import './marketing.css'
import { MarketingFooter } from './MarketingFooter'
import { MarketingHeader } from './MarketingHeader'
import { WaitlistModal } from './WaitlistModal'

/* From 1200px up the 1440 Figma frame is scaled to fill the screen, like the Figma
   prototype, so every gap and position matches at any width with no empty sides.
   Growth stops at 1.6x (2304px); wider screens centre it. Tablets and phones
   (under 1200px) keep their own layouts. */
const DESIGN_WIDTH = 1440
const SCALE_FROM = 1200
const MAX_ZOOM = 1.6

function useDesignScale() {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const apply = () => {
      const w = document.documentElement.clientWidth
      if (w >= SCALE_FROM) {
        el.style.setProperty('--mkt-zoom', String(Math.min(w / DESIGN_WIDTH, MAX_ZOOM)))
        el.classList.add('is-scaled')
      } else {
        el.style.removeProperty('--mkt-zoom')
        el.classList.remove('is-scaled')
      }
    }
    apply()
    window.addEventListener('resize', apply)
    return () => window.removeEventListener('resize', apply)
  }, [])
  return ref
}

export function MarketingLayout({ children }: { children: ReactNode }) {
  const ref = useDesignScale()
  return (
    <div className="mkt-root" ref={ref}>
      <MarketingHeader />
      <main>{children}</main>
      <MarketingFooter />
      <WaitlistModal />
    </div>
  )
}
