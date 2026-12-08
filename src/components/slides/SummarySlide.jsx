import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { toPng } from "html-to-image";
import Slide from "../ui/Slide.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import SummaryCard from "../SummaryCard.jsx";

export default function SummarySlide({ stats, onRestart }) {
  const cardRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);

  async function handleDownload() {
    setIsDownloading(true);
    try {
      // Turn the card (a normal HTML element) into a PNG image
      const imageUrl = await toPng(cardRef.current, { pixelRatio: 2, cacheBust: true });

      // Create a temporary link and click it to start the download
      const link = document.createElement("a");
      link.href = imageUrl;
      link.download = `github-wrapped-${stats.user.username}-${stats.year}.png`;
      link.click();
    } catch (error) {
      console.error("Could not create the image:", error);
      alert("Sorry, the image could not be created. Try taking a screenshot instead.");
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <Slide background="linear-gradient(160deg, #0b0b14 0%, #1e1b4b 60%, #4338ca 100%)">
      <FadeIn>
        <p className="slide-label">That's a wrap! 🎬</p>
      </FadeIn>

      <motion.div
        initial={{ opacity: 0, y: 60, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 12, delay: 0.3 }}
      >
        <SummaryCard ref={cardRef} stats={stats} />
      </motion.div>

      <FadeIn delay={1} className="summary-actions">
        <motion.button
          className="primary-button"
          onClick={handleDownload}
          disabled={isDownloading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isDownloading ? "Creating image..." : "⬇️ Download card"}
        </motion.button>
        <button className="secondary-button" onClick={onRestart}>
          Try another user
        </button>
      </FadeIn>
    </Slide>
  );
}
