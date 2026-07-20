'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import LaboCharacter from '@/components/labo/LaboCharacter';
import ScrollIndicator from '@/components/sections/hero/ScrollIndicator';
import { site } from '@/lib/data/site';

/**
 * Hero — 100vh・黒背景。ライブハウスの暗闇にスポットライト。
 * 手描きロゴ (白) がフェードイン → キャッチコピーが少し遅れて表示。
 * 右下に LABOくん。
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex h-svh flex-col justify-center overflow-hidden bg-ink px-5 text-paper"
    >
      {/* スポットライトと赤いにじみ (抽象) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-1/4 left-1/2 h-[90vh] w-[130vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_60%)]" />
        <div className="absolute bottom-0 left-1/2 h-[45vh] w-[90vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(193,18,31,0.16),transparent_70%)]" />
        {/* スポットライトの筋 */}
        <div className="absolute -top-24 left-[16%] h-[75vh] w-px rotate-12 bg-gradient-to-b from-paper/25 to-transparent" />
        <div className="absolute -top-24 right-[20%] h-[65vh] w-px -rotate-12 bg-gradient-to-b from-paper/15 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-site text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        >
          <Image
            src="/images/logo/logo-white.png"
            alt={site.name}
            width={2000}
            height={545}
            priority
            className="mx-auto w-full max-w-[320px] md:max-w-[640px]"
          />
        </motion.div>

        <motion.p
          className="mt-10 font-display text-sm font-bold tracking-widest2 text-accent md:text-base"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: 'easeOut' }}
        >
          {site.tagline}
        </motion.p>

        <motion.p
          className="mt-6 font-jp text-xs leading-loose tracking-[0.2em] text-paper/60 md:text-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: 'easeOut' }}
        >
          何者でもない僕らが、
          <br />
          音楽で何者かになるまで。
        </motion.p>
      </div>

      <ScrollIndicator />

      {/* LABOくん (右下) */}
      <motion.div
        className="absolute bottom-4 right-4 w-24 md:right-10 md:w-36"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.3, ease: 'easeOut' }}
      >
        <LaboCharacter
          pose="standing"
          animation="idle"
          title={`LABOくん — ${site.shortName}のブランドアイコン`}
        />
      </motion.div>
    </section>
  );
}
