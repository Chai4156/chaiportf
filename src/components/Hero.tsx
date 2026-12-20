import type { MouseEvent } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";
import { HERO_HIGHLIGHTS, PROFILE } from "../data/content";

function buildResumeFilename(name: string, includeTime = true): string {
  const safeName = name.trim().replace(/\s+/g, "_");
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");

  const datePart = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate()
  )}`;
  const timePart = `${pad(now.getHours())}-${pad(now.getMinutes())}`;

  return includeTime
    ? `${safeName}_Resume_${datePart}_${timePart}.pdf`
    : `${safeName}_Resume_${datePart}.pdf`;
}

export function Hero() {
  const fallbackFilename = `${PROFILE.name
    .trim()
    .replace(/\s+/g, "_")}_Resume.pdf`;

  const handleResumeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Change `true` to `false` for date-only (e.g. ..._Resume_2026-12-15.pdf)
    event.currentTarget.download = buildResumeFilename(PROFILE.name, true);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 py-20 dark:border-slate-800/80 sm:py-28"
    >
      {/* Subtle decorative backdrop */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-900/80 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to ML / AI Backend roles · 2026 Grad
            </div>

            <p className="mt-5 font-mono text-xs font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {PROFILE.heroRole}
            </p>

            <h1 className="mt-2.5 text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
              {PROFILE.name}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              {PROFILE.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:text-slate-950 dark:hover:bg-indigo-400"
              >
                View Projects
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={fallbackFilename}
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white/90 px-5 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume (PDF)
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-transparent px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-slate-100"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact
              </a>
            </div>
          </div>

          <aside
            aria-label="Key highlights"
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white/80 p-5 shadow-sm backdrop-blur-sm dark:border-slate-800/90 dark:bg-slate-900/70">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Highlights
                </span>
                <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                  {PROFILE.location}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-4">
                {HERO_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <dd className="font-mono text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                      {item.value}
                    </dd>
                    <dt className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                      {item.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}