import { useEffect, useRef, type ReactNode } from 'react'
import './marketing.css'
import { MarketingFooter } from './MarketingFooter'
import { MarketingHeader } from './MarketingHeader'
import { WaitlistModal } from './WaitlistModal'

export function MarketingLayout({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  // Sections fill the screen below the header; the header is 72px on desktop
  // and shorter on phones, so measure it rather than guess.
  useEffect(() => {
    const el = root.current
    const header = el?.querySelector<HTMLElement>('.mkt-header')
    if (!el || !header) return
    const set = () => el.style.setProperty('--mkt-header-h', `${header.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(header)
    return () => ro.disconnect()
  }, [])
  return (
    <div className="mkt-root" ref={root}>
      <MarketingHeader />
      <main>{children}</main>
      <MarketingFooter />
      <WaitlistModal />
    </div>
  )
}
