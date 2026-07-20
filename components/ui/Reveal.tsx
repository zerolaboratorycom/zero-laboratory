'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** 秒。連続する要素をずらす場合に使用 (例: i * 0.08) */
  delay?: number;
  className?: string;
};

/**
 * スクロール時の共通リビール。
 * 仕様: opacity 0→1 / translateY 30→0 / duration 0.7 / easeOut
 * 新しい要素は必ずこれで包んでアニメーションを統一します。
 */
export default function Reveal({ children, delay = 0, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
