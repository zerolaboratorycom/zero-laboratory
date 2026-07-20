import Image from 'next/image';
import LaboCharacter from '@/components/labo/LaboCharacter';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import type { Goods } from '@/types';

type Props = { items: Goods[] };

/** 07 GOODS — 商品一覧 (画像 / 価格 / 説明)。物販はライブ会場にて。 */
export default function GoodsSection({ items }: Props) {
  return (
    <section id="goods" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-site md:px-8">
        <div className="flex items-end justify-between">
          <SectionTitle no="06" title="GOODS" titleJa="グッズ" />
          <Reveal className="mb-12 hidden w-16 md:mb-16 md:block">
            <LaboCharacter pose="hoodie" title="パーカー姿のLABOくん" />
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {items.map((g, i) => (
            <Reveal key={g.handle} delay={(i % 5) * 0.05}>
              <article className={g.soldOut ? 'opacity-50' : undefined}>
                <div className="relative aspect-square overflow-hidden border-2 border-paper bg-sub">
                  <Image
                    src={g.image}
                    alt={g.name}
                    fill
                    sizes="(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 45vw"
                    className="object-cover"
                  />
                  {g.soldOut && (
                    <span className="absolute inset-x-0 bottom-0 bg-accent py-1 text-center text-[10px] tracking-[0.25em] text-paper">
                      SOLD OUT
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-jp text-xs">{g.name}</h3>
                <p className="mt-1 font-display text-sm tracking-wide">
                  ¥{g.price.toLocaleString('ja-JP')}
                  <span className="ml-1 text-[10px] text-paper/40">tax in</span>
                </p>
                <p className="mt-1 font-jp text-[11px] leading-relaxed text-paper/50">
                  {g.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="text-[11px] tracking-[0.2em] text-paper/50">
            物販はライブ会場にて。SEE YOU AT LIVE HOUSE.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
