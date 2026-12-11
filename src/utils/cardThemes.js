// Colour themes for the shareable summary card. The first one is the default.
export const CARD_THEMES = [
  {
    id: "midnight",
    name: "Midnight",
    background: "linear-gradient(150deg, #ff4d8d 0%, #7c3aed 50%, #4cc9f0 100%)",
    text: "#ffffff",
    panel: "rgba(0, 0, 0, 0.25)",
    personality: "rgba(255, 255, 255, 0.2)",
  },
  {
    id: "sunset",
    name: "Sunset",
    background: "linear-gradient(150deg, #ff9a44 0%, #ff4d6d 55%, #8e2de2 100%)",
    text: "#ffffff",
    panel: "rgba(40, 0, 20, 0.28)",
    personality: "rgba(255, 255, 255, 0.22)",
  },
  {
    id: "forest",
    name: "Forest",
    background: "linear-gradient(150deg, #0b3d2e 0%, #166534 55%, #84cc16 100%)",
    text: "#f0fdf4",
    panel: "rgba(0, 0, 0, 0.3)",
    personality: "rgba(255, 255, 255, 0.18)",
  },
  {
    id: "neon",
    name: "Neon",
    background: "linear-gradient(150deg, #09090f 0%, #3a0ca3 55%, #00f5d4 100%)",
    text: "#ffffff",
    panel: "rgba(0, 0, 0, 0.35)",
    personality: "rgba(0, 245, 212, 0.2)",
  },
  {
    id: "light",
    name: "Light",
    background: "linear-gradient(150deg, #f8fafc 0%, #e2e8f0 50%, #c7d2fe 100%)",
    text: "#0f172a",
    panel: "rgba(255, 255, 255, 0.65)",
    personality: "rgba(15, 23, 42, 0.08)",
  },
];

export function getCardTheme(id) {
  return CARD_THEMES.find((theme) => theme.id === id) ?? CARD_THEMES[0];
}
