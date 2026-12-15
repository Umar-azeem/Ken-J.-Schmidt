'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';

type Key = 'owed' | 'cost' | 'val' | 'mo' | 'rate' | 'term';

// Construction length (mo, in months) and loan term (term, in years) are two
// separate inputs:
//   mo   = how long construction takes (interest-only period)
//   term = how long principal + interest is repaid AFTER construction
// mo is null when the client has not supplied a construction length.
type Values = {
  owed: number;
  cost: number;
  val: number;
  mo: number | null;
  rate: number;
  term: number;
};

// Client-supplied defaults (email). Separate objects per mode so the two
// tabs never share or mix values.
const DEFAULTS_BUY: Values = {
  owed: 400000,   // Cost of land
  cost: 1500000,  // Cost of construction project
  val: 1900000,   // Value of home when complete
  mo: 18,         // Length of project: 18 months
  rate: 6.5,      // 6.50%
  term: 29,       // Loan term: 29 years
};
const DEFAULTS_REFI: Values = {
  owed: 300000,   // Amount owed
  cost: 1500000,  // Cost of construction project
  val: 1800000,   // Value of home when complete
  // NEEDS CLIENT CONFIRMATION: the client did not give a construction length
  // for refinance. Left blank rather than invented. It does not affect any
  // payment figure; it only appears as text in the report and email.
  mo: null,
  rate: 6.5,      // 6.50%
  term: 29,       // Loan term: 29 years
};
const MAX_LTV = 0.8;
const MONEY_MAX = 5_000_000;
const MONEY_TICKS = ['$0', '$1.25m', '$2.5m', '$3.75m', '$5m'];

type FieldDef = {
  k: Key; label: string; min: number; max: number; step: number;
  prefix?: string; suffix?: string; ticks: string[]; help: string;
};

const FIELDS: Record<Key, FieldDef> = {
  owed: { k: 'owed', label: 'Amount you owe on home', min: 0, max: MONEY_MAX, step: 5000, prefix: '$', ticks: MONEY_TICKS,
    help: 'Enter the amount you currently owe on your home. In a refinance this becomes your down payment.' },
  cost: { k: 'cost', label: 'Cost of construction project', min: 0, max: MONEY_MAX, step: 5000, prefix: '$', ticks: MONEY_TICKS,
    help: 'Please enter the cost of the construction project you are planning.' },
  val: { k: 'val', label: 'Value of home when complete', min: 0, max: MONEY_MAX, step: 5000, prefix: '$', ticks: MONEY_TICKS,
    help: 'Enter the estimated appraised value of your home once construction is finished. Lenders base the maximum loan on this number.' },
  // Construction length only. Back to a construction-sized range (it was
  // widened to 360 only to hold a 348-month value that was really the loan term).
  mo: { k: 'mo', label: 'Length of project (months)', min: 1, max: 60, step: 1, suffix: 'mo', ticks: ['1', '20', '40', '60'],
    help: 'How many months you expect construction to take. You pay interest only during this time.' },
  rate: { k: 'rate', label: 'Interest rate', min: 0, max: 10, step: 0.125, suffix: '%', ticks: ['0%', '3%', '6%', '10%'],
    help: 'The annual interest rate you expect on the loan. Check current rates with your lender.' },
  term: { k: 'term', label: 'Loan term (years)', min: 1, max: 30, step: 1, suffix: 'yrs', ticks: ['1', '10', '20', '30'],
    help: 'How many years you repay principal and interest after construction is complete. This is separate from the length of the construction project.' },
};

const PROJECT_KEYS: Key[] = ['owed', 'cost', 'val', 'mo'];

const LAND_HELP =
  'Enter the purchase price of the land. It is added to the construction cost to get your total project cost.';

const m0 = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const m2 = (n: number) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n: number) => `${Number(n.toFixed(1))}%`;
// 6.5 -> "6.50%", 6.125 -> "6.125%"
const ratePct = (n: number) =>
  `${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}%`;
const termText = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const ys = `${y} ${y === 1 ? 'year' : 'years'}`;
  return m ? `${ys} and ${m} ${m === 1 ? 'month' : 'months'}` : ys;
};
const projectText = (mo: number | null) =>
  mo == null ? 'Not provided' : `${mo} ${mo === 1 ? 'month' : 'months'}`;

