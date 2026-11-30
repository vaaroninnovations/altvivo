import { Building2, FlaskConical, GraduationCap, Microscope, type LucideIcon } from "lucide-react";
import { Pill } from "@/components/ui";
import type { AppTag, RoleGuide } from "@/lib/onboarding";

export const ROLE_ICON: Record<RoleGuide["slug"], LucideIcon> = {
  student: GraduationCap,
  faculty: FlaskConical,
  researcher: Microscope,
  institute: Building2,
};

export function AppPill({ app }: { app: AppTag }) {
  return <Pill tone={app === "AltVivo" ? "muted" : app === "XPRISM" ? "accent" : "live"}>{app}</Pill>;
}

/** Numbered steps, the same look as /docs. */
export function Steps({ steps, start = 1 }: { steps: [string, string][]; start?: number }) {
  return (
    <ol className="space-y-4">
      {steps.map(([head, body], n) => (
        <li key={head} className="flex gap-4">
          <span className="readout grid size-7 shrink-0 place-items-center rounded-full border border-line-strong text-xs font-semibold text-accent-ink">{n + start}</span>
          <div className="min-w-0">
            <p className="font-medium">{head}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">{body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
