import { ExternalLink, Github, Star } from "lucide-react";
import { PROFILE, PROJECTS } from "../data/content";
import { SYNCED_REPOS } from "../data/repos";
import { Reveal } from "./Reveal";

function normalizeRepoUrl(url: string): string {
  return url.trim().replace(/\/+$/, "").toLowerCase();
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "bg-blue-500",
  TypeScript: "bg-sky-500",
  JavaScript: "bg-amber-400",
  "Jupyter Notebook": "bg-orange-500",
  HTML: "bg-rose-500",
  CSS: "bg-purple-500",
  Shell: "bg-emerald-500",
};

export function GitHubRepos() {
  const featuredUrls = new Set(
    PROJECTS.map((project) => normalizeRepoUrl(project.githubUrl))
  );
  const repos = SYNCED_REPOS.filter(
    (repo) => !featuredUrls.has(normalizeRepoUrl(repo.url))
  );
  const hasRepos = repos.length > 0;

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="border-b border-slate-200/80 bg-slate-50/50 py-16 dark:border-slate-800/80 dark:bg-slate-900/25 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="github-heading"
                className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
              >
                More on GitHub
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Additional public repositories from @{PROFILE.githubUsername},
                synced weekly (featured projects &amp; forks excluded).
              </p>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              View all on GitHub
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {hasRepos ? (
            <div
              className={`mt-8 grid gap-4 sm:grid-cols-2 ${
                repos.length >= 3 ? "lg:grid-cols-3" : ""
              }`}
            >
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-700"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate text-sm font-semibold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">
                        {repo.name}
                      </h3>
                      <ExternalLink
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {repo.description || "Repository available on GitHub."}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            LANGUAGE_COLORS[repo.language] || "bg-slate-400"
                          }`}
                          aria-hidden="true"
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      <span aria-label={`${repo.stars} stars`}>
                        {repo.stars}
                      </span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/50 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Github
                  className="h-5 w-5 shrink-0 text-slate-700 dark:text-slate-300"
                  aria-hidden="true"
                />
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  Browse my public ML, NLP, and backend repositories directly on
                  GitHub.
                </p>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                View all on GitHub
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}