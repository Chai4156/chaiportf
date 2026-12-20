import { EXPERIENCE } from "../data/content";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="experience-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Experience
          </h2>

          <ol className="mt-8 space-y-8 border-l border-slate-200 pl-6 dark:border-slate-800">
            {EXPERIENCE.map((item) => (
              <li
                key={`${item.role}-${item.company}`}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-indigo-600 bg-white dark:border-indigo-400 dark:bg-slate-950"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                      {item.company}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.period}
                  </span>
                </div>

                <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}