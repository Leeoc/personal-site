/** Public GitHub repos with the topic "showcase". Nothing to update here when a project starts or stops. */

// Only needed where the spelling differs from the repo name.
const names: Record<string, string> = { devrings: 'DevRings' };

interface Repo {
  name: string;
  description: string | null;
  language: string | null;
  topics: string[];
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  archived: boolean;
}

// The token only raises the rate limit; it is set in the deploy workflow.
const token = process.env.GITHUB_TOKEN;
// shortcut: reads the 100 most recently pushed repos, add paging if there are ever more
const response = await fetch('https://api.github.com/users/Leeoc/repos?per_page=100&sort=pushed', {
  headers: token ? { Authorization: `Bearer ${token}` } : {},
});
// Failing the build keeps the current site up, instead of publishing one with no projects.
if (!response.ok) throw new Error(`Could not load projects from GitHub: ${response.status}`);
const repos = ((await response.json()) as Repo[]).filter((repo) => repo.topics.includes('showcase'));

const sixMonthsAgo = Date.now() - 183 * 24 * 60 * 60 * 1000;

const projects = await Promise.all(
  repos.map(async (repo) => {
    const cover = `https://raw.githubusercontent.com/Leeoc/${repo.name}/HEAD/.github/cover.png`;
    return {
      name: names[repo.name] ?? repo.name.replace(/[-_]/g, ' '),
      description: repo.description,
      language: repo.language,
      url: repo.homepage || repo.html_url,
      repoUrl: repo.html_url,
      year: repo.pushed_at.slice(0, 4),
      active: !repo.archived && Date.parse(repo.pushed_at) > sixMonthsAgo,
      cover: (await fetch(cover, { method: 'HEAD' })).ok ? cover : undefined,
    };
  }),
);

export type Project = (typeof projects)[number];
export const active = projects.filter((project) => project.active);
export const past = projects.filter((project) => !project.active);
