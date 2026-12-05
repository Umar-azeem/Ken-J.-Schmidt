"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ConstructionLoanCalculator from "@/components/ConstructionLoanCalculator";

const svg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8" };

const Icons = {
  Wallet: (p: any) => (
    <svg {...svg} {...p}>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <path d="M3 10h18M16 15h2" strokeLinecap="round" />
    </svg>
  ),
  Gauge: (p: any) => (
    <svg {...svg} {...p}>
      <path d="M4 18a8 8 0 1 1 16 0" strokeLinecap="round" />
      <path d="m12 18 4-6" strokeLinecap="round" />
    </svg>
  ),
  Scale: (p: any) => (
    <svg {...svg} {...p}>
      <path d="M12 3v18M7 21h10M5 7h14" strokeLinecap="round" />
      <path d="m5 7-3 7a3 3 0 0 0 6 0L5 7Zm14 0-3 7a3 3 0 0 0 6 0l-3-7Z" strokeLinejoin="round" />
    </svg>
  ),
  Clock: (p: any) => (
    <svg {...svg} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" />
    </svg>
  ),
  Layers: (p: any) => (
    <svg {...svg} {...p}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" strokeLinejoin="round" />
      <path d="m3 13 9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Info: (p: any) => (
    <svg {...svg} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" strokeLinecap="round" />
    </svg>
  ),
  Chevron: (p: any) => (
    <svg {...svg} strokeWidth="2" {...p}>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Arrow: (p: any) => (
    <svg {...svg} strokeWidth="2" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

const PARAMETERS = [
  {
    icon: Icons.Wallet,
    title: "Down Payment",
    value: "10%–20%",
    text: "Typically 10%–20%, depending on loan program, borrower qualifications, and land equity.",
  },
  {
    icon: Icons.Gauge,
    title: "Credit Score",
    value: "720–740",
    text: "Often 720 to 740 dependent on lender guidelines.",
  },
  {
    icon: Icons.Scale,
    title: "Debt-to-Income (DTI)",
    value: "Around 43%",
    text: "Commonly evaluated around 43% subject to program guidelines and underwriting.",
  },
  {
    icon: Icons.Clock,
    title: "Construction Period",
    value: "6–24 months",
    text: "Typically 6–24 months, depending on lender and loan program.",
  },
  {
    icon: Icons.Layers,
    title: "Loan Structure & Interest Rate",
    value: "One closing",
    text: "One closing combines construction and permanent financing. Construction payments are often interest-only on disbursed funds, with conversion to permanent mortgage payments upon completion.",
  },
];

const FAQS = [
  {
    q: "How much down payment is required for a one-time-close construction loan?",
    a: "Down payment requirements vary by loan program and borrower qualifications. Commonly 10 to 20%. Existing land equity may also count toward the borrower's required contribution.",
  },
  {
    q: "What credit score do I need to qualify?",
    a: "Credit score requirements depend on the lender and loan program.",
  },
  {
    q: "What debt-to-income ratio is required?",
    a: "Many lenders evaluate debt-to-income ratios up to 43%. The allowable ratio depends on the loan program, credit profile, assets, and underwriting approval.",
  },
  {
    q: "How long do I have to complete construction?",
    a: "Most construction loans allow approximately 12 months to 24 months to complete the home. Extensions may be available depending on the lender and loan agreement.",
  },
  {
    q: "What happens when construction is complete?",
    a: "The construction portion of the one-time-close loan converts into permanent mortgage financing once construction is completed and the lender's applicable conversion requirements are satisfied. Borrowers generally do not need to apply for an entirely new mortgage or go through a second closing.",
  },
];

export default function ConstructionPage() {
  const paramsReveal = useReveal();
  const faqReveal = useReveal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="relative w-full overflow-hidden bg-gradient-to-b from-[#f8fafc] via-[#eef4fa] to-white">
      {/* ─────────── 1. INTRODUCTION ─────────── */}
      <section className="relative min-h-[80vh] p-24 m-2 rounded-2xl bg-gradient-to-b from-[#000C1C] via-[#000C1C] to-[#03152e] flex items-center px-4 sm:px-6 lg:px-8 print:hidden">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl animate-float-slow"
            style={{ backgroundColor: "rgba(35,97,147,0.14)" }}
          />
          <div
            className="absolute top-1/3 -right-24 h-96 w-96 rounded-full blur-3xl animate-float-slow"
            style={{ backgroundColor: "rgba(35,97,147,0.10)", animationDelay: "2s" }}
          />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-wide sm:px-4 sm:py-1.5 sm:text-sm"
              style={{ backgroundColor: "rgba(35,97,147,0.18)", color: "#5c9bcf" }}
            >
              ONE-TIME-CLOSE CONSTRUCTION LOANS
            </span>
            <h1
              className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl"
              style={{ color: "#236193" }}
            >
              Build Your Home.
              <br />
              <span className="text-white">Close Just Once.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white sm:text-lg">
              A one-time-close construction loan combines your construction financing and your
              permanent mortgage into a single loan with one closing. Review the key loan
              parameters, get answers to common questions, and estimate your numbers with the
              construction loan calculator below.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#construction-calculator"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: "#236193", boxShadow: "0 15px 35px -10px rgba(35,97,147,0.55)" }}
              >
                Estimate your loan <Icons.Arrow className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-white/10"
              >
                Contact us
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
            <Image
              src="/img/ho.jpg"
              alt="New home under construction financed with a one-time-close construction loan"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ─────────── 2. TOP 5 LOAN PARAMETERS ─────────── */}
      <section id="loan-parameters" className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24 print:hidden">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center animate-fade-up">
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-semibold sm:px-4 sm:py-1.5 sm:text-sm"
              style={{ backgroundColor: "rgba(35,97,147,0.10)", color: "#236193" }}
            >
              CONSTRUCTION LOAN EDUCATION
            </span>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
              style={{ color: "#133653" }}
            >
              Top 5 One-Time-Close Construction Loan Parameters
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base" style={{ color: "rgba(35,97,147,0.75)" }}>
              These five parameters address the biggest borrower concerns when financing a new home.
            </p>
          </div>

          <div ref={paramsReveal} className="reveal grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARAMETERS.map(({ icon: Icon, title, value, text }, i) => (
              <article
                key={title}
                className={`group relative rounded-2xl border bg-white/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  i === PARAMETERS.length - 1 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
                style={{ borderColor: "rgba(35,97,147,0.12)" }}
              >
                <span
                  className="absolute right-5 top-5 text-4xl font-extrabold leading-none"
                  style={{ color: "rgba(35,97,147,0.12)" }}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div
                  className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "rgba(35,97,147,0.10)", color: "#236193" }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold" style={{ color: "#133653" }}>
                  {i + 1}. {title}
                </h3>
                <span
                  className="mt-2 inline-block rounded-lg px-2.5 py-1 text-sm font-bold"
                  style={{ backgroundColor: "#e8f0f7", color: "#000C1C" }}
                >
                  {value}
                </span>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "rgba(19,54,83,0.8)" }}>
                  {text}
                </p>
              </article>
            ))}
          </div>

          <div
            className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border px-5 py-4"
            style={{ borderColor: "rgba(35,97,147,0.2)", backgroundColor: "rgba(35,97,147,0.06)" }}
          >
            <Icons.Info className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "#236193" }} />
            <p className="text-sm leading-relaxed" style={{ color: "#133653" }}>
              <strong>Please note:</strong> These are general market examples, not universal minimums or
              guaranteed terms. Actual requirements depend on the lender, loan program, and underwriting approval.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────── 3. TOP 5 FAQS ─────────── */}
      <section id="construction-faqs" className="relative px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24 print:hidden">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-semibold sm:px-4 sm:py-1.5 sm:text-sm"
              style={{ backgroundColor: "rgba(35,97,147,0.10)", color: "#236193" }}
            >
              FAQS
            </span>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
              style={{ color: "#133653" }}
            >
              Top 5 Frequently Asked Questions
            </h2>
          </div>

          <div ref={faqReveal} className="reveal space-y-3">
            {FAQS.map(({ q, a }, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={q}
                  className="overflow-hidden rounded-2xl border bg-white/90 shadow-sm transition-colors"
                  style={{ borderColor: isOpen ? "rgba(35,97,147,0.35)" : "rgba(35,97,147,0.12)" }}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                        style={{ backgroundColor: "#236193" }}
                      >
                        {i + 1}
                      </span>
                      <span className="flex-1 text-base font-semibold sm:text-lg" style={{ color: "#133653" }}>
                        {q}
                      </span>
                      <Icons.Chevron
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                        style={{ color: "#236193" }}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className={`grid transition-[grid-template-rows] duration-300 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="px-5 pb-5 pl-[4.25rem] text-sm leading-relaxed sm:px-6 sm:pl-[4.5rem] sm:text-base"
                        style={{ color: "rgba(19,54,83,0.85)" }}
                      >
                        {a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────── 4 & 5. CALCULATOR + RESULTS/REPORT ─────────── */}
      <div id="construction-calculator" className="scroll-mt-24">
        <ConstructionLoanCalculator />
      </div>
    </main>
  );
}