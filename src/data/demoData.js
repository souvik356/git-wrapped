/**
 * Sample data so you can try the app without hitting the GitHub API.
 * Type "demo" as the username on the search page to use it.
 * It is also handy when you hit the rate limit while developing.
 */

// A tiny "random" generator that always gives the same numbers.
// That way the demo looks the same every time you open it.
function createRandom(seed) {
  return function random() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function createDemoContributions(year) {
  const random = createRandom(42);
  const contributions = [];
  const date = new Date(year, 0, 1);

  while (date.getFullYear() === year) {
    const month = date.getMonth();
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;

    // Make some months busier than others so the chart looks interesting
    const busyMonth = month === 2 || month === 6 || month === 9;
    const chanceOfCoding = busyMonth ? 0.92 : isWeekend ? 0.45 : 0.7;

    let count = 0;
    if (random() < chanceOfCoding) {
      count = Math.ceil(random() * (busyMonth ? 14 : 7));
    }

    const isoDate = [
      date.getFullYear(),
      String(month + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    contributions.push({ date: isoDate, count });
    date.setDate(date.getDate() + 1);
  }

  return contributions;
}

export function createDemoData(year) {
  return {
    user: {
      login: "demo-dev",
      name: "Demo Developer",
      avatar_url: "",
      followers: 128,
      public_repos: 24,
    },
    repos: [
      { name: "pixel-portfolio", description: "A terminal style portfolio website", language: "JavaScript", stargazers_count: 86, forks_count: 12, fork: false, created_at: `${year}-03-10T10:00:00Z` },
      { name: "weather-now", description: "Minimal weather app with React", language: "JavaScript", stargazers_count: 34, forks_count: 5, fork: false, created_at: `${year}-07-02T10:00:00Z` },
      { name: "dsa-in-python", description: "Daily DSA practice", language: "Python", stargazers_count: 21, forks_count: 9, fork: false, created_at: `${year}-01-15T10:00:00Z` },
      { name: "type-safe-api", description: "Express API written in TypeScript", language: "TypeScript", stargazers_count: 15, forks_count: 2, fork: false, created_at: `${year}-10-05T10:00:00Z` },
      { name: "css-art", description: "Drawings made only with CSS", language: "CSS", stargazers_count: 9, forks_count: 1, fork: false, created_at: `${year - 1}-05-20T10:00:00Z` },
      { name: "landing-pages", description: "Practice landing pages", language: "HTML", stargazers_count: 4, forks_count: 0, fork: false, created_at: `${year - 1}-11-01T10:00:00Z` },
      { name: "java-basics", description: "Core Java notes and programs", language: "Java", stargazers_count: 3, forks_count: 0, fork: false, created_at: `${year}-11-20T10:00:00Z` },
      { name: "todo-app", description: "Classic todo app", language: "JavaScript", stargazers_count: 2, forks_count: 0, fork: false, created_at: `${year - 1}-02-14T10:00:00Z` },
      { name: "react", description: "Forked to learn", language: "JavaScript", stargazers_count: 0, forks_count: 0, fork: true, created_at: `${year}-04-01T10:00:00Z` },
    ],
    contributions: createDemoContributions(year),
  };
}
