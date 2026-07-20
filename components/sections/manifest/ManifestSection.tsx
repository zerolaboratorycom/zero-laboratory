import LaboCharacter from '@/components/labo/LaboCharacter';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';

/**
 * 01 MANIFEST — ブランド思想。
 * 研究ノートの紙 (sub色 + 罫線 + 赤いマージン線) の上に書かれた宣言。
 */
export default function ManifestSection() {
  return (
    <section id="manifest" className="bg-sub px-5 py-24 md:py-36">
      <div className="mx-auto max-w-site md:px-8">
        <SectionTitle no="01" title="MANIFEST" titleJa="ブランド思想" />

        <Reveal>
          <div className="ruled relative border-2 border-ink bg-paper p-8 pl-12 md:-rotate-[0.3deg] md:p-16 md:pl-24">
            <span className="tape" aria-hidden />
            {/* ノートの赤いマージン線 */}
            <span aria-hidden className="absolute inset-y-0 left-8 w-px bg-accent/40 md:left-16" />

            <div className="max-w-2xl space-y-10 font-jp leading-[40px] tracking-[0.08em]">
              <p className="font-display text-xl tracking-wide text-ink md:text-2xl">
                まだ、何者でもない。
              </p>
              <p className="text-sm text-ink/80 md:text-base">
                だからこそ、自由に音を鳴らせる。
                <br />
                失敗しても、それはデータになる。
                <br />
                うまくいけば、それは記録になる。
              </p>
              <p className="text-sm text-ink/80 md:text-base">
                ZERO LABORATORYは、
                <br />
                音楽を通して何者かになっていく
                <br />
                その過程そのものを記録するブランドです。
              </p>
              <p className="text-sm text-ink/80 md:text-base">
                完成品ではなく、実験を。
                <br />
                結果ではなく、過程を。
                <br />
                ゼロから、誰かのもとへ。
              </p>
              <p className="font-display text-sm tracking-widest2 text-accent">
                FROM ZERO. TO SOMEONE.
              </p>
            </div>

            <div className="absolute bottom-4 right-4 w-16 md:bottom-6 md:right-8 md:w-24">
              <LaboCharacter pose="writing" title="LABOくん" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
