import { useState } from "react";
import { motion } from "framer-motion";

const YEAR = new Date().getFullYear();

export default function SearchPage({ onSearch, error }) {
  const [username, setUsername] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    const trimmed = username.trim();
    if (trimmed) onSearch(trimmed);
  }

  return (
    <motion.div
      className="search-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
    >
      {/* Floating blurred blobs in the background */}
      <div className="blob blob-pink" />
      <div className="blob blob-blue" />

      <motion.span
        className="search-gift"
        animate={{ rotate: [0, -10, 10, -6, 0], y: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5 }}
      >
        🎁
      </motion.span>

      <h1 className="search-title">
        GitHub <span className="gradient-text">Wrapped</span> {YEAR}
      </h1>
      <p className="search-subtitle">Your year of code, told as a story.</p>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-input"
          type="text"
          placeholder="Enter a GitHub username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          autoFocus
        />
        <motion.button
          className="search-button"
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Unwrap ✨
        </motion.button>
      </form>

      {error && <p className="search-error">⚠️ {error}</p>}

      <p className="search-hint">
        No account handy? Type <button className="link-button" onClick={() => onSearch("demo")}>demo</button> to see a sample.
      </p>
    </motion.div>
  );
}
