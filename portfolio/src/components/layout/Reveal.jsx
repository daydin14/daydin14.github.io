import { motion } from 'motion/react';

export default function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      // amount is the fraction of the element that must be visible before
      // the animation fires. The Projects section is ~10 stacked cards on
      // mobile portrait, far taller than the viewport, so 20% of it can
      // never be visible at once and it stayed at opacity 0 forever.
      // In landscape the carousel makes the same section much shorter, so
      // 20% was reachable and the projects appeared. Trigger on any
      // visible part instead; short sections are unaffected.
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
