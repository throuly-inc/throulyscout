import type { ReactNode } from 'react'
import './marketing.css'
import { MarketingFooter } from './MarketingFooter'
import { MarketingHeader } from './MarketingHeader'
import { WaitlistModal } from './WaitlistModal'

export function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mkt-root">
      <MarketingHeader />
      <main>{children}</main>
      <MarketingFooter />
      <WaitlistModal />
    </div>
  )
}
