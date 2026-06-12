"use client";

import { motion, useReducedMotion } from "framer-motion";

// Scroll-triggered reveal. Honours prefers-reduced-motion via MotionConfig
// (reducedMotion="user") in providers — when reduced, transforms collapse.
export default function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  once = true,
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.5, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
