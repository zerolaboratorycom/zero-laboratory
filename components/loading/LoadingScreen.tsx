'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * ローディング演出: Logo Animation (Ø回転) → Brand Copy → Fade Out。
 * 同一セッション内の再訪問ではスキップします。
 */
export default function LoadingScreen() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem('zl-loaded');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduced) return;
    setShow(true);
    sessionStorage.setItem('zl-loaded', '1');
    const t = setTimeout(() => setShow(false), 2100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-6 bg-ink"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          aria-hidden
        >
          <motion.span
            className="font-display text-5xl text-paper"
            initial={{ rotate: 0, opacity: 0 }}
            animate={{ rotate: 20, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            Ø
          </motion.span>
          <motion.p
            className="font-display text-xs tracking-widest2 text-paper"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5, ease: 'easeOut' }}
          >
            FROM ZERO. TO SOMEONE.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
