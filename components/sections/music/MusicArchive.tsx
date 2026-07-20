import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import LaboCharacter from '@/components/labo/LaboCharacter';
import { formatDate } from '@/lib/format';
import type { Music } from '@/types';

type Props = { releases: Music[] };

/**
 * 04 MUSIC — 作品アーカイブ。
 * カードグリッドではなく横スクロール。クリックで詳細ページへ。
 */
export default function MusicArchive({ releases }: Props) {
  return (
    <section id="music" className="py-24 md:py-36">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="flex items-end justify-between">
          <SectionTitle no="03" title="MUSIC" titleJa="作品一覧" />
          <Reveal className="mb-12 hidden w-16 md:mb-16 md:block">
            <LaboCharacter pose="headphone" title="ヘッドホンをつけたLABOくん" />
          </Reveal>
        </div>
      </div>

      {/* 横スクロール (端は画面外へ逃がす) */}
      <Reveal>
        <div
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 md:gap-10 md:px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
          role="list"
          aria-label="作品一覧 (横スクロール)"
        >
          {releases.map((r) => (
            <Link
              key={r.slug}
              role="listitem"
              href={`/music/${r.slug}/`}
              className="group w-64 flex-none snap-start md:w-80"
            >
              <div className="relative aspect-square overflow-hidden border-2 border-paper bg-ink">
                <Image
                  src={r.cover}
                  alt={`「${r.title}」ジャケット`}
                  fill
                  sizes="(min-width: 768px) 320px, 256px"
                  className="object-cover transition-transform duration-700 ease-lab group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 text-[10px] tracking-[0.25em] text-paper/40">
                {r.type.toUpperCase()} / {formatDate(r.releaseDate)}
              </p>
              <h3 className="mt-1 font-display text-2xl tracking-tight transition-colors duration-300 ease-lab group-hover:text-accent">
                {r.titleEn}
              </h3>
              <p className="font-jp text-xs text-paper/60">「{r.title}」</p>
            </Link>
          ))}

          {/* 末尾の余白 + 次の実験を予告 */}
          <div className="flex w-64 flex-none snap-start items-center justify-center border-2 border-dashed border-paper/30 md:w-80">
            <p className="text-center font-marker text-base text-paper/50">
              Next Experiment
              <br />
              in progress…
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
