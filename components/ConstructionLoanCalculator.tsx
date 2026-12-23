import type { Metadata } from 'next'
import Link from 'next/link'
import ConstructionLoanCalculator from '@/components/ConstructionLoanCalculator'

export const metadata: Metadata = {
  title: { absolute: 'One-Time-Close Construction Loans in Illinois | Ken Schmidt' },
  description:
    'Learn how a one-time-close construction-to-permanent mortgage works in Illinois, and discuss your custom home plans with Ken Schmidt, NMLS #697466.',
  alternates: { canonical: 'https://kenschmidtmortgage.com/construction-loans' },
}

const CONTACT_HREF = '/contact'

const button =
  'inline-block rounded-md bg-[#3B88C7] px-7 py-4 font-semibold text-[#000C1C] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B88C7] motion-reduce:transition-none'
const wrap = 'mx-auto max-w-6xl px-6 py-16 md:py-24'
const h2 = 'text-3xl font-semibold tracking-tight md:text-4xl'

const parameters = [
  ['Down Payment', 'Typically 10%–20%, depending on loan program, borrower qualifications, and land equity.'],
  ['Credit Score', 'Often 720 to 740 dependent on lender guidelines.'],
  ['Debt-to-Income (DTI)', 'Commonly evaluated around 43% subject to program guidelines and underwriting.'],
  ['Construction Period', 'Typically 6–24 months, depending on lender and loan program.'],
  [
    'Loan Structure & Interest Rate',
    'One closing combines construction and permanent financing. Construction payments are often interest-only on disbursed funds, with conversion to permanent mortgage payments upon completion.',
  ],
]

const faqs = [
  {
    question: 'How much down payment is required for a one-time-close construction loan?',
    answer:
      "Down payment requirements vary by loan program and borrower qualifications. Commonly 10 to 20%. Existing land equity may also count toward the borrower's required contribution.",
  },
  {
    question: 'What credit score do I need to qualify?',
    answer: 'Credit score requirements depend on the lender and loan program.',
  },
  {
    question: 'What debt-to-income ratio is required?',
    answer:
      'Many lenders evaluate debt-to-income ratios up to 43%. The allowable ratio depends on the loan program, credit profile, assets, and underwriting approval.',
  },
  {
    question: 'How long do I have to complete construction?',
    answer:
      'Most construction loans allow approximately 12 months to 24 months to complete the home. Extensions may be available depending on the lender and loan agreement.',
  },
  {
    question: 'What happens when construction is complete?',
    answer:
      "The construction portion of the one-time-close loan converts into permanent mortgage financing once construction is completed and the lender's applicable conversion requirements are satisfied. Borrowers generally do not need to apply for an entirely new mortgage or go through a second closing.",
  },
]

function Parameters() {
  return (
    <section className="bg-[#000C1C] text-white print:hidden">
      {/* Extra top padding keeps the heading clear of the site menu. */}
      <div className="mx-auto max-w-4xl px-6 pb-12 pt-36 md:pt-40">
        <h1 className={h2}>Top 5 One-Time-Close Construction Loan Parameters &amp; FAQs</h1>
        <h2 className="mt-10 text-2xl font-semibold">Top 5 general loan parameters</h2>
        <div className="mt-6 overflow-hidden rounded-lg bg-white text-[#000C1C]">
          <table className="w-full text-left">
            <thead className="bg-[#236193] text-white">
              <tr>
                <th scope="col" className="w-2/5 p-4 font-semibold md:w-1/3 md:px-6">Parameter</th>
                <th scope="col" className="p-4 font-semibold md:px-6">Common industry guidelines</th>
              </tr>
            </thead>
            <tbody>
              {parameters.map(([name, guideline], i) => (
                <tr key={name} className="border-t border-slate-200 align-top">
                  <th scope="row" className="p-4 font-semibold md:px-6">{i + 1}. {name}</th>
                  <td className="p-4 leading-relaxed md:px-6">{guideline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm italic text-white/80">
          These are general market examples, not universal minimums or guaranteed terms.
        </p>
      </div>
    </section>
  )
}

function Faq() {
  const jsonLd = faqs.every((f) => f.answer) && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }

  return (
    <section className="bg-[#000C1C] text-white print:hidden">
      <div className="mx-auto max-w-4xl px-6 pb-8">
        <h2 className="text-2xl font-semibold">Top 5 frequently asked questions</h2>
        <div className="mt-6 space-y-3">
          {faqs.map((f) => (
            <details key={f.question} className="group rounded-lg bg-white p-5 text-[#000C1C]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <h3 className="font-semibold">{f.question}</h3>
                <span aria-hidden className="text-2xl text-[#3B88C7] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed">{f.answer}</p>
            </details>
          ))}
        </div>
        {jsonLd && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        )}
      </div>
    </section>
  )
}

function AboutKen() {
  return (
    <section className="bg-[#000C1C] text-white">
      <div className={`${wrap} max-w-3xl text-center`}>
        <h2 className={h2}>Ken Schmidt</h2>
        <p className="mt-3 text-[#3B88C7]">Mortgage Banker | NMLS #697466</p>
        <p className="mt-6 text-lg leading-relaxed text-white/80">
          With extensive mortgage lending experience and a focus on construction financing, Ken helps
          borrowers understand the steps involved in financing a custom-built home.
        </p>
        <Link href={CONTACT_HREF} className={`${button} mt-8`}>Contact Ken</Link>
      </div>
    </section>
  )
}

function Disclaimer() {
  return (
    <aside aria-label="Disclosure" className="mx-auto max-w-4xl px-6 py-10">
      <p className="border-l-4 border-[#3B88C7] pl-5 leading-relaxed">
        Illustrative website content. Loan availability, eligibility, rates and terms vary. All financing
        is subject to underwriting and approval. Required lender and licensing disclosures should be added
        following compliance review.
      </p>
    </aside>
  )
}

export default function ConstructionLoansPage() {
  return (
    <main className="bg-white text-[#000C1C]">
      <Parameters />
      <Faq />
      <ConstructionLoanCalculator />
      {/* Hidden in print so the PDF contains only the loan report. */}
      <div className="print:hidden">
        {/* <AboutKen /> */}
        <Disclaimer />
      </div>
    </main>
  )
}