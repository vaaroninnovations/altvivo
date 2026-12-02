"use client";

import { type ReactNode, useId, useState } from "react";
import { ArrowRight, Check, ChevronDown, FlaskConical, Gift, Lock, Receipt, ShieldCheck, Sparkles, TrendingDown } from "lucide-react";

/* ------------------------------------------------------------------------
 * XPRISM institutional pricing: three multi-year licence cards.
 * Self-contained: plain Tailwind palette (violet brand accent, slate neutrals),
 * dark-mode aware via `dark:` variants, no imports from the site kit.
 * Every figure on the cards is derived from PLANS, so the strikethrough,
 * "effective per year" and "save" numbers can never drift apart.
 * --------------------------------------------------------------------- */

export type XprismPlanId = "xprism-1y" | "xprism-3y" | "xprism-5y";

type Plan = {
  id: XprismPlanId;
  badge: string;
  title: string;
  subtitle: string;
  years: number;
  /** List price for the whole term, at ₹20,000 a year. */
  listPrice: number;
  /** What the institution pays for the first term. */
  price: number;
  unit: string;
  features: { text: string; strong?: boolean }[];
  cta: string;
  variant: "outline" | "primary" | "dark";
  icon: typeof Sparkles;
};

const ANNUAL_LIST = 20_000;
const ANNUAL_LAUNCH = 15_000;

export const XPRISM_PLANS: Plan[] = [
  {
    id: "xprism-1y",
    badge: "Launch offer · Save 25%",
    title: "Annual Plan",
    subtitle: "Ideal for departments piloting virtual pharmacology labs",
    years: 1,
    listPrice: ANNUAL_LIST,
    price: ANNUAL_LAUNCH,
    unit: "/ first year",
    features: [
      { text: "Full access to 40+ PCI-aligned virtual simulations" },
      { text: "Self-branded student lab reports" },
      { text: "30-day free trial included" },
      { text: "Standard email & onboarding support" },
    ],
    cta: "Start 30-Day Free Trial",
    variant: "outline",
    icon: Sparkles,
  },
  {
    id: "xprism-3y",
    badge: "Most popular · Save 35%",
    title: "3-Year Institutional",
    subtitle: "Lock in your budget for a full B.Pharm / M.Pharm cycle",
    years: 3,
    listPrice: ANNUAL_LIST * 3,
    price: 39_000,
    unit: "for 3 years",
    features: [
      { text: "Everything in the Annual Plan" },
      { text: "Price locked for 3 years (zero renewal hike)", strong: true },
      { text: "Priority institutional onboarding & faculty training" },
      { text: "Dedicated support for NAAC / PCI documentation" },
    ],
    cta: "Lock In 3-Year Rate",
    variant: "primary",
    icon: Lock,
  },
  {
    id: "xprism-5y",
    badge: "Best value · 2 years free",
    title: "5-Year Institutional",
    subtitle: "Maximum long-term ROI for accredited pharmacy colleges",
    years: 5,
    listPrice: ANNUAL_LIST * 5,
    price: 60_000,
    unit: "for 5 years",
    features: [
      { text: "Everything in the 3-Year Plan" },
      { text: "Pay for 3 years, get 2 years free (40% off)", strong: true },
      { text: "Free access to all new simulations added over 5 years" },
      { text: "Priority feature requests & institutional branding" },
    ],
    cta: "Get 2 Years Free",
    variant: "dark",
    icon: Gift,
  },
];

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const rupees = (n: number) => inr.format(n);

/** Cost of buying the Annual Plan and renewing it every year for `years` years. */
const renewingAnnual = (years: number) => ANNUAL_LAUNCH + ANNUAL_LIST * (years - 1);

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

