"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog } from "@/components/client";
import { ContactForm } from "@/components/contact";
import { XPRISM_PLANS, XprismPricing, type XprismPlanId } from "@/components/xprism-pricing";
import { XPRISM_STUDENTS, XPRISM_TEACHERS } from "@/lib/pricing";

/**
 * The XPRISM pricing cards with their buttons wired to the site, so /pricing
 * and the home page behave the same:
 *  - Annual Plan  -> the free-month sign-up (the button promises a trial).
 *  - 3- / 5-Year  -> a pre-filled sales request. Online checkout only knows
 *    monthly and yearly plans, so multi-year licences are invoiced by our
 *    team (PO, invoice and GST billing).
 */
export function XprismPlans({ viewer, className }: { viewer?: { name: string | null; email: string | null }; className?: string }) {
  const router = useRouter();
  const [quote, setQuote] = useState<XprismPlanId | null>(null);
  const plan = XPRISM_PLANS.find((p) => p.id === quote) ?? null;

  const select = (id: XprismPlanId) => {
    if (id === "xprism-1y") router.push("/register?trial=1");
    else setQuote(id);
  };

  return (
    <>
      <XprismPricing
        embedded
        className={className}
        onSelectPlan={select}
        footnote={`Each licence covers ${XPRISM_STUDENTS} students and ${XPRISM_TEACHERS} teachers. A larger cohort takes a second licence.`}
      />
      <Dialog open={!!plan} onClose={() => setQuote(null)} title={plan ? `XPRISM ${plan.title}` : "XPRISM"} wide>
        {plan && (
          <>
            <p className="mb-5 text-sm text-muted">
              Multi-year licences are set up by our team with a purchase order, a proforma invoice and GST billing. Send the details below and we reply
              within one working day.
            </p>
            <ContactForm
              key={plan.id}
              defaultCategory="sales"
              defaultName={viewer?.name ?? ""}
              defaultEmail={viewer?.email ?? ""}
              defaultSubject={`XPRISM ${plan.title} licence`}
              defaultMessage={`We would like the XPRISM ${plan.title} licence (${new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(plan.price)} ${plan.unit}, plus 18% GST).\n\nInstitution:\nCourse (B.Pharm / M.Pharm):\nNumber of students:\nGSTIN (for the invoice):\nPreferred start date:`}
            />
          </>
        )}
      </Dialog>
    </>
  );
}
