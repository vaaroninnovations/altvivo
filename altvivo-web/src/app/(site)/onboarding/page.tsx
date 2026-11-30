import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink, Card, SectionHeading } from "@/components/ui";
import { commonSetup, moduleMatrix, roleGuides } from "@/lib/onboarding";
import { getTrialOffer } from "@/lib/server/core";
import { MODULE_VIDEOS } from "@/lib/module-videos";
import { ModuleVideoGrid } from "./module-videos";
import { AppPill, ROLE_ICON, Steps } from "./parts";

export const metadata: Metadata = {
  title: "Get started",
  description: "Onboarding for AltVivo: set up your account, then follow the guide for students, faculty, researchers or institutions to use XPRISM and aMaze.",
};

export default async function OnboardingPage() {
  const offer = await getTrialOffer();
  const guides = roleGuides(offer.days);
  const cols = guides.map((g) => g.slug);
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionHeading eyebrow="Onboarding" title="Get started with AltVivo">
            Set up your account in a few minutes, then follow the guide written for your role. Each guide covers setting up, every function you will use, and what to do when something goes wrong.
          </SectionHeading>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((g) => {
              const Icon = ROLE_ICON[g.slug];
              return (
                <Link
                  key={g.slug}
                  href={`/onboarding/${g.slug}`}
                  className="group flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent/50"
                >
                  <Icon className="size-6 text-accent-ink" aria-hidden strokeWidth={1.75} />
                  <p className="mt-4 font-semibold">{g.pick}</p>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{g.who}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink">
                    Open the guide <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6">
        <Card className="p-6 sm:p-8">
          <p className="eyebrow">Everyone</p>
          <h2 className="mt-2 text-2xl">Set up your account</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">The same for every role. Your role guide then takes over.</p>
          <div className="mt-6">
            <Steps steps={commonSetup(offer.days)} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/register?trial=1">Start your free month</ButtonLink>
            <ButtonLink href="/login" variant="outline">
              I already have an account
            </ButtonLink>
          </div>
        </Card>

        <section id="module-videos" aria-labelledby="module-videos-title" className="scroll-mt-24">
          <p className="eyebrow">Demo videos</p>
          <h2 id="module-videos-title" className="mt-2 text-2xl">Watch every XPRISM module</h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">
            A narrated, step-by-step run of each of the {MODULE_VIDEOS.length} experiments, from setting up the bench to the viva and report. Pick a category, then press play.
          </p>
          <div className="mt-6">
            <ModuleVideoGrid />
          </div>
        </section>

        <Card className="p-6 sm:p-8">
          <p className="eyebrow">Modules by role</p>
          <h2 className="mt-2 text-2xl">Which application does what</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-subtle">
                  <th scope="col" className="py-2 pr-4 font-medium">Task</th>
                  <th scope="col" className="py-2 pr-4 font-medium">Application</th>
                  {guides.map((g) => (
                    <th key={g.slug} scope="col" className="px-2 py-2 text-center font-medium capitalize">
                      {g.slug}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {moduleMatrix.map((row) => (
                  <tr key={row.task} className="border-b border-line/60 last:border-0">
                    <td className="py-3 pr-4">{row.task}</td>
                    <td className="py-3 pr-4">
                      <AppPill app={row.app} />
                    </td>
                    {cols.map((c) => (
                      <td key={c} className="px-2 py-3 text-center">
                        {row.roles.includes(c) ? <Check className="mx-auto size-4 text-accent-ink" aria-label="Yes" /> : <span className="text-subtle" aria-label="No">·</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <p className="text-sm text-muted">
          Looking for the short version? The <Link href="/docs" className="text-accent-ink underline">documentation</Link> has one-page summaries of each application, billing and security.
        </p>
      </div>
    </>
  );
}