function PriceBlock({ plan, featured }: { plan: Plan; featured: boolean }) {
  const saving = plan.listPrice - plan.price;
  const perYear = plan.price / plan.years;
  return (
    <div>
      <p className="text-sm text-slate-400 line-through decoration-slate-400/70 dark:text-slate-500" aria-label={`List price ${rupees(plan.listPrice)}`}>
        {rupees(plan.listPrice)}
      </p>
      <p className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
        <span className={cx("text-4xl font-semibold tracking-tight tabular-nums sm:text-[2.75rem] lg:text-4xl xl:text-[2.75rem]", featured ? "text-violet-700 dark:text-violet-300" : "text-slate-900 dark:text-white")}>
          {rupees(plan.price)}
        </span>
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{plan.unit}</span>
      </p>
      {plan.years === 1 ? (
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Renews at {rupees(ANNUAL_LIST)}/year from Year 2</p>
      ) : (
        <p className="mt-3 flex flex-wrap items-center gap-1.5 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800 ring-1 ring-emerald-600/15 ring-inset dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
            <TrendingDown className="size-3.5 shrink-0" aria-hidden />
            Effective {rupees(perYear)}/year
            {plan.years === 5 && ` (${rupees(plan.price / (plan.years * 12))}/mo)`}
          </span>
          <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-white dark:bg-emerald-400 dark:text-slate-950">Save {rupees(saving)}</span>
        </p>
      )}
    </div>
  );
}

const ctaStyles: Record<Plan["variant"], string> = {
  outline:
    "border border-violet-700/30 bg-white text-violet-800 hover:border-violet-700 hover:bg-violet-50 dark:border-violet-400/30 dark:bg-transparent dark:text-violet-200 dark:hover:border-violet-300 dark:hover:bg-violet-400/10",
  primary:
    "bg-violet-700 text-white shadow-lg shadow-violet-700/25 hover:bg-violet-800 dark:bg-violet-500 dark:text-slate-950 dark:shadow-violet-500/20 dark:hover:bg-violet-400",
  dark: "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200",
};

