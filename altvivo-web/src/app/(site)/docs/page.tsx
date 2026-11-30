import type { Metadata } from "next";
import { BookOpen, CreditCard, FlaskConical, GraduationCap, KeyRound, LifeBuoy, Microscope, PlayCircle, Rocket, ScanEye, ShieldCheck, type LucideIcon } from "lucide-react";
import { ButtonLink, Card, SectionHeading } from "@/components/ui";
import { legalInfo } from "@/lib/legal";
import { getTrialOffer } from "@/lib/server/core";

export const metadata: Metadata = {
  title: "Documentation",
  description: "How to use AltVivo: step-by-step guides for students, faculty and researchers, and principal investigators, plus XPRISM, aMaze, billing and security.",
};

interface Guide {
  id: string;
  Icon: LucideIcon;
  title: string;
  intro: string;
  steps: [string, string][];
  tips?: string[];
  video?: { file: string; title: string; length: string };
}

const guides = (days: number, support: string): { group: string; items: Guide[] }[] => [
  {
    group: "Start here",
    items: [
      {
        id: "getting-started",
        Icon: Rocket,
        title: "Getting started (everyone)",
        intro: "From first visit to your first experiment. It takes a few minutes, and the free month starts by itself.",
        steps: [
          ["Create your account", `Choose "Start your free month" in the banner at the top of the site (or Sign in, then Create an account). No card is needed and there is no form to wait on.`],
          ["Verify your email", `Open the verification link we send you. Your ${days} days of full access start automatically at that moment.`],
          ["Open an application", "Go to your Workspace. Each application you can use shows a Launch button."],
        ],
        video: { file: "account", title: "Create your account and open your Workspace", length: "1:56" },
        tips: ["Already have an account? Just sign in: your free month starts automatically if you have not had one yet.", "You sign in once at altvivo.bio and stay signed in across XPRISM and aMaze."],
      },
    ],
  },
  {
    group: "Guides by role",
    items: [
      {
        id: "students",
        Icon: GraduationCap,
        title: "Students",
        intro: "For B.Pharm, M.Pharm, MBBS and life-science students doing practicals or preparing for exams.",
        steps: [
          ["Create your account", "Register with the email address your teacher has on record, so you can be added to your class in XPRISM."],
          ["Trying it on your own? Take the free month", `Any student who creates an account gets ${days} days free; choose "Student" as the role.`],
          ["Launch XPRISM from your Workspace", "Pick an experiment, read the aim and procedure, then run it. You can repeat an experiment as often as you like."],
          ["Record and submit", "Enter your readings, let XPRISM plot the result, and submit the experiment if your teacher has set it as an assignment."],
          ["Keep your reports", "Print or save the experiment report for your practical record."],
        ],
        video: { file: "student", title: "Student workflow: join a class, do the practical, submit", length: "4:18" },
        tips: ["Your account is personal. Do not share your password with classmates; each student needs their own account.", "If XPRISM says your college account is not active, ask your teacher to add you to the batch."],
      },
      {
        id: "faculty",
        Icon: FlaskConical,
        title: "Faculty and researchers",
        intro: "For teaching staff running practical classes and for scientists analysing behaviour videos.",
        steps: [
          ["Try it with your own class or data", `Create your account and verify your email. You get the full product, both applications, for ${days} days.`],
          ["Teaching with XPRISM", "Create batches, set experiments as assignments and review submissions. Marks sheets can be exported for your records."],
          ["Analysing with aMaze", "Create a project, choose the arena (open field, elevated plus maze, Y-maze, T-maze, radial arm maze, Barnes maze or Morris water maze), add your video and fit the arena and zones to it."],
          ["Read the results", "aMaze gives the track, time in each zone, entries, distance and speed, with an occupancy heatmap for each trial."],
          ["Export", "Download results as CSV, Excel or JSON for your statistics software, and PDF reports for your records."],
        ],
        video: { file: "faculty", title: "Faculty workflow: set up a class, assign, grade and export", length: "3:27" },
        tips: ["Check the detected arena before you run a batch of videos: a correct arena is what makes the numbers comparable between trials.", "After the free month, XPRISM and aMaze are separate yearly subscriptions. One XPRISM account covers up to 100 students and 4 teachers."],
      },
      {
        id: "pi",
        Icon: Microscope,
        title: "Principal investigators and lab heads",
        intro: "For people responsible for a group and its budget.",
        steps: [
          ["Evaluate first", "Use your own free month, and ask each member of the group to create an account, so everyone gets theirs and can judge the fit."],
          ["Choose what to buy", "XPRISM: one yearly subscription per account of up to 100 students and 4 teachers. aMaze: a yearly subscription with unlimited videos, or pay per use for each animal or video analysed."],
          ["Subscribe", "Open Pricing, choose the product, enter your billing details (add your GSTIN for a B2B invoice) and pay. Access opens as soon as payment completes."],
          ["Keep your paperwork", "Tax invoices and payment history are under Billing in your Workspace, as PDFs."],
          ["Renew in time", "We email a reminder before a term ends. If you renew early, the new term starts when the current one ends."],
        ],
        video: { file: "institute", title: "Institute workflow: two-factor sign-in, staff and college settings", length: "3:34" },
        tips: ["For a few videos, aMaze pay per use costs less; for regular work the yearly subscription does. A class of more than 100 students needs a second XPRISM account."],
      },
    ],
  },
  {
    group: "The applications",
    items: [
      {
        id: "xprism",
        Icon: BookOpen,
        title: "XPRISM: virtual pharmacology laboratory",
        intro: "More than 40 simulated in-vivo and isolated-tissue experiments for computer-assisted learning.",
        steps: [
          ["Choose an experiment", "Isolated tissue and organ bath (frog rectus, rat ileum, histamine bioassays, pA2), rabbit eye, analgesia (hot plate, tail flick), anticonvulsant screening (MES, PTZ) and behaviour models."],
          ["Set it up", "Select the preparation, drug and doses as you would at the bench."],
          ["Run and observe", "Administer the dose and watch the response. Repeat with other doses to build the series."],
          ["Analyse", "XPRISM plots the readings, for example a dose-response curve, and helps you work out the result."],
          ["Report", "Save or export the experiment report."],
        ],
      },
      {
        id: "amaze",
        Icon: ScanEye,
        title: "aMaze: behaviour video tracking",
        intro: "Markerless tracking of rodents in standard mazes, with heatmaps and exportable measurements.",
        steps: [
          ["Create a project", "Name it and choose the arena: open field, elevated plus maze, Y-maze, T-maze, radial arm maze, Barnes maze or Morris water maze."],
          ["Add a video", "Use a steady, top-down recording with even lighting. One animal per arena."],
          ["Confirm the arena", "Fit the arena to the video and drag the zones into place, then start tracking."],
          ["Review", "Check the path overlay, then read zone time, entries, distance and speed."],
          ["Export", "Download the data as CSV, Excel (XLSX) or JSON, PDF reports, and any chart as PNG or SVG."],
        ],
        video: { file: "researcher", title: "Researcher workflow: track a video in aMaze and export the results", length: "3:07" },
        tips: ["Projects and settings are kept in your browser on the device you used, so continue a project on the same computer and keep your downloaded exports."],
      },
    ],
  },
  {
    group: "Your account",
    items: [
      {
        id: "billing",
        Icon: CreditCard,
        title: "Plans, payment and invoices",
        intro: "What happens after the free month.",
        steps: [
          ["When the free month ends", "The applications lock. Nothing is charged, and your account, reports and exports are kept."],
          ["Choose a plan", "XPRISM yearly; aMaze yearly or pay per use. Prices are on the Pricing page and exclude GST."],
          ["aMaze pay per use", "Buy the number of analyses you need (one per animal or video) on the Pricing page or with Pay per use in your workspace. aMaze opens while you have analyses left; each analysed video uses one."],
          ["Pay", "By UPI, cards or NetBanking, in Indian rupees."],
          ["Invoices", "Every payment produces a tax invoice PDF under Billing."],
          ["Refunds", "A first purchase can be cancelled within 7 days for a full refund. See the Terms for the full policy."],
        ],
      },
      {
        id: "security",
        Icon: ShieldCheck,
        title: "Sign-in and security",
        intro: "Keeping your account yours.",
        steps: [
          ["Sign in", "Use your email and password, or Google or ORCID."],
          ["Forgot your password", "Choose Forgot password on the sign-in page. The link we email you is valid for one hour."],
          ["Turn on two-factor authentication", "Under Security, scan the code with an authenticator app and store your recovery codes somewhere safe."],
          ["Check your sessions", "Security lists the devices that are signed in. You can sign out any of them, or all at once."],
        ],
      },
    ],
  },
];

