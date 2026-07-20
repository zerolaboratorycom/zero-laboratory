'use client';

import { motion, useReducedMotion } from 'framer-motion';

/** SCROLL 表示 (黒Hero用・白)。縦線がゆっくり点滅 (伸縮) します。 */
export default function ScrollIndicator() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, delay: 1.2, ease: 'easeOut' }}
      aria-hidden
    >
      <motion.span
        className="text-[10px] tracking-widest2 text-paper/50"
        animate={reduced ? undefined : { opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        SCROLL
      </motion.span>
      <motion.span
        className="block h-10 w-px bg-paper/40"
        animate={reduced ? undefined : { scaleY: [1, 0.4, 1], originY: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}
