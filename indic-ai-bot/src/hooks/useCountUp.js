import { useEffect, useState } from 'react';

export default function useCountUp(target, duration = 1200, precision = 0) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const easing = (progress) => 1 - (1 - progress) ** 3;

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const nextValue = Number(target) * easing(progress);
      setValue(Number(nextValue.toFixed(precision)));

      if (progress < 1) {
        frame = window.requestAnimationFrame(step);
      }
    };

    frame = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(frame);
  }, [target, duration, precision]);

  return value;
}
