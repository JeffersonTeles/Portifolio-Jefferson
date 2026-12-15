'use client';

import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type RevealProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  y?: number;
  x?: number;
  once?: boolean;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  role?: string;
};

export const Reveal = forwardRef<HTMLDivElement, RevealProps>(function Reveal(
  {
    children,
    className,
    style,
    delay = 0,
    y = 28,
    x = 0,
    once = true,
    id,
    role,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
  },
  ref,
) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div
        ref={ref}
        id={id}
        role={role}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className={className}
        style={style}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      id={id}
      role={role}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={className}
      style={style}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
});