function useToday() {
  // Set after mount so server and browser render the same HTML.
  const [date, setDate] = useState('');
  useEffect(() => {
    setDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);
  return date;
}

/* ---------- Help popup ---------- */
function Help({ title, text }: { title: string; text: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <span ref={ref} className="relative inline-flex print:hidden">
      <button
        type="button"
        aria-label={`Help: ${title}`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`h-[22px] w-[22px] shrink-0 rounded-full border-[1.5px] border-[#236193] text-xs font-bold leading-none transition
          hover:bg-[#236193] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000C1C]
          ${open ? 'bg-[#236193] text-white' : 'bg-transparent text-[#236193]'}`}
      >
        ?
      </button>
      {open && (
        <div role="tooltip" className="absolute left-0 top-8 z-20 w-[min(320px,80vw)] rounded-xl bg-[#000C1C] p-3.5 text-[13px] leading-snug text-slate-200 shadow-xl print:hidden">
          <b className="mb-0.5 block text-sm text-white">{title}</b>
          {text}
        </div>
      )}
    </span>
  );
}

/* ---------- Slider + number input ---------- */
function Field({ f, value, onChange, label, help }: {
  f: FieldDef; value: number | null; onChange: (v: number) => void; label?: string; help?: string;
}) {
  const title = label ?? f.label;
  // While the box is focused, show exactly what the user types. Otherwise show
  // the stored value (rate always with 2 decimals, e.g. 6.50). This is what
  // makes Reset refresh the boxes immediately.
  const [draft, setDraft] = useState<string | null>(null);
  const shown =
    draft ?? (value == null ? '' : f.k === 'rate' ? value.toFixed(Math.max(2, (String(value).split('.')[1] ?? '').length)) : String(value));
  const sliderValue = value == null ? f.min : Math.min(Math.max(value, f.min), f.max);
  const fill = Math.min(100, Math.max(0, ((sliderValue - f.min) / (f.max - f.min)) * 100));
  const clamp = (v: number) => {
    if (isNaN(v) || v < 0) v = 0;
    if (f.k === 'mo' || f.k === 'term' || f.k === 'rate') v = Math.min(f.max, Math.max(f.min, v));
    return v;
  };
  return (
    <div className="mb-6 print:hidden">
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <label htmlFor={`n-${f.k}`}>{title}</label>
          <Help title={title} text={help ?? f.help} />
        </span>
        <span className="flex items-center rounded-lg border border-slate-200 bg-white px-2.5 focus-within:outline focus-within:outline-2 focus-within:outline-[#236193]">
          {f.prefix && <i className="text-sm not-italic text-slate-500">{f.prefix}</i>}
          <input
            id={`n-${f.k}`}
            type="number"
            min={0}
            step={f.step}
            inputMode="decimal"
            value={shown}
            placeholder={value == null ? '—' : undefined}
            onFocus={() => setDraft(shown)}
            onBlur={() => setDraft(null)}
            onChange={(e) => {
              setDraft(e.target.value);
              if (e.target.value === '') return; // let the user clear and retype
              onChange(clamp(parseFloat(e.target.value)));
            }}
            className="w-[120px] bg-transparent px-1 py-2 text-right font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          {f.suffix && <i className="text-sm not-italic text-slate-500">{f.suffix}</i>}
        </span>
      </div>
      <input
        type="range"
        aria-label={title}
        min={f.min}
        max={f.max}
        step={f.step}
        value={sliderValue}
        onChange={(e) => onChange(+e.target.value)}
        style={{ background: `linear-gradient(to right,#236193 ${fill}%,#dde4ec ${fill}%)` }}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-md outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#236193]
          [&::-webkit-slider-thumb]:h-[22px] [&::-webkit-slider-thumb]:w-[22px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#000C1C] [&::-webkit-slider-thumb]:shadow-[0_0_0_2px_#236193]
          [&::-moz-range-thumb]:h-[18px] [&::-moz-range-thumb]:w-[18px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px]
          [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#000C1C] [&::-moz-range-thumb]:shadow-[0_0_0_2px_#236193]"
      />
      <div className="mt-1.5 flex justify-between text-xs text-slate-500">
        {f.ticks.map((t) => <span key={t}>{t}</span>)}
      </div>
    </div>
  );
}

/* ---------- Calculation ---------- */
type Calc = {
  totalCost: number; loan: number; down: number; initial: number; final: number;
  pi: number; termMonths: number; yearsText: string; ltv: number;
};

export function calculateConstructionLoan(v: Values, buy: boolean): Calc {
  const { owed, cost, val, rate, term } = v;

  // Purchase: land + construction. Refinance: construction (existing model).
  const totalCost = buy ? owed + cost : cost;

  // Max loan: 80% of completed value, never more than the total project cost.
  const loan = Math.max(0, Math.min(totalCost, MAX_LTV * val));

  const down = buy ? Math.max(0, totalCost - loan) : Math.max(0, owed + cost - loan);

  const mr = rate / 100 / 12;

  // Interest only on the amount funded at closing (loan beyond construction draws)...
  const initialDraw = Math.max(0, loan - cost);
  const initial = initialDraw * mr;

  // ...rising to interest only on the full loan by the end of construction.
  const final = loan * mr;

  // Principal + interest over the loan term entered (e.g. 29 years = 348
  // payments). Construction length is NOT subtracted: it is a separate input.
  const termMonths = Math.max(1, Math.round(term * 12));
  const pi = mr === 0 ? loan / termMonths : (loan * mr) / (1 - Math.pow(1 + mr, -termMonths));
  const yearsText = termText(termMonths);

  const ltv = val ? (loan / val) * 100 : 0;

  return { totalCost, loan, down, initial, final, pi, termMonths, yearsText, ltv };
}

/* ---------- Report content ---------- */
function ReportBody({ r, v, buy, date }: { r: Calc; v: Values; buy: boolean; date: string }) {
  const summary: [string, string][] = [
    ['Do you own the property?', buy ? 'No, buying land' : 'Yes, this is a refinance'],
    [buy ? 'Cost of land' : 'Amount you owe on home', m2(v.owed)],
    ['Cost of construction project', m2(v.cost)],
    ...(buy ? ([['Total project cost (land + construction)', m2(r.totalCost)]] as [string, string][]) : []),
    ['Value of home when complete', m2(v.val)],
    ['Down payment', m2(r.down)],
    ['Loan amount', m2(r.loan)],
    ['Loan-to-value', pct(r.ltv)],
    ['Interest rate', ratePct(v.rate)],
    ['Construction period (length of project)', projectText(v.mo)],
    ['Loan term (after construction)', r.yearsText],
    ['Initial interest only payment', m2(r.initial)],
    ['Final interest only payment', m2(r.final)],
    ['Principal and interest payment', `${m2(r.pi)} for ${r.yearsText}`],
  ];

  const construction =
    v.mo == null
      ? 'by the end of construction'
      : `by the end of construction, which is estimated to take ${projectText(v.mo)}`;

  return (
    <>
      <h2 className="mb-1.5 text-[22px] font-bold text-[#000C1C]">Construction loan report</h2>
      <p className="mb-3.5 text-[13px] text-slate-500">
        {buy ? 'Purchase (buying land)' : 'Refinance'}{date && ` · Prepared ${date}`}
      </p>
      <p className="mb-1.5 font-semibold">
        The maximum loan for your project, based on your inputs, is {m2(r.loan)}.
      </p>
      <p className="mb-4 text-[13px] text-slate-500">
        This loan has an initial interest only payment of {m2(r.initial)}. This increases to {m2(r.final)} {construction}. When construction is complete the principal and interest payment will change to {m2(r.pi)} for {r.yearsText}.
      </p>
      <h3 className="mb-2 border-t border-slate-200 pt-4 text-[17px] font-bold text-[#000C1C]">Results summary</h3>
      <table className="w-full text-sm">
        <tbody>
          {summary.map(([a, b]) => (
            <tr key={a} className="border-b border-slate-200 last:border-0">
              <td className="py-2 text-slate-500">{a}</td>
              <td className="py-2 text-right font-semibold tabular-nums">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3.5 text-xs text-slate-500">
        Estimate only. Not a loan offer. Assumes a loan of up to 80% of the completed value, limited to the total project cost, repaid over a {r.yearsText} term after construction.
      </p>
    </>
  );
}

/* ---------- Email (mailto) ---------- */
function buildEmailBody(r: Calc, v: Values, buy: boolean) {
  const lines = [
    'Here is the Construction Loan Estimate summary:',
    '',
    `- Calculator mode: ${buy ? 'Purchase - buying land' : 'Refinance'}`,
    `- ${buy ? 'Cost of land' : 'Amount owed on home'}: ${m2(v.owed)}`,
    `- Cost of construction: ${m2(v.cost)}`,
    ...(buy ? [`- Total project cost (land + construction): ${m2(r.totalCost)}`] : []),
    `- Value when complete: ${m2(v.val)}`,
    `- Construction period (length of project): ${projectText(v.mo)}`,
    `- Loan term (after construction): ${r.yearsText}`,
    `- Interest rate: ${ratePct(v.rate)}`,
    `- Maximum loan amount: ${m2(r.loan)}`,
    `- Down payment: ${m2(r.down)}`,
    `- Loan-to-value: ${pct(r.ltv)}`,
    `- Initial interest-only payment: ${m2(r.initial)}`,
    `- Final interest-only payment: ${m2(r.final)}`,
    `- Principal & interest payment: ${m2(r.pi)} per month for ${r.yearsText}`,
    '',
    'Estimate only. Not a loan offer.',
  ];
  return lines.join('\r\n');
}

/* ---------- Page ---------- */
export default function ConstructionLoanCalculator() {
  const [own, setOwn] = useState<'refi' | 'buy'>('refi');
  // Per-tab state: edits in one tab never leak into the other.
  const [refiV, setRefiV] = useState<Values>({ ...DEFAULTS_REFI });
  const [buyV, setBuyV] = useState<Values>({ ...DEFAULTS_BUY });
  const [showReport, setShowReport] = useState(false);
  const reportRef = useRef<HTMLElement>(null);
  const date = useToday();

  const buy = own === 'buy';
  const v = buy ? buyV : refiV;
  const setActiveV = buy ? setBuyV : setRefiV;

  const set = (k: Key) => (n: number) => setActiveV((p) => ({ ...p, [k]: n }));

  // Reset restores defaults for the *currently selected* tab only.
  const resetDefaults = () => {
    if (buy) setBuyV({ ...DEFAULTS_BUY });
    else setRefiV({ ...DEFAULTS_REFI });
  };

  const r = useMemo(() => calculateConstructionLoan(v, buy), [v, buy]);

  const calcRows: [string, string, string][] = [
    ...(buy
      ? ([['Total project cost', m0(r.totalCost), 'Cost of land plus cost of construction.']] as [string, string, string][])
      : []),
    ['Down payment', m0(r.down),
      buy ? 'Total project cost minus the loan amount. This is the amount you put in yourself.' : 'The amount you put in yourself.'],
    ['Loan amount', m0(r.loan), 'The most you can borrow: up to 80% of the completed value, limited to the total project cost.'],
    ['Loan-to-value', pct(r.ltv), 'The loan amount as a percentage of the value of the home when complete.'],
    ['Term', r.yearsText, 'The years you repay principal and interest after construction ends.'],
    ['Initial interest only payment', m2(r.initial), 'Your monthly payment on the first amount drawn.'],
    ['Final interest only payment', m2(r.final), 'Your monthly payment once the full loan has been drawn.'],
    ['Principal and interest payment', m2(r.pi), 'Your monthly payment after construction.'],
  ];

  const bars = [
    { label: 'Initial interest only', value: r.initial, color: '#000C1C' },
    { label: 'Final interest only', value: r.final, color: '#236193' },
    { label: 'Principal + interest', value: r.pi, color: '#5c9bcf' },
  ];
  const maxBar = Math.max(...bars.map((b) => b.value), 1);

  const openReport = () => {
    setShowReport(true);
    setTimeout(() => reportRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const printReport = () => window.print();

  // Opens the visitor's email app with the report filled in. Nothing is sent
  // until the visitor presses Send in their email app.
  const handleEmailReport = () => {
    const subject = encodeURIComponent('Construction Loan Estimate Report');
    const body = encodeURIComponent(buildEmailBody(r, v, buy));
    window.location.href = `mailto:ken.j.schmidt@huntington.com?subject=${subject}&body=${body}`;
  };

  const heroNote = !v.val
    ? 'Enter your project details to see an estimate.'
    : r.loan > 0
      ? `The loan is ${pct(r.ltv)} of the completed value.`
      : buy
        ? 'Enter your land and construction costs to see your loan.'
        : 'Enter a construction cost to see your loan.';

  const card = 'rounded-2xl border border-slate-400 bg-white p-6 shadow-[0_4px_18px_rgba(0,12,28,0.06)]';

  return (
    <div className="min-h-screen bg-white text-[#0b1626]">
      <div className="print:hidden">
        <header className="bg-[#000C1C] px-5 pb-24 pt-11 text-white">
          <div className="mx-auto max-w-[1080px]">
            <h2 className="mb-2 text-[clamp(26px,4vw,38px)] font-bold tracking-tight">Construction loan calculator</h2>
            <p className="max-w-[560px] text-[#a9bdd1]">
              Estimate the most you can borrow to build, and what you’ll pay during construction and after.
            </p>
          </div>
        </header>
        <main className="mx-auto -mt-16 mb-12 grid max-w-[1080px] items-start gap-5 px-5 lg:grid-cols-[1.15fr_.85fr]">
          <section className={card} aria-label="Inputs">
            <h2 className="mb-4 text-[17px] font-bold">Project information</h2>
            <div className="mb-6">
              <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold">
                <label htmlFor="own">Do you own the property?</label>
                <Help title="Do you own the property?" text="Choose refinance if you already own the land or a home. Choose buy land if you also need to purchase the lot." />
              </div>
              <select
                id="own"
                value={own}
                onChange={(e) => setOwn(e.target.value as 'refi' | 'buy')}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 focus:outline focus:outline-2 focus:outline-[#236193]"
              >
                <option value="refi">Yes, this is a refinance</option>
                <option value="buy">No, I need to buy land</option>
              </select>
            </div>

            {PROJECT_KEYS.map((k) => (
              <Field
                key={k}
                f={FIELDS[k]}
                value={v[k]}
                onChange={set(k)}
                label={k === 'owed' && buy ? 'Cost of land' : undefined}
                help={k === 'owed' && buy ? LAND_HELP : undefined}
              />
            ))}

            <h2 className="mb-4 mt-7 border-t border-slate-200 pt-5 text-[17px] font-bold">Loan information</h2>
            <Field f={FIELDS.rate} value={v.rate} onChange={set('rate')} />
            <Field f={FIELDS.term} value={v.term} onChange={set('term')} />

            <div className="mt-1 rounded-xl bg-[#e8f0f7] px-4 py-1.5">
              {calcRows.map(([t, val, help]) => (
                <div key={t} className="flex items-center justify-between border-b border-slate-300/60 py-2.5 last:border-0">
                  <span className="flex items-center gap-2 text-sm font-semibold">{t}<Help title={t} text={help} /></span>
                  <b className="tabular-nums text-[#000C1C]">{val}</b>
                </div>
              ))}
            </div>

            <div className="mt-5 flex gap-2.5">
              <button onClick={openReport} className="flex-1 rounded-lg border border-[#236193] bg-[#236193] py-2.5 font-semibold text-white hover:bg-[#1c5079]">
                View report
              </button>
              <button onClick={resetDefaults} className="flex-1 rounded-lg border border-[#236193] py-2.5 font-semibold text-[#236193] hover:bg-[#e8f0f7]">
                Reset
              </button>
            </div>
            <p className="mt-3.5 text-xs text-slate-500">
              Estimate only. The loan is capped at 80% of the completed value or the total project cost, whichever is lower.
              When buying land, the total project cost is the cost of land plus the cost of construction.
              You pay interest only during construction, then principal and interest over the loan term.
            </p>
          </section>

          <div className="grid gap-5">
            {/* Result hero */}
            <section aria-live="polite" className="rounded-2xl border border-white bg-[#000C1C] p-6 text-white shadow-[0_10px_30px_rgba(0,12,28,0.2)]">
              <small className="text-sm text-[#a9bdd1]">Maximum loan for your project</small>
              <div className="my-0.5 text-[clamp(34px,5vw,46px)] font-extrabold tracking-tight tabular-nums">{m0(r.loan)}</div>
              <div className="text-sm text-[#a9bdd1]">{heroNote}</div>
              {r.loan > 0 && (
                <div className="mt-1 text-sm text-[#a9bdd1]">Down payment: <b className="text-white">{m0(r.down)}</b></div>
              )}
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#12304d]">
                <i className="block h-full bg-[#3b88c7] transition-all duration-300" style={{ width: `${Math.min(100, r.ltv)}%` }} />
              </div>
            </section>

            {/* Chart */}
            <section className={card}>
              <h2 className="mb-4 text-[17px] font-bold">Estimated monthly payments</h2>
              <div className="flex h-[170px] items-end gap-4 border-b border-slate-200 px-2">
                {bars.map((b) => (
                  <div key={b.label} className="flex h-full flex-1 flex-col items-center justify-end">
                    <b className="mb-1 text-[13px] tabular-nums">{m0(b.value)}</b>
                    <span className="w-full max-w-[70px] rounded-t-md transition-all duration-300"
                      style={{ height: Math.max(2, (b.value / maxBar) * 120), background: b.color }} />
                  </div>
                ))}
              </div>
              <div className="mt-2.5 flex gap-4 text-center text-xs text-slate-500">
                {bars.map((b) => <div key={b.label} className="flex-1">{b.label}</div>)}
              </div>
            </section>

            {/* On-screen report */}
            {showReport && (
              <section ref={reportRef} className={card}>
                <div className="mb-4 flex flex-wrap gap-2.5 print:hidden">
                  <button onClick={printReport} className="flex-1 min-w-[100px] rounded-lg border border-[#236193] bg-[#236193] py-2.5 text-sm font-semibold text-white hover:bg-[#1c5079]">
                    Print
                  </button>
                  <button onClick={printReport} className="flex-1 min-w-[100px] rounded-lg border border-[#236193] bg-[#236193] py-2.5 text-sm font-semibold text-white hover:bg-[#1c5079]">
                    Save PDF
                  </button>
                  <button onClick={handleEmailReport} className="flex-1 min-w-[100px] rounded-lg border border-[#236193] bg-[#236193] py-2.5 text-sm font-semibold text-white hover:bg-[#1c5079]">
                    Email Report
                  </button>
                  <button onClick={() => setShowReport(false)} className="flex-1 min-w-[100px] rounded-lg border border-[#236193] py-2.5 text-sm font-semibold text-[#236193] hover:bg-[#e8f0f7]">
                    Hide
                  </button>
                </div>
                <ReportBody r={r} v={v} buy={buy} date={date} />
              </section>
            )}
          </div>
        </main>
      </div>

      {/* ===== PRINT-ONLY PDF TEMPLATE ===== */}
      <div id="print-container" className="hidden print:block print:text-black">
        <div className="flex items-center justify-between border-b-4 border-[#236193] pb-4 mb-8">
          <div className="flex items-center gap-4">
            <Image src="/img/logo.png" alt="Logo" width={120} height={80} className="object-contain" />
            <div>
              <h1 className="text-2xl font-bold text-[#000C1C] m-0 p-0">Construction Loan Analysis</h1>
              <p className="text-sm text-gray-500 m-0 p-0 mt-1">Prepared for: Potential Borrower</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-[#000C1C] m-0 p-0">Ken J. Schmidt</p>
            <p className="text-xs text-gray-600 m-0 p-0 mt-0.5">Mortgage Banker</p>
            <p className="text-xs text-gray-600 m-0 p-0 mt-0.5">NMLS #697466</p>
          </div>
        </div>

        <div className="mb-8">
          <ReportBody r={r} v={v} buy={buy} date={date} />
        </div>

        <div className="mt-12 border-t border-gray-300 pt-4 text-[10px] text-gray-500 text-center">
          <p className="mb-1">
            This is an estimate only and does not constitute a loan offer or commitment to lend.
            Rates, terms, and fees are subject to change. Program restrictions apply.
          </p>
          <p>
            Generated on {date}.
            For questions, contact Ken J. Schmidt at 630-479-8545.
          </p>
        </div>
      </div>
    </div>
  );
}