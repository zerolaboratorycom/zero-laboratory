import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** 指定するとリンクとして描画。外部URLは自動で新規タブになります */
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  /** outline: 通常 (黒反転) / accent: 行動喚起 (赤反転) */
  variant?: 'outline' | 'accent';
  /** dark: 黒背景セクション用 (白枠) */
  tone?: 'light' | 'dark';
  className?: string;
  ariaLabel?: string;
};

const base =
  'inline-flex items-center justify-center gap-2 border-2 px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] transition-colors duration-300 ease-lab';
const variants = {
  light: {
    outline: 'border-ink text-ink hover:bg-ink hover:text-paper',
    accent: 'border-ink text-ink hover:border-accent hover:bg-accent hover:text-paper',
  },
  dark: {
    outline: 'border-paper text-paper hover:bg-paper hover:text-ink',
    accent: 'border-paper text-paper hover:border-accent hover:bg-accent hover:text-paper',
  },
};

/**
 * サイト唯一のボタン。枠線のみ・角丸なし・ホバーで反転 (DesignSystem.md「ボタンルール」)。
 */
export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'outline',
  tone = 'light',
  className = '',
  ariaLabel,
}: Props) {
  const cls = `${base} ${variants[tone][variant]} ${className}`;

  if (href) {
    const external = href.startsWith('http') || href.startsWith('mailto:');
    if (external) {
      return (
        <a
          href={href}
          className={cls}
          aria-label={ariaLabel}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
