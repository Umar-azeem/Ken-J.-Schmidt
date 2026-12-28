import type { Metadata } from 'next'
import Link from 'next/link'
import { Banknote, FileCheck, Home, Map as MapIcon, Percent, PiggyBank } from 'lucide-react'
import ConstructionLoanCalculator from '@/components/ConstructionLoanCalculator'

export const metadata: Metadata = {
  title: { absolute: 'One-Time-Close Construction Loans in Illinois | Ken Schmidt' },
  description:
    'Learn how a one-time-close construction-to-permanent mortgage works in Illinois, and discuss your custom home plans with Ken Schmidt, NMLS #697466.',
  alternates: { canonical: 'https://kenschmidtmortgage.com/construction-loans' },
}

const CONTACT_HREF = '/contact'
const APPLY_HREF = 'https://www.huntington.com/mortgage/schmidt-ken'

const button =
  'inline-block rounded-md bg-[#3B88C7] px-7 py-4 font-semibold text-[#000C1C] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B88C7] motion-reduce:transition-none'
const buttonOutline =
  'inline-block rounded-md border-2 border-white px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#000C1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none'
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

const benefits = [
  { icon: FileCheck, title: 'One Closing', text: 'Construction and permanent financing are handled in a single closing.' },
  { icon: PiggyBank, title: 'Potential Cost Savings', text: 'Avoiding a second closing may reduce some closing costs.' },
  { icon: Percent, title: 'Interest-Only Payments', text: 'Some programs may allow interest-only payments during construction.' },
  { icon: MapIcon, title: 'Land Financing', text: 'Some programs may let you include the lot in your financing.' },
  { icon: Banknote, title: 'Down Payment Flexibility', text: 'Down payment requirements vary by program and borrower qualifications.' },
  { icon: Home, title: 'Permanent Financing', text: 'The loan is structured to move into a permanent mortgage after construction, subject to its terms.' },
]

const steps = [
  ['Initial Consultation and Prequalification', 'Talk through your plans, budget and finances.'],
  ['Builder and Project Review', 'Your builder, plans and project costs are reviewed.'],
  ['Loan Approval and Closing', 'After underwriting and approval, you sign once at closing.'],
  ['Construction Phase', 'Your home is built, with funds typically released in stages.'],
  ['Completion and Conversion', 'Once completion requirements are met, the loan moves to permanent financing.'],
]

function Hero() {
  return (
    <section className="bg-[#000C1C] bg-gradient-to-br from-[#000C1C] via-[#000C1C] to-[#3B88C7]/40 text-white print:hidden">
      {/* Extra top padding keeps the heading clear of the site menu. */}
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-36 md:pb-24 md:pt-40 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            One-Time-Close Construction Loans
          </h1>
          <p className="mt-5 text-xl text-[#3B88C7] md:text-2xl">Build Your Dream Home with One Closing</p>
          <p className="mt-5 max-w-prose leading-relaxed text-white/80">
            Construction-to-permanent financing brings the loan for building your home and the mortgage
            that follows into a single loan with one closing.
          </p>
          <div className="mt-8 flex flex-col gap-4 text-center sm:flex-row">
            <a href={APPLY_HREF} target="_blank" rel="noopener noreferrer" className={button}>Apply Now</a>
            <Link href={CONTACT_HREF} className={buttonOutline}>Let&apos;s Talk</Link>
          </div>
        </div>
        <svg viewBox="0 0 400 300" role="img" aria-label="Line drawing of a custom home under construction with exposed roof framing"
          className="w-full max-w-lg text-[#3B88C7]" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M20 270H380M60 270V140M340 270V140M60 140H340M40 150L200 40L360 150" />
          <path d="M200 40V140M130 88V140M270 88V140M130 140L200 88L270 140" opacity=".6" />
          <path stroke="#FFFFFF" d="M175 270V195H225V270M90 175H140V220H90ZM260 175H310V220H260Z" />
        </svg>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className={`${wrap} grid gap-8 md:grid-cols-2`}>
      <h2 className={h2}>One loan for the build and the years after</h2>
      <p className="text-lg leading-relaxed">
        A one-time-close construction-to-permanent mortgage combines construction financing and permanent
        mortgage financing into one loan and one closing. You close before building, funds support the
        construction phase, and the loan then moves into permanent financing under its terms. Eligibility
        and terms vary, and all financing is subject to underwriting and approval.
      </p>
    </section>
  )
}

function Benefits() {
  return (
    <section className="bg-[#000C1C] text-white">
      <div className={wrap}>
        <h2 className={h2}>Potential benefits</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-lg bg-white p-7 text-[#000C1C] transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#3B88C7]/30 motion-reduce:transition-none">
              <Icon aria-hidden className="h-8 w-8 text-[#3B88C7]" />
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className={wrap}>
      <h2 className={h2}>How does a one-time-close construction loan work?</h2>
      <ol className="mt-12 grid lg:grid-cols-5">
        {steps.map(([title, text], i) => (
          <li key={title} className="relative border-l-2 border-[#3B88C7] pb-10 pl-8 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-5 lg:pt-8">
            <span aria-hidden className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#000C1C] text-sm font-semibold text-white lg:-top-[17px] lg:left-0">{i + 1}</span>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 leading-relaxed">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Parameters() {
  return (
    <section className="bg-[#000C1C] text-white print:hidden">
      <div className="mx-auto max-w-4xl px-6 pb-12 pt-16 md:pt-24">
        <h2 className={h2}>Top 5 One-Time-Close Construction Loan Parameters &amp; FAQs</h2>
        <h3 className="mt-10 text-2xl font-semibold">Top 5 general loan parameters</h3>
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
        <h3 className="text-2xl font-semibold">Top 5 frequently asked questions</h3>
        <div className="mt-6 space-y-3">
          {faqs.map((f) => (
            <details key={f.question} className="group rounded-lg bg-white p-5 text-[#000C1C]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <h4 className="font-semibold">{f.question}</h4>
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
      <Hero />
      <Parameters />
      <Faq />
      <ConstructionLoanCalculator />
      {/* Hidden in print so the PDF contains only the loan report. */}
      <div className="print:hidden">
        <Intro />
        <Benefits />
        <Process />
        {/* <AboutKen /> */}
        <Disclaimer />
      </div>
    </main>
  )
}