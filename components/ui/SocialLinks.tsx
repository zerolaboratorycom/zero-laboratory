import { Instagram, Youtube } from 'lucide-react';
import XIcon from '@/components/ui/XIcon';
import type { SnsLinks } from '@/types';

type Props = {
  sns: SnsLinks;
  /** アイコンサイズ (px) */
  size?: number;
  className?: string;
};

/** SNSリンク行。存在するリンクだけを表示します (Contact / Footer / Member共通)。 */
export default function SocialLinks({ sns, size = 20, className = '' }: Props) {
  const items = [
    { key: 'x', url: sns.x, label: 'X (旧Twitter)', icon: <XIcon className="h-[1em] w-[1em]" /> },
    { key: 'instagram', url: sns.instagram, label: 'Instagram', icon: <Instagram size={size} /> },
    { key: 'youtube', url: sns.youtube, label: 'YouTube', icon: <Youtube size={size} /> },
  ].filter((i) => i.url);

  if (items.length === 0) return null;

  return (
    <ul className={`flex items-center gap-5 ${className}`}>
      {items.map((item) => (
        <li key={item.key}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="inline-flex text-current transition-colors duration-300 ease-lab hover:text-accent"
            style={{ fontSize: size }}
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
