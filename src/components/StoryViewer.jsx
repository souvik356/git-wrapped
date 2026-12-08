import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import IntroSlide from "./slides/IntroSlide.jsx";
import ContributionsSlide from "./slides/ContributionsSlide.jsx";
import MonthsSlide from "./slides/MonthsSlide.jsx";
import StreakSlide from "./slides/StreakSlide.jsx";
import LanguagesSlide from "./slides/LanguagesSlide.jsx";
import TopRepoSlide from "./slides/TopRepoSlide.jsx";
import PersonalitySlide from "./slides/PersonalitySlide.jsx";
import SummarySlide from "./slides/SummarySlide.jsx";
import { music } from "../utils/music.js";

// The order of the story. Want a new slide? Create it and add it here!
const SLIDES = [
  IntroSlide,
  ContributionsSlide,
  MonthsSlide,
  StreakSlide,
  LanguagesSlide,
  TopRepoSlide,
  PersonalitySlide,
  SummarySlide,
];

const SLIDE_DURATION = 7000; // milliseconds each slide stays on screen
const MUTE_KEY = "github-wrapped-muted";

export default function StoryViewer({ stats, onRestart }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pressStartTime = useRef(0);
  const [isMuted, setIsMuted] = useState(() => localStorage.getItem(MUTE_KEY) === "true");

  // Background music plays while the story is open
  useEffect(() => {
    music.play();
    return () => music.stop();
  }, []);

  useEffect(() => {
    music.setMuted(isMuted);
    localStorage.setItem(MUTE_KEY, String(isMuted));
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    music.unlock(); // in case the browser still blocks sound, this click allows it
    setIsMuted((muted) => !muted);
  }, []);

  const isLastSlide = currentIndex === SLIDES.length - 1;
  const CurrentSlide = SLIDES[currentIndex];

  const goNext = useCallback(() => {
    setCurrentIndex((index) => Math.min(index + 1, SLIDES.length - 1));
  }, []);

  const goPrevious = useCallback(() => {
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }, []);

  // Auto play: the active progress bar is a CSS animation.
  // When it finishes filling up, we move to the next slide.
  // (Pausing the CSS animation therefore also pauses the story.)
  function handleProgressEnd() {
    if (!isLastSlide) goNext();
  }

  // Press and hold = pause, like Instagram stories
  function handlePressStart() {
    pressStartTime.current = Date.now();
    setIsPaused(true);
  }

  function handlePressEnd() {
    setIsPaused(false);
  }

  // Keyboard support: arrow keys and space
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "ArrowRight" || event.key === " ") goNext();
      if (event.key === "ArrowLeft") goPrevious();
      if (event.key === "m" || event.key === "M") toggleMute();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrevious, toggleMute]);

  // Tap on the left third of the screen = back, anywhere else = next
  function handleTap(event) {
    if (isLastSlide) return; // last slide has its own buttons
    const wasLongPress = Date.now() - pressStartTime.current > 300;
    if (wasLongPress) return; // a long press only pauses, it should not skip
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const tapX = event.clientX - left;
    if (tapX < width / 3) goPrevious();
    else goNext();
  }

  return (
    <motion.div
      className="story"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      {/* Progress bars at the top, one per slide */}
      <div className="progress-bars">
        {SLIDES.map((_, index) => (
          <div className="progress-track" key={index}>
            <div
              // the "key" restarts the CSS animation when the slide changes
              key={index === currentIndex ? `active-${currentIndex}` : index}
              className={
                index < currentIndex
                  ? "progress-fill done"
                  : index === currentIndex
                    ? `progress-fill active ${isLastSlide ? "done" : ""}`
                    : "progress-fill"
              }
              style={{
                animationDuration: `${SLIDE_DURATION}ms`,
                animationPlayState: isPaused ? "paused" : "running",
              }}
              onAnimationEnd={index === currentIndex ? handleProgressEnd : undefined}
            />
          </div>
        ))}
      </div>

      <button
        className="sound-button"
        onClick={toggleMute}
        aria-label={isMuted ? "Turn music on" : "Turn music off"}
        title={isMuted ? "Music off (M)" : "Music on (M)"}
      >
        {isMuted ? "🔇" : "🔊"}
      </button>

      <button className="close-button" onClick={onRestart} aria-label="Close story">
        ✕
      </button>

      <div
        className="story-stage"
        onClick={handleTap}
        onPointerDown={handlePressStart}
        onPointerUp={handlePressEnd}
        onPointerLeave={handlePressEnd}
      >
        <AnimatePresence mode="wait">
          <CurrentSlide key={currentIndex} stats={stats} onRestart={onRestart} />
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
