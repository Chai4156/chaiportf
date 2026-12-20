import { Award } from "lucide-react";
import { CERTIFICATIONS } from "../data/content";
import { Reveal } from "./Reveal";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="certifications-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Certifications
          </h2>

          <ul className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/60">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={`${cert.title}-${cert.year}`}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <Award
                    className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {cert.title}
                    </span>
                    {cert.issuer && (
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        {" "}
                        — {cert.issuer}
                      </span>
                    )}
                  </div>
                </div>

                <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                  {cert.year}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}