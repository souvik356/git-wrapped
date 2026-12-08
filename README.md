# 🎁 GitHub Wrapped

Your year on GitHub, told as an animated story. Like Spotify Wrapped, but for developers.

Type any GitHub username and watch your year unfold: total contributions, busiest month, longest streak, top languages, your star repo and your developer personality. At the end you get a shareable card you can download as an image.

> 💡 Type `demo` as the username to try it without using the GitHub API.

![GitHub Wrapped preview](docs/preview.png)

<!-- Tip: replace this with a GIF recording of the app. It is the single best thing you can do for your README! -->

## ✨ Features

- 📖 Instagram style story with progress bars (tap right for next, tap left for back, hold to pause)
- 🔢 Animated count up numbers
- 🟩 Mini contribution heatmap that fills in week by week
- 📊 Animated monthly bar chart and language bars
- 🎉 Personality reveal with confetti
- 🖼️ Download your summary card as a PNG
- ⌨️ Keyboard support (← → and Space)
- 🧪 Demo mode with sample data

## 🛠️ Tech Stack

| Tool | Why we use it |
| --- | --- |
| [React](https://react.dev) | Building the UI from small components |
| [Vite](https://vite.dev) | Fast dev server and build tool |
| [Framer Motion](https://motion.dev) | All the animations |
| [html-to-image](https://github.com/bubkoo/html-to-image) | Turning the summary card into a PNG |
| [GitHub REST API](https://docs.github.com/en/rest) | Profile and repository data |
| [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api) | Daily contribution counts (no token needed) |

No backend, no database, no API keys. Everything runs in the browser.

## 🚀 Getting Started

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/<your-username>/github-wrapped.git
cd github-wrapped
npm install
npm run dev
```

Open the link shown in the terminal (usually http://localhost:5173).

## 📁 Project Structure

```
src/
├── api/
│   └── github.js            # every fetch() call lives here
├── data/
│   └── demoData.js          # sample data for "demo" mode
├── hooks/
│   ├── useWrapped.js        # app state: idle, loading, ready, error
│   └── useCountUp.js        # animates a number from 0 to a target
├── utils/
│   ├── stats.js             # pure functions that calculate the stats
│   └── languageColors.js    # GitHub's colour for each language
├── components/
│   ├── SearchPage.jsx       # screen 1: enter a username
│   ├── LoadingScreen.jsx    # screen 2: fun loading messages
│   ├── StoryViewer.jsx      # screen 3: plays the slides in order
│   ├── SummaryCard.jsx      # the shareable card
│   ├── slides/              # one file per slide
│   └── ui/                  # small reusable pieces (Slide, FadeIn, Avatar, Heatmap, Confetti)
├── styles/
│   ├── global.css           # colours, fonts, search and loading screens
│   └── slides.css           # story viewer and all slides
├── App.jsx                  # picks which screen to show
└── main.jsx                 # entry point
```

## 🧠 How It Works

1. **SearchPage** sends the username to the `useWrapped` hook.
2. **useWrapped** calls `fetchGitHubData()` from `api/github.js`. It fetches the profile, repos and contributions **in parallel** with `Promise.all`.
3. The raw data goes into `buildWrappedStats()` in `utils/stats.js`. These are small, pure functions (for example `getLongestStreak`, `getTopLanguages`) that are easy to read and test.
4. **StoryViewer** shows the slides one by one. Each slide gets the same `stats` object as a prop.
5. The active progress bar is a CSS animation. When it finishes (`onAnimationEnd`), the story moves to the next slide. That is why holding to pause also pauses the story.

## ⚠️ Limits to Know

- Without a token, the GitHub API allows **60 requests per hour** per IP address. Each search uses 2 GitHub requests. Use `demo` while developing.
- Top languages are based on the main language of your **own public repos** (forks are skipped), and only the first 100 repos are read.
- Contribution counts come from the public contribution calendar, so private contributions only appear if you enabled them on your GitHub profile.

## 🌐 Deploy to GitHub Pages

This repo includes a workflow at `.github/workflows/deploy.yml`.

1. Push the project to GitHub.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. Your site will be live at `https://<your-username>.github.io/github-wrapped/`.

## 🤝 Contributing

Contributions are very welcome, especially from first timers! Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started. Some ideas:

- 🎭 Add a new developer personality in `getPersonality()`
- 🖼️ Add a new slide (for example "followers gained" or "most used commit word")
- 🎨 Add new colour themes for the summary card
- 📅 Let users pick a previous year
- 🔗 Add a "Share on LinkedIn / X" button
- 🌙 Add sound effects or background music (with a mute button!)

## 📄 License

[MIT](LICENSE) © Souvik Roy
