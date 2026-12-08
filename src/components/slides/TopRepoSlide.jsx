import { motion } from "framer-motion";
import Slide from "../ui/Slide.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import { useCountUp } from "../../hooks/useCountUp.js";

export default function TopRepoSlide({ stats }) {
  const { topRepo, reposCreated, year } = stats;
  const stars = useCountUp(topRepo ? topRepo.stargazers_count : 0, 1500, 900);

  return (
    <Slide background="linear-gradient(160deg, #1f1300 0%, #a16207 55%, #facc15 100%)">
      <FadeIn>
        <p className="slide-label">Your star repo ⭐</p>
      </FadeIn>

      {topRepo ? (
        <motion.div
          className="repo-card"
          initial={{ opacity: 0, rotateX: 90 }}
          animate={{ opacity: 1, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="repo-name">📦 {topRepo.name}</h3>
          {topRepo.description && <p className="repo-description">{topRepo.description}</p>}

          <div className="repo-stats">
            <span>⭐ {stars}</span>
            <span>🍴 {topRepo.forks_count}</span>
            {topRepo.language && <span>💻 {topRepo.language}</span>}
          </div>
        </motion.div>
      ) : (
        <FadeIn delay={0.4}>
          <p className="slide-text">No repos yet. Your first star repo is waiting to be built!</p>
        </FadeIn>
      )}

      <FadeIn delay={2}>
        <p className="slide-text">
          You also created <strong>{reposCreated}</strong> new {reposCreated === 1 ? "repo" : "repos"} in {year}. 🚀
        </p>
      </FadeIn>
    </Slide>
  );
}
