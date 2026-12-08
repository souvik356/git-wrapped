import { motion } from "framer-motion";

/**
 * Slides content up from below while fading in.
 * Use "delay" (in seconds) to reveal things one after another:
 *   <FadeIn delay={0.2}>First</FadeIn>
 *   <FadeIn delay={0.8}>Then this</FadeIn>
 */
export default function FadeIn({ delay = 0, children, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
