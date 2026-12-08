import { motion } from "framer-motion";
import Slide from "../ui/Slide.jsx";
import FadeIn from "../ui/FadeIn.jsx";

export default function LanguagesSlide({ stats }) {
  const { languages } = stats;
  const topLanguage = languages[0];

  return (
    <Slide background="linear-gradient(160deg, #111827 0%, #312e81 60%, #7c3aed 100%)">
      <FadeIn>
        <p className="slide-label">You spoke fluent</p>
        <h2 className="slide-title highlight">{topLanguage ? topLanguage.name : "Mystery Code"} 🗣️</h2>
      </FadeIn>

      {languages.length === 0 ? (
        <FadeIn delay={0.6}>
          <p className="slide-text">No public repos with a language yet. Time to create one!</p>
        </FadeIn>
      ) : (
        <ul className="language-list">
          {languages.map((language, index) => (
            <motion.li
              className="language-row"
              key={language.name}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.25 }}
            >
              <div className="language-info">
                <span>
                  <span className="language-rank">#{index + 1}</span> {language.name}
                </span>
                <span>{language.percent}%</span>
              </div>
              <div className="language-track">
                <motion.div
                  className="language-fill"
                  style={{ background: language.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${language.percent}%` }}
                  transition={{ duration: 1, delay: 0.9 + index * 0.25, ease: "easeOut" }}
                />
              </div>
            </motion.li>
          ))}
        </ul>
      )}

      <FadeIn delay={2.6}>
        <p className="slide-small">Based on the main language of your own public repos.</p>
      </FadeIn>
    </Slide>
  );
}
