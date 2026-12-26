import { SEO } from '@/components/seo/SEO'
import { MarketingLayout } from '../MarketingLayout'
import { FaqSection, landingCss, NewsletterSection, ProgramsSection, QualifySection } from '../WaitlistLanding'

// Figma "Down payment programs / Desktop 1440" (1864:8499).

type Program = { name: string; by: string; who: string; whoNote?: string; much: string; muchNote?: string; how: string; howNote: string }

const PROGRAMS: Program[] = [
  {
    name: 'HomeFirst Down Payment Assistance',
    by: 'NYC Department of Housing Preservation and Development',
    who: 'First-time buyers in the five boroughs',
    whoNote: 'Income limits and a homebuyer class apply',
    much: 'Up to $100,000',
    muchNote: 'Or 20% of the price, whichever is less',
    how: 'A forgivable loan for the down payment or closing costs',
    howNote: 'Live in the home as your main residence for the required time',
  },
  {
    name: 'SONYMA Down Payment Assistance Loan',
    by: 'State of New York Mortgage Agency',
    who: 'Buyers using a SONYMA mortgage',
    whoNote: 'Mostly first-time buyers and veterans',
    much: 'Up to $15,000',
    muchNote: 'Greater of $3,000 or 3% of the price',
    how: '0% interest and no monthly payment',
    howNote: 'Forgiven after 10 years in the home',
  },
  {
    name: 'SONYMA DPAL Plus',
    by: 'State of New York Mortgage Agency',
    who: 'Lower-income buyers using a SONYMA mortgage',
    whoNote: 'Limited funds',
    much: 'Up to $30,000',
    how: 'Enhanced help with the down payment and closing costs',
    howNote: 'Available while funds last',
  },
  {
    name: 'SONYMA Achieving the Dream',
    by: 'State of New York Mortgage Agency',
    who: 'Lower-income first-time buyers',
    much: 'As little as 3% down',
    muchNote: '1% from your own savings',
    how: 'SONYMA’s lowest-rate mortgage',
    howNote: 'Can be paired with a SONYMA down payment loan',
  },
  {
    name: 'Homebuyer Dream Program',
    by: 'Federal Home Loan Bank of New York, through member lenders',
    who: 'Lower-income first-time buyers',
    whoNote: 'Homebuyer counseling required',
    much: 'Grant, amount set each year',
    muchNote: 'Ask a participating lender',
    how: 'A grant toward the down payment or closing costs',
    howNote: 'Funds open each year and go fast',
  },
]

const FAQS = [
  {
    q: 'Does throuly run these programs?',
    a: 'No. These programs are run by New York City, New York State and partner lenders. throuly helps you see what you may qualify for and plan your budget around it before you apply.',
  },
  {
    q: 'Do I have to be a first-time buyer?',
    a: 'For most of them, yes. Some SONYMA loans make exceptions, for example for eligible veterans. Each program sets its own rules, so check with the program before you apply.',
  },
  {
    q: 'Can I use more than one program?',
    a: 'Sometimes. SONYMA down payment help is made to go with a SONYMA mortgage. For any other mix, ask the program or your lender, because each one decides what it can be combined with.',
  },
  {
    q: 'Where do I apply?',
    a: 'With the program or a participating lender, not with throuly. HomeFirst starts with an HPD-approved housing counseling agency. SONYMA loans and the Homebuyer Dream Program go through participating lenders.',
  },
]

export default function ProgramsPage() {
  return (
    <MarketingLayout>
      <SEO
        title="Down payment programs in New York | throuly"
        description="New York City and New York State programs that can cover part of your down payment or closing costs: HomeFirst, SONYMA and more."
        path="/programs"
      />
      <style>{landingCss}</style>
      <div className="lp">
        <ProgramsSection page />
        <section className="pg-all">
          <div className="mkt-container">
            <h2>All programs</h2>
            <p className="pg-note">
              Amounts as of December 2026. Each program sets its own income and price limits. Confirm current terms with the
              program before you apply.
            </p>
            <table className="pg-table">
              <thead>
                <tr>
                  <th scope="col">Program</th>
                  <th scope="col">Who it’s for</th>
                  <th scope="col">How much</th>
                  <th scope="col">How it works</th>
                </tr>
              </thead>
              <tbody>
                {PROGRAMS.map((p) => (
                  <tr key={p.name}>
                    <th scope="row"><b>{p.name}</b><small>{p.by}</small></th>
                    <td className="pg-who">{p.who}{p.whoNote ? <small>{p.whoNote}</small> : null}</td>
                    <td className="pg-much"><b>{p.much}</b>{p.muchNote ? <small>{p.muchNote}</small> : null}</td>
                    <td>{p.how}<small>{p.howNote}</small></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <QualifySection />
        <div className="pg-end">
          <div className="pg-news"><NewsletterSection /></div>
          <FaqSection items={FAQS} />
        </div>
      </div>
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.pg-all { padding: 48px 0 64px; background: #f7f7fc; color: #000929; }
.pg-all h2 { font-size: 32px; line-height: 46px; letter-spacing: -0.8px; font-weight: 600; }
.pg-all .pg-note { max-width: 900px; margin-top: 12px; color: #5f647c; font-size: 16px; line-height: 23px; }
.pg-table { width: 100%; margin-top: 20px; border-collapse: separate; border-spacing: 0; text-align: left; }
.pg-table th, .pg-table td { padding: 0; font-size: 15px; line-height: 22px; font-weight: 400; vertical-align: top; }
.pg-table small { display: block; margin-top: 4px; color: #5f647c; font-size: 13px; line-height: 19px; }
.pg-table tbody b { font-weight: 600; }
.pg-table tbody th b { font-size: 18px; line-height: 26px; }
/* Phones and tablets: one card per program */
@media (max-width: 999px) {
  .pg-table, .pg-table tbody, .pg-table tr, .pg-table th, .pg-table td { display: block; }
  .pg-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .pg-table tbody { display: grid; gap: 16px; }
  .pg-table tbody tr { display: grid; gap: 12px; padding: 20px; border-radius: 20px; background: #fff; }
  .pg-table .pg-much b { font-size: 20px; line-height: 28px; }
}
@media (min-width: 1000px) {
  .pg-all { padding: 24px 0 96px; }
  .pg-table { table-layout: fixed; padding: 12px 32px; border-radius: 24px; background: #fff; }
  .pg-table th:nth-child(1), .pg-table td:nth-child(1), .pg-table th:nth-child(2) { width: 26.6%; }
  .pg-table th:nth-child(3) { width: 20.9%; }
  .pg-table thead th { padding: 16px 24px 16px 0; color: #5f647c; font-size: 13px; line-height: 19px; font-weight: 500; }
  .pg-table tbody th, .pg-table tbody td { padding: 24px 24px 24px 0; border-top: 1px solid rgba(0, 9, 41, 0.08); }
}
/* The email sign-up comes before the questions on desktop, and after them on phones and tablets */
.lp .pg-news .lp-news-section { padding-top: 64px; padding-bottom: 64px; }
@media (max-width: 999px) {
  .pg-end { display: flex; flex-direction: column; }
  .pg-news { order: 1; }
}
`
