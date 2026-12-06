import { useLayoutEffect, useRef, type ReactNode } from 'react'
import './marketing.css'
import { MarketingFooter } from './MarketingFooter'
import { MarketingHeader } from './MarketingHeader'
import { WaitlistModal } from './WaitlistModal'

/* Desktop screens show the Figma 1440 design scaled to the window, like Figma's
   prototype viewer, so every gap and position matches the design at any width.
   Tablets and phones (under 1200px) keep their own layouts. */
const DESIGN_WIDTH = 1440
const SCALE_FROM = 1200

function useDesignScale() {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const apply = () => {
      const w = document.documentElement.clientWidth
      if (w >= SCALE_FROM) {
        el.style.setProperty('--mkt-zoom', String(w / DESIGN_WIDTH))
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
