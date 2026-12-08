import { AnimatePresence } from "framer-motion";
import { useWrapped } from "./hooks/useWrapped.js";
import SearchPage from "./components/SearchPage.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import StoryViewer from "./components/StoryViewer.jsx";

/**
 * The whole app has only three screens:
 *   1. SearchPage    : type a GitHub username
 *   2. LoadingScreen : while we fetch data from GitHub
 *   3. StoryViewer   : the animated "Wrapped" story
 *
 * The useWrapped hook decides which screen to show using "status".
 */
export default function App() {
  const { status, stats, error, loadWrapped, reset } = useWrapped();

  return (
    <main className="app">
      <AnimatePresence mode="wait">
        {status === "loading" && <LoadingScreen key="loading" />}

        {status === "ready" && (
          <StoryViewer key="story" stats={stats} onRestart={reset} />
        )}

        {(status === "idle" || status === "error") && (
          <SearchPage key="search" onSearch={loadWrapped} error={error} />
        )}
      </AnimatePresence>
    </main>
  );
}
