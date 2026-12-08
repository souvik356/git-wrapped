# Contributing to GitHub Wrapped 🎁

Thank you for wanting to help! This project is built to be friendly for beginners, so do not worry if this is your first open source contribution.

## Steps to Contribute

1. **Find an issue.** Look for issues labelled `good first issue`. Comment "I would like to work on this" so others know.
2. **Fork** this repository (button at the top right of the GitHub page).
3. **Clone your fork** and install:
   ```bash
   git clone https://github.com/<your-username>/github-wrapped.git
   cd github-wrapped
   npm install
   ```
4. **Create a branch** with a clear name:
   ```bash
   git checkout -b add-night-owl-personality
   ```
5. **Make your change** and test it with `npm run dev`. Type `demo` as the username to test without the API.
6. **Check the build** still works:
   ```bash
   npm run build
   ```
7. **Commit and push:**
   ```bash
   git add .
   git commit -m "Add Night Owl personality"
   git push origin add-night-owl-personality
   ```
8. **Open a Pull Request** from your fork. Describe what you changed and add a screenshot if it is visual.

## Code Style

- One component per file. Name files the same as the component (`StreakSlide.jsx`).
- Keep calculations in `utils/stats.js` as **pure functions**. Components should only display data.
- Keep all `fetch()` calls inside `api/github.js`.
- Write comments that explain **why**, not only what.
- Prefer clear names over short names (`longestStreak`, not `ls`).

## Adding a New Slide

1. Create `src/components/slides/MySlide.jsx`. Copy an existing slide to start.
2. Wrap your content in `<Slide background="...">` and use `<FadeIn delay={...}>` for reveals.
3. If you need a new number, add a function in `utils/stats.js` and return it from `buildWrappedStats()`.
4. Add your slide to the `SLIDES` array in `StoryViewer.jsx`.

Be kind and respectful in all discussions. Happy coding! 💜
