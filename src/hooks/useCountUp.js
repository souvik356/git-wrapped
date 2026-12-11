import { useEffect, useState } from "react";

export function useCountUp(target, duration = 1800, delay = 300) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setValue(target);
      return;
    }

    let frameId;
    let startTime;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // "Ease out": fast at the start, slow at the end. Feels more exciting.
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) frameId = requestAnimationFrame(step);
    }

    const timeoutId = setTimeout(() => {
      frameId = requestAnimationFrame(step);
    }, delay);

    // Cleanup: stop the animation if the component disappears
    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(frameId);
    };
  }, [target, duration, delay]);

  return value;
}
