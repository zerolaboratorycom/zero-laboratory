import { ExternalLink } from 'lucide-react';
import type { Music } from '@/types';

type Props = {
  music: Pick<Music, 'spotify' | 'apple' | 'youtube'>;
  /** dark: 黒背景セクション用 */
  tone?: 'light' | 'dark';
};

/** 配信リンクの共通行。存在するリンクだけを表示します。 */
export default function StreamingLinks({ music, tone = 'light' }: Props) {
  const toneCls =
    tone === 'dark'
      ? 'border-paper text-paper hover:bg-paper hover:text-ink'
      : 'border-ink text-ink hover:bg-ink hover:text-paper';
  const items = [
    { label: 'SPOTIFY', url: music.spotify },
    { label: 'APPLE MUSIC', url: music.apple },
    {
      label: 'YOUTUBE',
      url: music.youtube ? `https://www.youtube.com/watch?v=${music.youtube}` : undefined,
    },
  ].filter((i) => i.url);

  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 border-2 px-4 py-2 text-[11px] font-bold tracking-[0.2em] transition-colors duration-300 ease-lab ${toneCls}`}
          >
            {item.label}
            <ExternalLink size={12} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
