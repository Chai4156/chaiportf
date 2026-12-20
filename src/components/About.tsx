import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, PROFILE } from "../data/content";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200/80 bg-slate-50/50 py-16 dark:border-slate-800/80 dark:bg-slate-900/25 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="about-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            About
          </h2>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.summary}
              </p>

              <div className="mt-6 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Education
                </h3>
                <ul className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <li
                      key={`${edu.degree}-${edu.period}`}
                      className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {edu.degree}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {edu.institution}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside
              aria-label="Quick facts"
              className="lg:col-span-5"
            >
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Quick Facts
                </h3>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-slate-900 dark:text-slate-100">
                        Location
                      </dt>
                      <dd className="text-slate-600 dark:text-slate-400">
                        {PROFILE.location}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-slate-900 dark:text-slate-100">
                        Degree
                      </dt>
                      <dd className="text-slate-600 dark:text-slate-400">
                        {EDUCATION[0].degree} ({EDUCATION[0].period})
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Briefcase
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-slate-900 dark:text-slate-100">
                        Open to Roles
                      </dt>
                      <dd className="text-slate-600 dark:text-slate-400">
                        {PROFILE.openToRoles}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}