import { useState } from "react";
import { fetchGitHubData } from "../api/github.js";
import { createDemoData } from "../data/demoData.js";
import { buildWrappedStats } from "../utils/stats.js";

const YEAR = new Date().getFullYear();
const MIN_LOADING_TIME = 2500; // keep the loading animation on screen long enough to enjoy

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * A custom hook that holds the app's state:
 *   status : "idle" | "loading" | "ready" | "error"
 *   stats  : the calculated Wrapped stats (when ready)
 *   error  : a friendly error message (when something fails)
 */
export function useWrapped() {
  const [status, setStatus] = useState("idle");
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  async function loadWrapped(username) {
    setStatus("loading");
    setError("");

    try {
      const isDemo = username.toLowerCase() === "demo";

      // Run the fetch and the minimum wait at the same time
      const [rawData] = await Promise.all([
        isDemo ? createDemoData(YEAR) : fetchGitHubData(username, YEAR),
        wait(MIN_LOADING_TIME),
      ]);

      setStats(buildWrappedStats(rawData, YEAR));
      setStatus("ready");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  function reset() {
    setStats(null);
    setError("");
    setStatus("idle");
  }

  return { status, stats, error, loadWrapped, reset };
}
