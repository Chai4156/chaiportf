import { PROFILE } from "../data/content";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 py-8 dark:border-slate-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <p>{PROFILE.location}</p>
      </div>
    </footer>
  );
}