'use client';

/**
 * LABOくん — ZERO LABORATORY のブランドアイコン (マスコットではありません)
 * 公式イラスト (public/images/labo/labo-kun.png) を使用しています。
 *
 * pose (姿勢):     standing / walking / writing / guitar / headphone / hoodie / sleep
 *   現在は standing の1枚絵をポーズごとに傾き等で出し分けています。
 *   ポーズ別イラストが完成したら POSE_IMAGES にファイルを追加するだけで
 *   全ページ自動で切り替わります (docs/Customize.md 参照)。
 * animation (動き): idle (浮遊) / wave (揺れて挨拶) / walk (弾む) / blink / none
 *   ※ blink は1枚絵では表現できないため、現在は idle と同じ動きになります。
 */
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

export type LaboPose =
  'standing' | 'walking' | 'writing' | 'guitar' | 'headphone' | 'hoodie' | 'sleep';

export type LaboAnimation = 'blink' | 'walk' | 'wave' | 'idle' | 'none';

type Props = {
  pose?: LaboPose;
  animation?: LaboAnimation;
  className?: string;
  /** アクセシビリティ用ラベル。装飾扱いにする場合は '' を渡してください */
  title?: string;
};

const DEFAULT_IMAGE = '/images/labo/labo-kun.png';

/** ポーズ別イラストが用意できたらここに追記 (例: writing: '/images/labo/writing.png') */
const POSE_IMAGES: Partial<Record<LaboPose, string>> = {};

/** ポーズ別の簡易表現 (1枚絵の間のつなぎ) */
const POSE_STYLE: Record<LaboPose, { rotate?: number }> = {
  standing: {},
  walking: { rotate: 3 },
  writing: { rotate: -5 },
  guitar: { rotate: 5 },
  headphone: {},
  hoodie: {}, // 公式イラストがパーカー姿のためそのまま
  sleep: { rotate: 90 },
};

export default function LaboCharacter({
  pose = 'standing',
  animation = 'none',
  className,
  title = 'LABOくん',
}: Props) {
  const reduced = useReducedMotion();
  const anim = reduced ? 'none' : animation;
  const style = POSE_STYLE[pose];
  const base = style.rotate ?? 0;
  const src = POSE_IMAGES[pose] ?? DEFAULT_IMAGE;

  const animate =
    anim === 'idle' || anim === 'blink'
      ? { y: [0, -4, 0] }
      : anim === 'wave'
        ? { rotate: [base, base + 4, base - 3, base] }
        : anim === 'walk'
          ? { y: [0, -3, 0], rotate: [base, base + 2, base, base - 2, base] }
          : undefined;

  const transition =
    anim === 'idle' || anim === 'blink'
      ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' as const }
      : anim === 'wave'
        ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' as const }
        : anim === 'walk'
          ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' as const }
          : undefined;

  return (
    <motion.div
      className={className}
      initial={false}
      style={{ rotate: animate ? undefined : base }}
      animate={animate}
      transition={transition}
    >
      <Image
        src={src}
        alt={title}
        width={1200}
        height={1200}
        className="h-auto w-full select-none"
        draggable={false}
        aria-hidden={title ? undefined : true}
      />
    </motion.div>
  );
}
