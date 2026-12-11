import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { toPng } from "html-to-image";
import Slide from "../ui/Slide.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import SummaryCard from "../SummaryCard.jsx";
import { CARD_THEMES } from "../../utils/cardThemes.js";

// Phones can share image files straight into social apps.
// (Desktops support sharing too, but their share menus usually have no target app.)
function canShareFiles() {
  if (!window.matchMedia("(pointer: coarse)").matches) return false;
  try {
    const testFile = new File([""], "test.png", { type: "image/png" });
    return Boolean(navigator.canShare && navigator.canShare({ files: [testFile] }));
  } catch {
    return false;
  }
}

function buildCaption(stats) {
  const { year, total, longestStreak, languages, personality } = stats;
  const appUrl = window.location.origin + window.location.pathname;
  const lines = [
    `🎁 My GitHub Wrapped ${year} is here!`,
    "",
    `📊 ${total.toLocaleString()} contributions`,
    `🔥 ${longestStreak}-day longest streak`,
  ];
  if (languages.length > 0) lines.push(`💻 Top language: ${languages[0].name}`);
  lines.push(
    `${personality.emoji} ${personality.title}`,
    "",
    `See your own year in code: ${appUrl}`,
    "",
    "#GitHubWrapped #Developers #OpenSource",
  );
  return lines.join("\n");
}

// Each network needs a different composer URL and follow-up hint.
const SHARE_PLATFORMS = {
  linkedin: {
    label: "LinkedIn",
    composerUrl: (caption) =>
      `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(caption)}`,
    hint: "Card downloaded and caption copied. Attach the image to your LinkedIn post! 📎",
  },
  x: {
    label: "X",
    composerUrl: (caption) =>
      `https://x.com/intent/post?text=${encodeURIComponent(caption)}`,
    hint: "Card downloaded and caption copied. Attach the image to your X post! 📎",
  },
};

export default function SummarySlide({ stats, onRestart }) {
  const cardRef = useRef(null);
  const [busyAction, setBusyAction] = useState(null); // "download" | "share-..." | null
  const [shareHint, setShareHint] = useState("");
  const [theme, setTheme] = useState(CARD_THEMES[0]);

  const fileName = `github-wrapped-${stats.user.username}-${stats.year}.png`;

  // Turn the card (a normal HTML element) into a PNG image
  function createImage() {
    return toPng(cardRef.current, { pixelRatio: 2, cacheBust: true });
  }

  function downloadImage(imageUrl) {
    // Create a temporary link and click it to start the download
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = fileName;
    link.click();
  }

  async function handleDownload() {
    setBusyAction("download");
    try {
      downloadImage(await createImage());
    } catch (error) {
      console.error("Could not create the image:", error);
      alert("Sorry, the image could not be created. Try taking a screenshot instead.");
    } finally {
      setBusyAction(null);
    }
  }

  async function handleShare(platform) {
    const { label, composerUrl, hint } = SHARE_PLATFORMS[platform];
    const caption = buildCaption(stats);
    const useNativeShare = canShareFiles();

    // Open the tab right away, during the click, so popup blockers allow it
    const shareTab = useNativeShare ? null : window.open("", "_blank");

    setBusyAction(`share-${platform}`);
    setShareHint("");
    try {
      const imageUrl = await createImage();

      if (useNativeShare) {
        // Phone: the share sheet sends the image and caption to the app
        const blob = await (await fetch(imageUrl)).blob();
        const file = new File([blob], fileName, { type: "image/png" });
        await navigator.share({ files: [file], title: `GitHub Wrapped ${stats.year}`, text: caption });
        return;
      }

      // Desktop: the network cannot receive an image from a link, so we download
      // the card, copy the caption and open the post composer with it filled in
      downloadImage(imageUrl);
      await navigator.clipboard?.writeText(caption).catch(() => {});
      const shareUrl = composerUrl(caption);
      if (shareTab) shareTab.location.href = shareUrl;
      else window.open(shareUrl, "_blank");

      setShareHint(hint);
    } catch (error) {
      if (error.name === "AbortError") return; // user closed the share sheet
      shareTab?.close();
      console.error(`Could not share to ${label}:`, error);
      alert("Sorry, sharing failed. Try downloading the card and posting it yourself.");
    } finally {
      setBusyAction(null);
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
        <SummaryCard ref={cardRef} stats={stats} theme={theme} />
      </motion.div>

      <FadeIn delay={1} className="summary-actions">
        <div className="theme-picker" role="group" aria-label="Card colour theme">
          {CARD_THEMES.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`theme-dot${option.id === theme.id ? " active" : ""}`}
              style={{ background: option.background }}
              onClick={() => setTheme(option)}
              disabled={busyAction !== null}
              aria-label={`${option.name} theme`}
              aria-pressed={option.id === theme.id}
              title={option.name}
            />
          ))}
        </div>
        <div className="share-row">
          <motion.button
            className="primary-button"
            onClick={handleDownload}
            disabled={busyAction !== null}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {busyAction === "download" ? "Creating..." : "⬇️ Download"}
          </motion.button>
          <motion.button
            className="linkedin-button"
            onClick={() => handleShare("linkedin")}
            disabled={busyAction !== null}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {busyAction === "share-linkedin" ? "Preparing..." : "Share on LinkedIn"}
          </motion.button>
          <motion.button
            className="x-button"
            onClick={() => handleShare("x")}
            disabled={busyAction !== null}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {busyAction === "share-x" ? "Preparing..." : "Share on X"}
          </motion.button>
        </div>
        {shareHint && <p className="share-hint">{shareHint}</p>}
        <button className="secondary-button" onClick={onRestart}>
          Try another user
        </button>
      </FadeIn>
    </Slide>
  );
}
