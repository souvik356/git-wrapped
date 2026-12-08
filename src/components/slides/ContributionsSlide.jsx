import Slide from "../ui/Slide.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import Heatmap from "../ui/Heatmap.jsx";
import { useCountUp } from "../../hooks/useCountUp.js";

export default function ContributionsSlide({ stats }) {
  const total = useCountUp(stats.total);

  return (
    <Slide background="linear-gradient(160deg, #04261a 0%, #065f46 60%, #10b981 100%)">
      <FadeIn>
        <p className="slide-label">This year you made</p>
      </FadeIn>

      <p className="big-number">{total.toLocaleString()}</p>

      <FadeIn delay={0.4}>
        <p className="slide-label">contributions</p>
      </FadeIn>

      <Heatmap days={stats.days} />

      <FadeIn delay={2.2}>
        <p className="slide-text">
          You showed up on <strong>{stats.activeDays}</strong> different days. 💪
        </p>
      </FadeIn>
    </Slide>
  );
}
