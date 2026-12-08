import { motion } from "framer-motion";

/**
 * Every slide is wrapped in this component.
 * It gives the slide its background and the enter / exit animation.
 */
export default function Slide({ background, children }) {
  return (
    <motion.section
      className="slide"
      style={{ background }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}