function PlanCard({ plan, onSelect }: { plan: Plan; onSelect: (id: XprismPlanId) => void }) {
  const featured = plan.variant === "primary";
  const headingId = useId();
  const Icon = plan.icon;
  return (
    <article
      aria-labelledby={headingId}
      className={cx(
        "relative flex flex-col rounded-2xl border bg-white p-6 transition-shadow sm:p-8 dark:bg-slate-900",
        featured
          ? "z-10 border-transparent shadow-2xl shadow-violet-900/10 ring-2 ring-violet-600 lg:-my-4 lg:scale-[1.03] lg:py-12 dark:shadow-black/40 dark:ring-violet-400"
          : "border-slate-200 shadow-sm hover:shadow-md dark:border-slate-800",
      )}
    >
      <span
        className={cx(
          "absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase sm:left-8",
          featured
            ? "bg-violet-700 text-white shadow-md shadow-violet-700/30 dark:bg-violet-400 dark:text-slate-950"
            : "border border-slate-200 bg-white text-violet-800 dark:border-slate-700 dark:bg-slate-900 dark:text-violet-300",
        )}
      >
        <Icon className="size-3" aria-hidden />
        {plan.badge}
      </span>

      <header className="mt-2">
        <h3 id={headingId} className="text-xl font-semibold text-slate-900 dark:text-white">
          {plan.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{plan.subtitle}</p>
      </header>

      <div className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
        <PriceBlock plan={plan} featured={featured} />
      </div>

      <ul className="mt-7 flex-1 space-y-3 text-sm">
        {plan.features.map((f) => (
          <li key={f.text} className="flex items-start gap-3">
            <span
              className={cx(
                "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                featured ? "bg-violet-700 text-white dark:bg-violet-400 dark:text-slate-950" : "bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300",
              )}
            >
              <Check className="size-3" strokeWidth={3} aria-hidden />
            </span>
            <span className={cx("leading-snug", f.strong ? "font-semibold text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300")}>{f.text}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onSelect(plan.id)}
        className={cx(
          "group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 focus-visible:outline-none dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-slate-900",
          ctaStyles[plan.variant],
        )}
      >
        {plan.cta}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </button>
    </article>
  );
}

function RenewalCompare() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const priceOf = (id: XprismPlanId) => XPRISM_PLANS.find((p) => p.id === id)?.price ?? null;
  const rows = [
    { label: "Annual Plan, renewed every year", three: renewingAnnual(3), five: renewingAnnual(5), base: true },
    { label: "3-Year Institutional", three: priceOf("xprism-3y"), five: null, base: false },
    { label: "5-Year Institutional", three: null, five: priceOf("xprism-5y"), base: false },
  ];
  return (
    <div className="mx-auto mt-14 max-w-3xl">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="mx-auto flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-violet-600 hover:text-violet-800 focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-200"
      >
        <TrendingDown className="size-4 text-violet-700 dark:text-violet-300" aria-hidden />
        Compare renewal savings
        <ChevronDown className={cx("size-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>

      <div id={panelId} hidden={!open} className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <p className="border-b border-slate-100 px-5 py-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
          Renewing the Annual Plan each year costs <strong className="text-slate-900 dark:text-white">{rupees(renewingAnnual(3))}</strong> over 3 years and{" "}
          <strong className="text-slate-900 dark:text-white">{rupees(renewingAnnual(5))}</strong> over 5 years. A multi-year licence locks in the lower rate up front.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs tracking-wide text-slate-500 uppercase dark:bg-slate-800/50 dark:text-slate-400">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Path</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Over 3 years</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Over 5 years</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums dark:divide-slate-800">
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="px-5 py-3 font-medium text-slate-800 dark:text-slate-200">{r.label}</th>
                  {[{ v: r.three, base: renewingAnnual(3) }, { v: r.five, base: renewingAnnual(5) }].map((c, i) => (
                    <td key={i} className="px-5 py-3 text-right">
                      {c.v === null ? (
                        <span className="text-slate-300 dark:text-slate-600" aria-label="Not applicable">-</span>
                      ) : (
                        <>
                          <span className="text-slate-900 dark:text-white">{rupees(c.v)}</span>
                          {!r.base && <span className="ml-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">saves {rupees(c.base - c.v)}</span>}
                        </>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function XprismPricing({
  onSelectPlan,
  className,
  embedded = false,
  footnote,
}: {
  onSelectPlan: (planId: XprismPlanId) => void;
  className?: string;
  /** Inside a page that already has its own background, padding and free-trial banner: drop those here. */
  embedded?: boolean;
  /** Extra line under the cards, before the GST note (for example what one licence covers). */
  footnote?: ReactNode;
}) {
  return (
    <section
      aria-labelledby="xprism-pricing-heading"
      className={cx("relative isolate", !embedded && "overflow-hidden bg-slate-50 px-4 py-20 sm:px-6 sm:py-28 dark:bg-slate-950", className)}
    >
      {!embedded && (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(60%_60%_at_50%_0%,rgb(109_40_217/0.1),transparent)] dark:bg-[radial-gradient(60%_60%_at_50%_0%,rgb(167_139_250/0.1),transparent)]" />
      )}

      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-violet-700 uppercase dark:text-violet-300">
            <FlaskConical className="size-4" aria-hidden />
            XPRISM institutional licences
          </p>
          <h2 id="xprism-pricing-heading" className="mt-4 text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl dark:text-white">
            Virtual pharmacology labs, priced for your whole programme
          </h2>
          <p className="mt-4 text-base leading-relaxed text-pretty text-slate-600 dark:text-slate-400">
            Computer-assisted learning aligned with the PCI syllabus and CCSEA 3Rs guidelines. One licence covers your department; longer terms lock in a lower rate.
          </p>
        </header>

        {!embedded && (
        <div className="mx-auto mt-10 flex max-w-2xl items-start gap-3 rounded-xl border border-violet-700/15 bg-violet-50/80 px-4 py-3 text-sm text-violet-900 sm:items-center sm:justify-center dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-100">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-violet-700 sm:mt-0 dark:text-violet-300" aria-hidden />
          <p>
            <strong className="font-semibold">Every plan starts with a 30-day free trial.</strong> Explore the full lab with your faculty and students before you commit.
          </p>
        </div>
        )}

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3 lg:gap-6">
          {XPRISM_PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onSelect={onSelectPlan} />
          ))}
        </div>

        {footnote && <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-600 dark:text-slate-400">{footnote}</p>}

        <RenewalCompare />

        <p className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-2 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          <Receipt className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          <span>All prices are in INR (₹) and exclude 18% GST. Institutional PO, invoice, and GST billing supported.</span>
        </p>
      </div>
    </section>
  );
}

export default XprismPricing;
