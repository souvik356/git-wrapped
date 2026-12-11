import { describe, expect, it } from "vitest";
import {
  buildWrappedStats,
  formatDate,
  getBusiestDay,
  getFavoriteWeekday,
  getLongestStreak,
  getMonthlyTotals,
  getPersonality,
  getTopLanguages,
  getTopRepo,
  getTotalContributions,
} from "./stats.js";

const day = (date, count) => ({ date, count });

describe("getLongestStreak", () => {
  it("returns 0 for an empty year", () => {
    expect(getLongestStreak([])).toBe(0);
  });

  it("returns 0 when there are no contributions", () => {
    expect(getLongestStreak([day("2026-01-01", 0), day("2026-01-02", 0)])).toBe(0);
  });

  it("finds the longest run even when a zero day breaks it", () => {
    const days = [
      day("2026-01-01", 2),
      day("2026-01-02", 1),
      day("2026-01-03", 0),
      day("2026-01-04", 3),
    ];
    expect(getLongestStreak(days)).toBe(2);
  });

  it("spans months without resetting", () => {
    const days = [
      day("2026-01-29", 1),
      day("2026-01-30", 1),
      day("2026-01-31", 1),
      day("2026-02-01", 1),
      day("2026-02-02", 0),
    ];
    expect(getLongestStreak(days)).toBe(4);
  });
});

describe("getMonthlyTotals", () => {
  it("always returns 12 months, Jan to Dec", () => {
    const totals = getMonthlyTotals([]);
    expect(totals).toHaveLength(12);
    expect(totals[0]).toEqual({ name: "Jan", count: 0 });
    expect(totals[11].name).toBe("Dec");
  });

  it("sums contributions into the right month", () => {
    const totals = getMonthlyTotals([day("2026-03-14", 5), day("2026-12-01", 2), day("2026-12-25", 3)]);
    expect(totals[2]).toEqual({ name: "Mar", count: 5 });
    expect(totals[11]).toEqual({ name: "Dec", count: 5 });
  });
});

describe("getFavoriteWeekday", () => {
  it("returns the weekday with the most contributions", () => {
    const days = [
      day("2026-01-05", 1), // Monday
      day("2026-01-06", 1), // Tuesday
      day("2026-01-12", 2), // Monday
    ];
    const favorite = getFavoriteWeekday(days);
    expect(favorite.name).toBe("Monday");
    expect(favorite.count).toBe(3);
  });

  it("returns an empty Sunday entry for an empty year", () => {
    expect(getFavoriteWeekday([])).toEqual({ name: "Sunday", count: 0 });
  });
});

describe("getTopLanguages", () => {
  const repos = [
    { fork: false, language: "JavaScript", stargazers_count: 0, created_at: "2025-01-01" },
    { fork: false, language: "JavaScript", stargazers_count: 0, created_at: "2025-01-01" },
    { fork: false, language: "Python", stargazers_count: 0, created_at: "2025-01-01" },
    { fork: false, language: null, stargazers_count: 0, created_at: "2025-01-01" },
    { fork: true, language: "Rust", stargazers_count: 0, created_at: "2025-01-01" },
  ];

  it("skips forks and repos without a language", () => {
    const languages = getTopLanguages(repos);
    expect(languages.map((language) => language.name)).toEqual(["JavaScript", "Python"]);
  });

  it("computes rounded percentages over the counted repos", () => {
    const [first, second] = getTopLanguages(repos);
    expect(first).toMatchObject({ name: "JavaScript", count: 2, percent: 67 });
    expect(second).toMatchObject({ name: "Python", count: 1, percent: 33 });
  });

  it("sorts by count and respects the limit", () => {
    const many = [
      { fork: false, language: "Go", stargazers_count: 0, created_at: "2025-01-01" },
      { fork: false, language: "TypeScript", stargazers_count: 0, created_at: "2025-01-01" },
      { fork: false, language: "JavaScript", stargazers_count: 0, created_at: "2025-01-01" },
    ];
    const languages = getTopLanguages(many, 2);
    expect(languages).toHaveLength(2);
  });

  it("attaches a GitHub colour to every language", () => {
    const languages = getTopLanguages(repos);
    expect(languages[0].color).toBe("#f1e05a");
    expect(languages[1].color).toBe("#3572A5");
  });

  it("returns an empty list when nothing counts", () => {
    expect(getTopLanguages([])).toEqual([]);
    expect(getTopLanguages([{ fork: true, language: "Rust" }])).toEqual([]);
  });
});

describe("getPersonality", () => {
  const base = {
    total: 100,
    longestStreak: 5,
    languages: [{ name: "JavaScript" }],
    favoriteWeekday: { name: "Monday", count: 1 },
    activeDays: 50,
  };

  it("picks the commit machine above a thousand contributions", () => {
    expect(getPersonality({ ...base, total: 1000 }).title).toBe("The Commit Machine");
  });

  it("picks the streaker for a month-long streak", () => {
    expect(getPersonality({ ...base, longestStreak: 30 }).title).toBe("The Unstoppable Streaker");
  });

  it("picks the polyglot for five or more languages", () => {
    const languages = Array.from({ length: 5 }, (_, index) => ({ name: `Lang ${index}` }));
    expect(getPersonality({ ...base, languages }).title).toBe("The Polyglot Explorer");
  });

  it("picks the weekend warrior for a weekend favourite", () => {
    expect(getPersonality({ ...base, favoriteWeekday: { name: "Saturday", count: 1 } }).title).toBe("The Weekend Warrior");
  });

  it("picks the sleeping giant below 30 active days", () => {
    expect(getPersonality({ ...base, activeDays: 29 }).title).toBe("The Sleeping Giant");
  });

  it("falls back to the steady builder", () => {
    expect(getPersonality(base).title).toBe("The Steady Builder");
  });
});

describe("buildWrappedStats", () => {
  it("only counts days of the requested year and wires the summaries", () => {
    const stats = buildWrappedStats(
      {
        user: { login: "ada", name: null, avatar_url: "https://x/ada.png", followers: 3 },
        repos: [
          { fork: false, language: "Go", stargazers_count: 5, created_at: "2026-03-01" },
          { fork: false, language: "Go", stargazers_count: 1, created_at: "2025-03-01" },
        ],
        contributions: [day("2026-01-05", 3), day("2025-12-31", 99)],
      },
      2026,
    );
    expect(stats.total).toBe(3);
    expect(stats.activeDays).toBe(1);
    expect(stats.user).toEqual({ username: "ada", name: "ada", avatarUrl: "https://x/ada.png", followers: 3 });
    expect(stats.topRepo.stargazers_count).toBe(5);
    expect(stats.reposCreated).toBe(1);
    expect(stats.personality.title).toBe("The Sleeping Giant");
  });
});

describe("formatDate", () => {
  it("renders a human readable date", () => {
    expect(formatDate("2026-03-14")).toBe("March 14");
  });
});

describe("getBusiestDay and getTotalContributions", () => {
  it("sum and find the busiest day", () => {
    const days = [day("2026-01-01", 2), day("2026-01-02", 7)];
    expect(getTotalContributions(days)).toBe(9);
    expect(getBusiestDay(days)).toEqual(days[1]);
    expect(getBusiestDay([])).toEqual({ date: "", count: 0 });
  });
});
