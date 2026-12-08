import { motion } from "framer-motion";
import Slide from "../ui/Slide.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import Confetti from "../ui/Confetti.jsx";

export default function PersonalitySlide({ stats }) {
  const { personality } = stats;

  return (
    <Slide background="linear-gradient(160deg, #2a0a2e 0%, #be185d 55%, #fb7185 100%)">
      <FadeIn>
        <p className="slide-label">Your developer personality is...</p>
      </FadeIn>

      {/* Big reveal: emoji spins in after a dramatic pause */}
      <motion.span
        className="personality-emoji"
        initial={{ scale: 0, rotate: -360 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 10, delay: 1.2 }}
      >
        {personality.emoji}
      </motion.span>

      <FadeIn delay={1.9}>
        <h2 className="slide-title">{personality.title}</h2>
      </FadeIn>

      <FadeIn delay={2.5}>
        <p className="slide-text">{personality.description}</p>
      </FadeIn>

      {/* Confetti appears together with the reveal */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        <Confetti />
      </motion.div>
    </Slide>
  );
}
