import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "Chai4156";
const MAX_REPOS = 6;
const OUTPUT_PATH = resolve(process.cwd(), "src/data/repos.ts");

async function main() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": `${USERNAME}-portfolio-sync`,
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(
    `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100`,
    { headers }
  );

  if (!response.ok) {
    throw new Error(
      `GitHub API responded with ${response.status} ${response.statusText}`
    );
  }

  const rawRepos = await response.json();
  if (!Array.isArray(rawRepos)) {
    throw new Error("Unexpected GitHub API response format");
  }

  const repos = rawRepos
    .filter(
      (repo) =>
        !repo.fork &&
        !repo.archived &&
        repo.name.toLowerCase() !== USERNAME.toLowerCase()
    )
    .sort(
      (a, b) =>
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
    )
    .slice(0, MAX_REPOS)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description ?? null,
      url: repo.html_url,
      language: repo.language ?? null,
      stars: repo.stargazers_count ?? 0,
    }));

  const fileContents = `// Auto-generated weekly by scripts/sync-repos.mjs — do not edit manually.
export interface SyncedRepo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
}

export const SYNCED_REPOS: SyncedRepo[] = ${JSON.stringify(repos, null, 2)};
`;

  writeFileSync(OUTPUT_PATH, fileContents, "utf8");
  console.log(`Synced ${repos.length} repositories to ${OUTPUT_PATH}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});