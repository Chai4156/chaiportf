import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { PROJECTS, type ProjectItem } from "../data/content";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./Reveal";

function updateProjectQueryParam(projectId: string | null) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (projectId) {
    url.searchParams.set("project", projectId);
  } else {
    url.searchParams.delete("project");
  }
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
}

export function Projects() {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(() => {
    if (typeof window === "undefined") return null;
    const param = new URLSearchParams(window.location.search).get("project");
    return PROJECTS.find((p) => p.id === param) ?? null;
  });

  const tagOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of PROJECTS) {
      for (const tag of project.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [
      { tag: "All", count: PROJECTS.length },
      ...Array.from(counts.entries()).map(([tag, count]) => ({ tag, count })),
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTag === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.tags.includes(selectedTag));
  }, [selectedTag]);

  useEffect(() => {
    updateProjectQueryParam(activeProject?.id ?? null);
  }, [activeProject]);

  const activeIndex = activeProject
    ? filteredProjects.findIndex((p) => p.id === activeProject.id)
    : -1;

  const handleCloseModal = useCallback(() => {
    setActiveProject(null);
  }, []);

  const handleNavigateModal = useCallback(
    (direction: "prev" | "next") => {
      if (filteredProjects.length <= 1) return;
      const baseIndex =
        activeIndex >= 0
          ? activeIndex
          : direction === "next"
            ? -1
            : 0;
      const nextIndex =
        direction === "next"
          ? (baseIndex + 1) % filteredProjects.length
          : (baseIndex - 1 + filteredProjects.length) % filteredProjects.length;
      setActiveProject(filteredProjects[nextIndex]);
    },
    [activeIndex, filteredProjects]
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200/80 py-16 dark:border-slate-800/80 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="projects-heading"
                className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
              >
                Projects
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Select any project to read the full case study (problem, approach, and outcome).
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {tagOptions.map(({ tag, count }) => {
                const isSelected = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTag(tag)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? "bg-indigo-600 text-white dark:bg-indigo-500 dark:text-slate-950"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700"
                    }`}
                  >
                    {tag}{" "}
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected
                          ? "text-indigo-100 dark:text-slate-800"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-8 grid gap-6 md:grid-cols-2 ${
              selectedTag === "All" ? "" : "lg:grid-cols-3"
            }`}
          >
            {filteredProjects.map((project) => {
              const isSpotlight = selectedTag === "All" && Boolean(project.featured);

              return (
                <article
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    isSpotlight
                      ? "border-indigo-200 bg-gradient-to-br from-indigo-50/60 via-white to-white hover:border-indigo-400 dark:border-indigo-900/70 dark:from-indigo-950/35 dark:via-slate-900/80 dark:to-slate-900/70 dark:hover:border-indigo-700 md:col-span-2"
                      : "border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-700"
                  }`}
                >
                  <div
                    className={
                      isSpotlight
                        ? "grid gap-6 lg:grid-cols-12 lg:items-center"
                        : ""
                    }
                  >
                    <div className={isSpotlight ? "lg:col-span-7" : ""}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                            {project.year}
                          </span>
                          {isSpotlight && (
                            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                              Featured
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3
                        className={`mt-3 font-semibold leading-snug text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-slate-50 dark:group-hover:text-indigo-400 ${
                          isSpotlight ? "text-xl sm:text-2xl" : "text-lg"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setActiveProject(project);
                          }}
                          className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.oneLiner}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech
                          .slice(0, isSpotlight ? 8 : 6)
                          .map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 ring-1 ring-inset ring-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:ring-slate-700"
                            >
                              {tech}
                            </span>
                          ))}
                        {project.tech.length > (isSpotlight ? 8 : 6) && (
                          <span className="rounded-md bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-500 ring-1 ring-inset ring-slate-200 dark:bg-slate-800/80 dark:text-slate-400 dark:ring-slate-700">
                            +{project.tech.length - (isSpotlight ? 8 : 6)}
                          </span>
                        )}
                      </div>
                    </div>

                    {isSpotlight && project.metrics && (
                      <dl className="grid grid-cols-2 gap-3 lg:col-span-5">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-slate-200/80 bg-white/90 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                          >
                            <dd className="font-mono text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                              {metric.value}
                            </dd>
                            <dt className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                              {metric.label}
                            </dt>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>

                  {!isSpotlight && project.metrics && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric.label}
                          className="inline-flex items-baseline gap-1.5 rounded-md bg-indigo-50/70 px-2 py-1 text-[11px] text-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200"
                        >
                          <span className="font-mono font-semibold">
                            {metric.value}
                          </span>
                          <span className="text-indigo-700/80 dark:text-indigo-300/80">
                            {metric.label}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Live Demo
                        </a>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      Case study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={handleCloseModal}
        onNavigate={handleNavigateModal}
        currentIndex={activeIndex >= 0 ? activeIndex : undefined}
        totalCount={activeIndex >= 0 ? filteredProjects.length : undefined}
      />
    </section>
  );
}