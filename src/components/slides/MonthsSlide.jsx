import { motion } from "framer-motion";
import Slide from "../ui/Slide.jsx";
import FadeIn from "../ui/FadeIn.jsx";

const FULL_MONTH_NAMES = {
  Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June",
  Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December",
};

export default function MonthsSlide({ stats }) {
  const { months, busiestMonth } = stats;
  const maxCount = Math.max(busiestMonth.count, 1); // avoid dividing by zero

  return (
    <Slide background="linear-gradient(160deg, #0c1a3d 0%, #1e40af 60%, #38bdf8 100%)">
      <FadeIn>
        <p className="slide-label">Your busiest month was</p>
        <h2 className="slide-title highlight">{FULL_MONTH_NAMES[busiestMonth.name]} 📅</h2>
      </FadeIn>

      {/* A bar chart where each bar grows from the bottom one after another */}
      <div className="month-chart">
        {months.map((month, index) => {
          const isBusiest = month.name === busiestMonth.name;
          const heightPercent = (month.count / maxCount) * 100;

          return (
            <div className="month-column" key={month.name}>
              <motion.div
                className={isBusiest ? "month-bar busiest" : "month-bar"}
                initial={{ height: 0 }}
                animate={{ height: `${heightPercent}%` }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.08, ease: "easeOut" }}
              />
              <span className="month-name">{month.name.charAt(0)}</span>
            </div>
          );
        })}
      </div>

      <FadeIn delay={1.9}>
        <p className="slide-text">
          <strong>{busiestMonth.count.toLocaleString()}</strong> contributions in a single month. Were you
          building something big? 👀
        </p>
      </FadeIn>
    </Slide>
  );
}
