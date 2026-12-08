/**
 * A mini version of the GitHub contribution graph.
 * Each square is one day. Darker green = more contributions.
 * The squares appear week by week using a CSS animation delay.
 */
function getLevel(count) {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
}

// Split the days into weeks (columns of 7), starting on Sunday like GitHub
function groupIntoWeeks(days) {
  if (days.length === 0) return [];

  const firstWeekday = new Date(`${days[0].date}T00:00:00`).getDay();
  const padded = [...Array(firstWeekday).fill(null), ...days];

  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
}

export default function Heatmap({ days }) {
  const weeks = groupIntoWeeks(days);

  return (
    <div className="heatmap">
      {weeks.map((week, weekIndex) => (
        <div className="heatmap-week" key={weekIndex}>
          {week.map((day, dayIndex) => (
            <span
              key={dayIndex}
              className={day ? `heatmap-cell level-${getLevel(day.count)}` : "heatmap-cell empty"}
              style={{ animationDelay: `${0.8 + weekIndex * 0.025}s` }}
              title={day ? `${day.date}: ${day.count} contributions` : ""}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
