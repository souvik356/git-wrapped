import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MESSAGES = [
  "Counting your commits...",
  "Judging your variable names...",
  "Finding your longest streak...",
  "Wrapping it all up...",
];

export default function LoadingScreen() {
  const [messageIndex, setMessageIndex] = useState(0);

  // Change the message every 700ms
  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessageIndex((index) => (index + 1) % MESSAGES.length);
    }, 700);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
    >
      {/* Three bouncing squares, like contribution cells */}
      <div className="loading-cells">
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            className="loading-cell"
            animate={{ y: [0, -18, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: index * 0.15 }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={messageIndex}
          className="loading-text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {MESSAGES[messageIndex]}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}
