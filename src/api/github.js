/**
 * All network calls live in this one file.
 * Components never call fetch() directly. They ask this file for data.
 */

const GITHUB_API = "https://api.github.com";

// The official GitHub REST API does not give the contribution calendar
// without a token, so we use a free open source API that reads it for us.
const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";

/**
 * A small helper that fetches a URL and turns common errors
 * into friendly messages we can show on screen.
 */
async function getJson(url) {
  const response = await fetch(url);

  if (response.status === 404) {
    throw new Error("User not found. Check the username and try again.");
  }
  if (response.status === 403 || response.status === 429) {
    throw new Error("GitHub rate limit reached (60 requests per hour). Please try again later.");
  }
  if (!response.ok) {
    throw new Error("Something went wrong while talking to GitHub.");
  }

  return response.json();
}

export function fetchUser(username) {
  return getJson(`${GITHUB_API}/users/${username}`);
}

export function fetchRepos(username) {
  // 100 is the maximum GitHub allows in one page. Enough for our stats.
  return getJson(`${GITHUB_API}/users/${username}/repos?per_page=100&sort=pushed`);
}

export async function fetchContributions(username, year) {
  const data = await getJson(`${CONTRIBUTIONS_API}/${username}?y=${year}`);
  return data.contributions; // [{ date: "2026-01-01", count: 3, level: 1 }, ...]
}

/**
 * Fetch everything we need at the same time (in parallel) using Promise.all.
 * This is faster than waiting for each request one after another.
 */
export async function fetchGitHubData(username, year) {
  const [user, repos, contributions] = await Promise.all([
    fetchUser(username),
    fetchRepos(username),
    fetchContributions(username, year),
  ]);

  return { user, repos, contributions };
}
