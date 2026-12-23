import { Component, type ErrorInfo, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { track } from '../../lib/analytics'
import { MarketingLayout } from '../MarketingLayout'
import { SiteLink } from '../SiteLink'

// Figma "System / 404 page not found" (1860:52944) and "System / 500 something went wrong" (1860:53956).

function BrokenHouse() {
  return (
    <svg className="sys-house" viewBox="0 0 150 150" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 72 70 16l30 28" />
      <path d="m110 54 30 28" />
      <path d="M24 72v68h106V84" />
      <path d="M54 140v-32h26v32" strokeWidth="9" />
      <path d="m76 58-10 14 12 10-10 14" strokeWidth="6" />
    </svg>
  )
}

function SystemPage({ first, last, title, body, actions, reference }: { first: string; last: string; title: string; body: string; actions: ReactNode; reference?: string }) {
  return (
    <MarketingLayout>
      <SEO title={`${title} | throuly`} description={body} path={window.location.pathname} noindex />
      <div className="sys">
        <p className="sys-code" aria-hidden="true">{first}<BrokenHouse />{last}</p>
        <h1>{title}</h1>
        <p className="sys-body">{body}</p>
        <div className="sys-actions">{actions}</div>
        <div className="sys-links">
          <SiteLink to="/help">Help center</SiteLink>
          <a href="mailto:info@throuly.com">Contact support</a>
        </div>
        {reference ? <p className="sys-ref">Reference {reference} · share this with support if it keeps happening</p> : null}
      </div>
      <style>{css}</style>
    </MarketingLayout>
  )
}

export function NotFoundPage() {
  const navigate = useNavigate()
  const goBack = () => (window.history.length > 1 ? navigate(-1) : navigate('/'))
  return (
    <SystemPage
      first="4"
      last="4"
      title="We can’t find that page"
      body="The link may be broken, or the page may have moved. Check the address, or head back to somewhere familiar."
      actions={
        <>
          <button type="button" className="mkt-btn mkt-btn-secondary" onClick={goBack}>Go back</button>
          <SiteLink to="/" className="mkt-btn mkt-btn-primary">Go to the home page</SiteLink>
        </>
      }
    />
  )
}

/* Shows the 500 page when a page crashes. The reference is logged with the error so support can find it. */
export class PageErrorBoundary extends Component<{ children: ReactNode }, { reference: string | null }> {
  state = { reference: null as string | null }

  static getDerivedStateFromError() {
    return { reference: `TH-${Date.now().toString(36).slice(-6).toUpperCase()}` }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`Page error ${this.state.reference}`, error, info.componentStack)
    track('page_error', { reference: this.state.reference, path: window.location.pathname, message: error.message })
  }

  render() {
    if (!this.state.reference) return this.props.children
    return (
      <SystemPage
        first="5"
        last="0"
        title="Something went wrong on our end"
        body="This isn’t your fault, and nothing you saved was lost. Try again in a moment."
        reference={this.state.reference}
        actions={
          <>
            <a href="/" className="mkt-btn mkt-btn-secondary">Go to the home page</a>
            <button type="button" className="mkt-btn mkt-btn-primary" onClick={() => window.location.reload()}>Try again</button>
          </>
        }
      />
    )
  }
}

const css = `
.sys { box-sizing: border-box; max-width: 680px; margin: 0 auto; padding: 64px 20px; color: #000929; text-align: center; }
:where(.sys) p, :where(.sys) h1 { margin: 0; }
.sys-code { display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 112px; line-height: 112px; letter-spacing: -4px; font-weight: 600; }
.sys-house { width: 100px; height: 100px; flex: none; }
.sys h1 { margin-top: 16px; font-size: 28px; line-height: 36px; letter-spacing: -0.8px; font-weight: 600; }
.sys-body { max-width: 520px; margin: 12px auto 0 !important; color: #5e637d; font-size: 17px; line-height: 26px; }
.sys-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 28px; }
.mkt-root .sys-actions .mkt-btn { height: 46px; padding: 0 20px; border-radius: 12px; font-size: 15px; }
.sys-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e0e2ea; }
.sys-links a { font-size: 14px; line-height: 18px; font-weight: 500; text-decoration: underline; text-underline-offset: 3px; }
.sys-ref { margin-top: 14px !important; color: #5e637d; font-size: 13px; line-height: 17px; }
@media (min-width: 760px) {
  .sys { padding: 96px 20px 112px; }
  .sys-code { font-size: 168px; line-height: 160px; }
  .sys-house { width: 150px; height: 150px; }
  .sys h1 { font-size: 36px; line-height: 47px; letter-spacing: -1px; }
}
`
