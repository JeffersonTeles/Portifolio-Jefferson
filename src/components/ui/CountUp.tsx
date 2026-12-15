'use client';

import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

type CountUpProps = {
  value: number;
  duration?: number;
  delay?: number;
  pad?: number;
  className?: string;
};

export function CountUp({ value, duration = 900, delay = 0, pad = 2, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;

    const finish = () => {
      el.textContent = String(value).padStart(pad, '0');
    };

    if (reduceMotion) {
      finish();
      return;
    }

    let frame = 0;
    let timeout = 0;
    const start = () => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(eased * value)).padStart(pad, '0');
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    timeout = window.setTimeout(start, delay);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [inView, value, duration, delay, pad, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {String(0).padStart(pad, '0')}
    </span>
  );
}
