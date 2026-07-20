'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

type Props = {
  youtubeId: string;
  cover: string;
  title: string;
};

/**
 * MVプレイヤー。クリックされるまで YouTube iframe を読み込みません
 * (Lighthouse対策の遅延読み込みファサード)。
 */
export default function MvPlayer({ youtubeId, cover, title }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden border-2 border-ink bg-ink">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
          title={`${title} — Music Video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex items-center justify-center"
          aria-label={`${title} のミュージックビデオを再生`}
        >
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover opacity-60 transition-transform duration-700 ease-lab group-hover:scale-[1.02]"
          />
          <motion.span
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-paper text-ink"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <Play size={22} className="ml-1" aria-hidden />
          </motion.span>
        </button>
      )}
    </div>
  );
}
