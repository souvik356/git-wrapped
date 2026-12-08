import { motion } from "framer-motion";
import Slide from "../ui/Slide.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import { useCountUp } from "../../hooks/useCountUp.js";
import { formatDate } from "../../utils/stats.js";

export default function StreakSlide({ stats }) {
  const { longestStreak, busiestDay, favoriteWeekday } = stats;
  const streak = useCountUp(longestStreak, 1400);

  return (
    <Slide background="linear-gradient(160deg, #2b0a0a 0%, #9a3412 55%, #f59e0b 100%)">
      {/* The fire emoji keeps "breathing" */}
      <motion.span
        className="big-emoji"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        🔥
      </motion.span>

      <FadeIn>
        <p className="slide-label">Your longest streak</p>
      </FadeIn>

      <p className="big-number">
        {streak} <span className="big-number-unit">days</span>
      </p>

      <div className="fact-list">
        {busiestDay.count > 0 && (
          <FadeIn delay={1.6} className="fact-card">
            <span className="fact-emoji">⚡</span>
            <p>
              Your biggest day was <strong>{formatDate(busiestDay.date)}</strong> with{" "}
              <strong>{busiestDay.count}</strong> contributions.
            </p>
          </FadeIn>
        )}

        <FadeIn delay={2.3} className="fact-card">
          <span className="fact-emoji">📆</span>
          <p>
            You code the most on <strong>{favoriteWeekday.name}s</strong>.
          </p>
        </FadeIn>
      </div>
    </Slide>
  );
}