const WHO: Record<string, string> = {
  students: "I am a student",
  faculty: "I teach or do research",
  pi: "I lead a lab or group",
};

export default async function DocsPage() {
  const [offer, L] = [await getTrialOffer(), legalInfo()];
  const groups = guides(offer.days, L.salesEmail);
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionHeading eyebrow="Documentation" title="How to use AltVivo">
            Short, step-by-step guides. Start with the one written for you, then look at the application you will use. For the full walkthrough of every function, see the{" "}
            <a href="/onboarding" className="text-accent-ink underline">onboarding guides</a> for students, faculty, researchers and institutions.
          </SectionHeading>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {groups[1]!.items.map(({ id, Icon, title, intro }) => (
              <a key={id} href={`#${id}`} className="group rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent/50">
                <Icon className="size-6 text-accent-ink" aria-hidden strokeWidth={1.75} />
                <p className="mt-4 font-semibold">{WHO[id] ?? title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{intro}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <nav aria-label="Documentation contents" className="lg:sticky lg:top-24 lg:h-fit">
          {groups.map((g) => (
            <div key={g.group} className="mb-6">
              <p className="eyebrow">{g.group}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {g.items.map((i) => (
                  <li key={i.id}>
                    <a href={`#${i.id}`} className="block rounded-lg px-3 py-1.5 text-muted hover:bg-surface-2 hover:text-fg">
                      {i.title.split(":")[0]!.replace(" (everyone)", "")}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="min-w-0 space-y-14">
          {groups.map((g) => (
            <section key={g.group} aria-label={g.group} className="space-y-8">
              {g.items.map(({ id, Icon, title, intro, steps, tips, video }) => (
                <article key={id} id={id} className="scroll-mt-24">
                  <Card className="p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                        <Icon className="size-5" aria-hidden strokeWidth={1.75} />
                      </span>
                      <div>
                        <h2 className="text-2xl">{title}</h2>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{intro}</p>
                      </div>
                    </div>
                    {video && (
                      <figure className="mt-6">
                        <video
                          controls
                          preload="none"
                          playsInline
                          poster={`/videos/onboarding/${video.file}.jpg`}
                          className="aspect-video w-full rounded-xl border border-line bg-surface-2"
                          aria-label={`Video: ${video.title}`}
                        >
                          <source src={`/videos/onboarding/${video.file}.mp4`} type="video/mp4" />
                        </video>
                        <figcaption className="mt-2 flex items-center gap-2 text-xs text-muted">
                          <PlayCircle className="size-3.5 shrink-0 text-accent-ink" aria-hidden />
                          <span>{video.title}</span>
                          <span className="readout ml-auto shrink-0">{video.length}</span>
                        </figcaption>
                      </figure>
                    )}
                    <ol className="mt-6 space-y-4">
                      {steps.map(([head, body], n) => (
                        <li key={head} className="flex gap-4">
                          <span className="readout grid size-7 shrink-0 place-items-center rounded-full border border-line-strong text-xs font-semibold text-accent-ink">{n + 1}</span>
                          <div>
                            <p className="font-medium">{head}</p>
                            <p className="mt-0.5 text-sm leading-relaxed text-muted">{body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                    {tips && (
                      <ul className="mt-6 space-y-2 rounded-xl bg-surface-2 px-5 py-4 text-sm text-muted">
                        {tips.map((t) => (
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
            </section>
          ))}

          <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
            <LifeBuoy className="size-8 shrink-0 text-accent-ink" aria-hidden strokeWidth={1.5} />
            <div className="flex-1">
              <h2 className="text-xl">Still stuck?</h2>
              <p className="mt-1 text-sm text-muted">
                Write to <a href={`mailto:${L.supportEmail}`} className="text-accent-ink underline">{L.supportEmail}</a> and tell us what you were doing. We reply within one working day.
              </p>
            </div>
            <ButtonLink href="/contact?topic=support" variant="outline">
              Contact support
            </ButtonLink>
          </Card>
        </div>
      </div>
    </>
  );
}
