import { motion, useReducedMotion } from "framer-motion";

const COLORS = ["#ff4d6d", "#ffd23f", "#3ee6a1", "#4cc9f0", "#b388ff", "#ff9f1c"];
const PIECE_COUNT = 40;

// Create the pieces once (outside the component) so they do not change on every render
const pieces = Array.from({ length: PIECE_COUNT }, (_, index) => ({
  id: index,
  left: Math.random() * 100, // start position in %
  color: COLORS[index % COLORS.length],
  delay: Math.random() * 0.8,
  duration: 2.2 + Math.random() * 1.8,
  rotate: Math.random() * 720 - 360,
  drift: Math.random() * 80 - 40, // move a little left or right while falling
}));

export default function Confetti() {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          className="confetti-piece"
          style={{ left: `${piece.left}%`, background: piece.color }}
          initial={{ y: -40, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: 820, x: piece.drift, rotate: piece.rotate, opacity: 0.9 }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}
