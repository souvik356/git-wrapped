import Avatar from "./ui/Avatar.jsx";
import { CARD_THEMES } from "../utils/cardThemes.js";

/**
 * The shareable card. It is a normal component, but we pass a "ref"
 * so the SummarySlide can turn this exact element into a PNG image.
 * (Since React 19, "ref" can be received like any other prop.)
 */
export default function SummaryCard({ stats, theme = CARD_THEMES[0], ref }) {
  const { user, year, total, longestStreak, activeDays, busiestMonth, languages, personality } = stats;

  const cardStyle = {
    background: theme.background,
    color: theme.text,
    "--card-panel": theme.panel,
    "--card-personality": theme.personality,
  };

  const statItems = [
    { label: "Contributions", value: total.toLocaleString() },
    { label: "Longest streak", value: `${longestStreak} days` },
    { label: "Active days", value: activeDays },
    { label: "Busiest month", value: busiestMonth.name },
  ];

  return (
    <div className="summary-card" ref={ref} style={cardStyle}>
      <div className="summary-header">
        <Avatar url={user.avatarUrl} name={user.name} size={56} />
        <div>
          <p className="summary-name">{user.name}</p>
          <p className="summary-username">@{user.username}</p>
        </div>
        <span className="summary-year">{year}</span>
      </div>

      <div className="summary-grid">
        {statItems.map((item) => (
          <div className="summary-stat" key={item.label}>
            <p className="summary-stat-value">{item.value}</p>
            <p className="summary-stat-label">{item.label}</p>
          </div>
        ))}
      </div>

      {languages.length > 0 && (
        <div className="summary-languages">
          {languages.slice(0, 3).map((language) => (
            <span className="language-chip" key={language.name}>
              <span className="language-dot" style={{ background: language.color }} />
              {language.name}
            </span>
          ))}
        </div>
      )}

      <div className="summary-personality">
        <span>{personality.emoji}</span> {personality.title}
      </div>

      <p className="summary-footer">🎁 GitHub Wrapped {year}</p>
    </div>
  );
}
