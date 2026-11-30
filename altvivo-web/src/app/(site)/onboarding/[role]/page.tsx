import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, KeyRound, LifeBuoy } from "lucide-react";
import { ButtonLink, Card } from "@/components/ui";
import { legalInfo } from "@/lib/legal";
import { AMAZE_URL, XPRISM_URL, roleGuides, type RoleGuide } from "@/lib/onboarding";
import { getTrialOffer } from "@/lib/server/core";
import { AppPill, ROLE_ICON, Steps } from "../parts";

type Params = Promise<{ role: string }>;

const SLUGS: RoleGuide["slug"][] = ["student", "faculty", "researcher", "institute"];

export const dynamicParams = false;
export function generateStaticParams() {
  return SLUGS.map((role) => ({ role }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { role } = await params;
  const g = roleGuides(30).find((x) => x.slug === role);
  return g ? { title: g.title, description: g.summary } : {};
}

export default async function RoleOnboardingPage({ params }: { params: Params }) {
  const { role } = await params;
  const [offer, L] = [await getTrialOffer(), legalInfo()];
  const guides = roleGuides(offer.days);
  const g = guides.find((x) => x.slug === role);
  if (!g) notFound();
  const Icon = ROLE_ICON[g.slug];
  const others = guides.filter((x) => x.slug !== g.slug);
  const toc: [string, string][] = [["setup", "Set up"], ...g.sections.map((s): [string, string] => [s.id, s.title]), ["faq", "Troubleshooting"]];

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
          <Link href="/onboarding" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden /> All roles
          </Link>
          <div className="mt-6 flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-ink">
              <Icon className="size-6" aria-hidden strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <p className="eyebrow">Onboarding</p>
              <h1 className="mt-1 text-3xl sm:text-4xl">{g.title}</h1>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted">{g.summary}</p>
              <p className="mt-2 max-w-3xl text-sm text-subtle">For: {g.who}</p>
            </div>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {g.uses.map((u) => (
              <div key={u.app} className="rounded-2xl border border-line bg-surface p-4">
                <AppPill app={u.app} />
                <p className="mt-2 text-sm leading-relaxed text-muted">{u.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-label="Guide contents" className="lg:sticky lg:top-24 lg:h-fit">
          <p className="eyebrow">In this guide</p>
          <ul className="mt-3 space-y-1 text-sm">
            {toc.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="block rounded-lg px-3 py-1.5 text-muted hover:bg-surface-2 hover:text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-8">
          <article id="setup" className="scroll-mt-24">
            <Card className="p-6 sm:p-8">
              <p className="eyebrow">Step 1</p>
              <h2 className="mt-2 text-2xl">Set up</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                New to AltVivo? The <Link href="/onboarding" className="text-accent-ink underline">account set-up</Link> is the same for everyone; these are the steps that matter for you.
              </p>
              <div className="mt-6">
                <Steps steps={g.setup} />
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/register?trial=1">Start your free month</ButtonLink>
                <ButtonLink href="/workspace" variant="outline">
                  Open your Workspace
                </ButtonLink>
                {g.uses.some((u) => u.app === "XPRISM") && (
                  <ButtonLink href={XPRISM_URL} variant="ghost">
                    XPRISM
                  </ButtonLink>
                )}
                {g.uses.some((u) => u.app === "aMaze") && (
                  <ButtonLink href={AMAZE_URL} variant="ghost">
                    aMaze
                  </ButtonLink>
                )}
              </div>
            </Card>
          </article>

          {g.sections.map((s) => (
            <article key={s.id} id={s.id} className="scroll-mt-24">
              <Card className="p-6 sm:p-8">
                <AppPill app={s.app} />
                <h2 className="mt-3 text-2xl">{s.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.intro}</p>
                <div className="mt-6">
                  <Steps steps={s.steps} />
                </div>
                {s.tips && (
                  <ul className="mt-6 space-y-2 rounded-xl bg-surface-2 px-5 py-4 text-sm text-muted">
                    {s.tips.map((t) => (
                      <li key={t} className="flex gap-2.5">
                        <KeyRound className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </article>
          ))}

          <article id="faq" className="scroll-mt-24">
            <Card className="p-6 sm:p-8">
              <h2 className="text-2xl">Troubleshooting</h2>
              <div className="mt-4 divide-y divide-line">
                {g.faq.map(([q, a]) => (
                  <details key={q} className="group py-4">
                    <summary className="cursor-pointer list-none font-medium marker:hidden">
                      <span className="flex items-start justify-between gap-4">
                        {q}
                        <span className="text-subtle transition group-open:rotate-45" aria-hidden>
                          +
                        </span>
                      </span>
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a}</p>
                  </details>
                ))}
              </div>
            </Card>
          </article>

          <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
            <LifeBuoy className="size-8 shrink-0 text-accent-ink" aria-hidden strokeWidth={1.5} />
            <div className="flex-1">
              <h2 className="text-xl">Still stuck?</h2>
              <p className="mt-1 text-sm text-muted">
                Write to <a href={`mailto:${L.supportEmail}`} className="text-accent-ink underline">{L.supportEmail}</a> and tell us what you were doing. We reply within one working day.
              </p>
            </div>
            <ButtonLink href={g.slug === "institute" ? "/contact?topic=institutional" : "/contact?topic=support"} variant="outline">
              {g.slug === "institute" ? "Request a quotation" : "Contact support"}
            </ButtonLink>
          </Card>

          <div>
            <p className="eyebrow">Other guides</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {others.map((o) => {
                const OIcon = ROLE_ICON[o.slug];
                return (
                  <Link key={o.slug} href={`/onboarding/${o.slug}`} className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition hover:border-accent/50">
                    <OIcon className="size-5 shrink-0 text-accent-ink" aria-hidden strokeWidth={1.75} />
                    <span className="flex-1 text-sm font-medium">{o.title}</span>
                    <ArrowRight className="size-4 text-subtle transition group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
