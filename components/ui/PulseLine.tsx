"use client";

import { motion, useReducedMotion } from "motion/react";

type PulseLineProps = {
  className?: string;
  color?: string;
};

export function PulseLine({ className, color = "#4F46E5" }: PulseLineProps) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 400 48"
      fill="none"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M0 24 H120 L140 8 L170 40 L200 4 L225 24 H400"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
