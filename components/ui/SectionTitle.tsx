import Reveal from '@/components/ui/Reveal';

type Props = {
  /** 実験番号 (01〜08)。ラボの記録としての通し番号です */
  no: string;
  title: string;
  titleJa: string;
  /** dark: 黒背景セクション用 */
  tone?: 'light' | 'dark';
};

/** 各セクション共通の見出し。EXPERIMENT No. + 英語タイトル + 日本語ラベル。 */
export default function SectionTitle({ no, title, titleJa, tone = 'light' }: Props) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="font-marker text-sm text-accent">Experiment {no}</p>
      <h2
        className={`mt-3 font-display text-5xl font-bold tracking-tight md:text-7xl ${tone === 'dark' ? 'text-paper' : 'text-ink'}`}
      >
        {title}
      </h2>
      <p
        className={`mt-2 font-jp text-xs tracking-[0.3em] ${tone === 'dark' ? 'text-paper/50' : 'text-ink/50'}`}
      >
        {titleJa}
      </p>
      {/* ロゴと同じ手描きの下線 */}
      <svg
        viewBox="0 0 220 12"
        className={`mt-3 h-3 w-44 ${tone === 'dark' ? 'text-paper/70' : 'text-ink'}`}
        aria-hidden
      >
        <path
          d="M4 8 C 60 4, 150 10, 216 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </Reveal>
  );
}
