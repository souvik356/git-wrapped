import { motion } from "framer-motion";
import Slide from "../ui/Slide.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import Avatar from "../ui/Avatar.jsx";

export default function IntroSlide({ stats }) {
  const { user, year } = stats;

  return (
    <Slide background="linear-gradient(160deg, #1a1040 0%, #4a1d96 55%, #c026d3 100%)">
      {/* The avatar "pops" in with a spring animation */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.2 }}
      >
        <Avatar url={user.avatarUrl} name={user.name} size={120} />
      </motion.div>

      <FadeIn delay={0.7}>
        <h2 className="slide-title">Hey {user.name}! 👋</h2>
      </FadeIn>

      <FadeIn delay={1.4}>
        <p className="slide-text">
          {year} was quite a year.
          <br />
          Let's look back at your code journey.
        </p>
      </FadeIn>

      <FadeIn delay={2.4}>
        <p className="slide-hint">Tap to continue →</p>
      </FadeIn>
    </Slide>
  );
}
