"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { cx } from "@/components/ui";
import { MODULE_VIDEOS, moduleVideoUrl, type ModuleVideo } from "@/lib/module-videos";

const ALL = "All";
const CATS = [ALL, ...Array.from(new Set(MODULE_VIDEOS.map((m) => m.cat)))];

/** The narrated demo of every XPRISM module, three to a row, filterable by category. */
export function ModuleVideoGrid() {
  const [cat, setCat] = useState(ALL);
  const [playing, setPlaying] = useState<number | null>(null);
  const shown = cat === ALL ? MODULE_VIDEOS : MODULE_VIDEOS.filter((m) => m.cat === cat);
  return (
    <div>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {CATS.map((c) => {
          const n = c === ALL ? MODULE_VIDEOS.length : MODULE_VIDEOS.filter((m) => m.cat === c).length;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={cx(
                "rounded-full border px-3.5 py-1.5 text-sm transition",
                cat === c ? "border-accent bg-accent-soft font-medium text-accent-ink" : "border-line text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {c} <span className="readout text-xs opacity-70">{n}</span>
            </button>
          );
        })}
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((m) => (
          <li key={m.no}>
            <ModuleCard m={m} playing={playing === m.no} onPlay={() => setPlaying(m.no)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ModuleCard({ m, playing, onPlay }: { m: ModuleVideo; playing: boolean; onPlay: () => void }) {
  const nn = String(m.no).padStart(2, "0");
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/40">
      <div className="relative aspect-video bg-surface-2">
        {playing ? (
          <video
            src={moduleVideoUrl(m.no, "mp4")}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 size-full bg-black"
            aria-label={`Demo video: Experiment ${m.no}, ${m.title}`}
          />
        ) : (
          <button type="button" onClick={onPlay} className="group absolute inset-0 size-full" aria-label={`Play the demo of Experiment ${m.no}: ${m.title} (${m.length})`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- poster from the media CDN, lazily loaded */}
            <img src={moduleVideoUrl(m.no, "jpg")} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
            <span className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-black/20">
              <span className="grid size-14 place-items-center rounded-full bg-white/90 text-accent-ink shadow-lg transition group-hover:scale-105">
                <Play className="ml-0.5 size-6" fill="currentColor" aria-hidden />
              </span>
            </span>
            <span className="readout absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-xs text-white">{m.length}</span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="readout text-xs text-accent-ink">
          Exp {nn} · {m.cat} · {m.level}
        </p>
        <h3 className="mt-1.5 text-base font-semibold leading-snug">{m.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{m.description}</p>
      </div>
    </article>
  );
}
