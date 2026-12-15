import type { MouseEvent } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";
import { PROFILE } from "../data/content";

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
      className="border-b border-slate-200/80 py-20 dark:border-slate-800/80 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-indigo-600 dark:text-indigo-400">
            {PROFILE.heroRole}
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
            {PROFILE.name}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:text-slate-950 dark:hover:bg-indigo-400"
            >
              View Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePath}
              download={fallbackFilename}
              onClick={handleResumeClick}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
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
      </div>
    </section>
  );
}