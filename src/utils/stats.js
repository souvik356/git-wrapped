/**
 * Pure functions that turn raw GitHub data into fun numbers.
 * "Pure" means: same input always gives the same output, no fetch, no state.
 * This makes them very easy to read, test and reuse.
 */
import { getLanguageColor } from "./languageColors.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// "2026-03-14" -> Date object in local time (avoids timezone surprises)
function toDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`);
}

export function getTotalContributions(days) {
  return days.reduce((sum, day) => sum + day.count, 0);
}

export function getActiveDays(days) {
  return days.filter((day) => day.count > 0).length;
}

// Longest run of days in a row with at least one contribution
export function getLongestStreak(days) {
  let longest = 0;
  let current = 0;

  for (const day of days) {
    if (day.count > 0) {
      current += 1;
      longest = Math.max(longest, current);
    } else {
      current = 0;
    }
  }

  return longest;
}

export function getBusiestDay(days) {
  const emptyDay = { date: "", count: 0 };
  return days.reduce((best, day) => (day.count > best.count ? day : best), emptyDay);
}

export function getMonthlyTotals(days) {
  const totals = MONTHS.map((name) => ({ name, count: 0 }));

  for (const day of days) {
    const monthIndex = Number(day.date.slice(5, 7)) - 1; // "2026-03-14" -> 2
    totals[monthIndex].count += day.count;
  }

  return totals;
}

export function getFavoriteWeekday(days) {
  const totals = WEEKDAYS.map((name) => ({ name, count: 0 }));

  for (const day of days) {
    totals[toDate(day.date).getDay()].count += day.count;
  }

  return totals.reduce((best, weekday) => (weekday.count > best.count ? weekday : best));
}

// Counts how many of your own repos use each language
export function getTopLanguages(repos, limit = 5) {
  const counts = {};

  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts[repo.language] = (counts[repo.language] ?? 0) + 1;
  }

  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return Object.entries(counts)
    .map(([name, count]) => ({
      name,
      count,
      percent: Math.round((count / total) * 100),
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getTopRepo(repos) {
  const ownRepos = repos.filter((repo) => !repo.fork);
  if (ownRepos.length === 0) return null;

  return ownRepos.reduce((best, repo) =>
    repo.stargazers_count > best.stargazers_count ? repo : best
  );
}

export function getReposCreatedIn(repos, year) {
  return repos.filter((repo) => !repo.fork && repo.created_at.startsWith(String(year))).length;
}

/**
 * Picks a fun "developer personality" based on the stats.
 * Rules are checked from top to bottom; the first match wins.
 * Want to add your own personality? Add a new rule here!
 */
export function getPersonality({ total, longestStreak, languages, favoriteWeekday, activeDays }) {
  if (total >= 1000) {
    return { emoji: "🤖", title: "The Commit Machine", description: "Over a thousand contributions. Do you even sleep?" };
  }
  if (longestStreak >= 30) {
    return { emoji: "🔥", title: "The Unstoppable Streaker", description: "A month or more without missing a day. Pure discipline." };
  }
  if (activeDays >= 200) {
    return { emoji: "🏃", title: "The Marathoner", description: "Over 200 active days. You showed up again and again." };
  }
  if (languages.length >= 5) {
    return { emoji: "🌍", title: "The Polyglot Explorer", description: "Five or more languages. You collect them like stickers." };
  }
  if (favoriteWeekday.name === "Saturday" || favoriteWeekday.name === "Sunday") {
    return { emoji: "⚔️", title: "The Weekend Warrior", description: "Weekdays are for meetings. Weekends are for shipping." };
  }
  if (activeDays < 30) {
    return { emoji: "😴", title: "The Sleeping Giant", description: "A quiet year. Next year is yours to wake up!" };
  }
  return { emoji: "🧱", title: "The Steady Builder", description: "Brick by brick, commit by commit. Consistency wins." };
}

/**
 * The main function: raw data in, everything the slides need out.
 */
export function buildWrappedStats({ user, repos, contributions }, year) {
  // Keep only days from the selected year
  const days = contributions.filter((day) => day.date.startsWith(String(year)));

  const total = getTotalContributions(days);
  const activeDays = getActiveDays(days);
  const longestStreak = getLongestStreak(days);
  const busiestDay = getBusiestDay(days);
  const months = getMonthlyTotals(days);
  const busiestMonth = months.reduce((best, month) => (month.count > best.count ? month : best));
  const favoriteWeekday = getFavoriteWeekday(days);
  const languages = getTopLanguages(repos);
  const topRepo = getTopRepo(repos);
  const reposCreated = getReposCreatedIn(repos, year);

  const personality = getPersonality({ total, longestStreak, languages, favoriteWeekday, activeDays });

  return {
    year,
    user: {
      username: user.login,
      name: user.name || user.login,
      avatarUrl: user.avatar_url,
      followers: user.followers,
    },
    days,
    total,
    activeDays,
    longestStreak,
    busiestDay,
    months,
    busiestMonth,
    favoriteWeekday,
    languages,
    topRepo,
    reposCreated,
    personality,
  };
}

// "2026-03-14" -> "March 14"
export function formatDate(isoDate) {
  return toDate(isoDate).toLocaleDateString("en-US", { month: "long", day: "numeric" });
}
