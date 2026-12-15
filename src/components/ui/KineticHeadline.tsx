'use client';

import { motion } from 'framer-motion';

interface KineticHeadlineProps {
  text: string;
  className?: string;
}

export function KineticHeadline({ text, className = '' }: KineticHeadlineProps) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.5,
            delay: idx * 0.045,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="inline-block mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
