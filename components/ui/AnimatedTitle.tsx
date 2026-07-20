'use client';

import { motion } from 'framer-motion';

type Props = {
  /** 行ごとの配列で渡します (例: ['ZERO', 'LABORATORY']) */
  lines: string[];
  className?: string;
  /** 開始遅延 (秒) */
  delay?: number;
};

/**
 * 行ごとに順番にフェードインする見出し。Heroのロゴタイトルに使用。
 * 手描きロゴ画像に差し替える場合は docs/Customize.md を参照。
 */
export default function AnimatedTitle({ lines, className, delay = 0 }: Props) {
  return (
    <h1 className={className}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: '40%' }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: delay + i * 0.12, ease: 'easeOut' }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
