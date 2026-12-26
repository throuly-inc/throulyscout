import { SiteLink as Link } from './SiteLink'

type TabItem = { id: string; label: string; to: string }

/* stacked: on phones the label sits above the tabs, for bars too long to share one row */
function TabBar({ label, active, items, stacked }: { label: string; active: string; items: TabItem[]; stacked?: boolean }) {
  return (
    <nav className={stacked ? 'mkt-tabs is-stacked' : 'mkt-tabs'} aria-label={label}>
      <div className="mkt-container mkt-tabs-bar">
        <span className="mkt-tabs-label">{label}</span>
        <div className="mkt-tabs-list">
          {items.map((item) => (
            <Link key={item.id} to={item.to} aria-current={item.id === active ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export function ProductTabs({ active }: { active: 'scout' | 'list' | 'compass' | 'professionals' }) {
  return (
    <TabBar
      label="Product"
      active={active}
      items={[
        { id: 'scout', label: 'Scout', to: '/scout' },
        { id: 'list', label: 'List', to: '/list' },
      ]}
    />
  )
}

/* Pass active="market" on /analyzer as well as /analyzer/market. */
export function AnalyzerTabs({ active }: { active: 'market' | 'rent' | 'readiness' }) {
  return (
    <TabBar
      label="Analyzer"
      stacked
      active={active}
      items={[
        { id: 'readiness', label: 'Home readiness', to: '/analyzer/readiness' },
        { id: 'market', label: 'Market analysis', to: '/analyzer' },
        { id: 'rent', label: 'Rent vs buy', to: '/analyzer/rent-vs-buy' },
      ]}
    />
  )
}

export function ResourceTabs({ active }: { active: 'blog' | 'glossary' | 'faq' }) {
  return (
    <TabBar
      label="Resources"
      active={active}
      items={[
        { id: 'blog', label: 'Blog', to: '/resources' },
        { id: 'glossary', label: 'Glossary', to: '/resources/glossary' },
        { id: 'faq', label: 'FAQ', to: '/resources/faq' },
      ]}
    />
  )
}
