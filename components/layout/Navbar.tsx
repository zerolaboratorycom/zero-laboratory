'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScrolled } from '@/hooks/useScrolled';
import SocialLinks from '@/components/ui/SocialLinks';
import { site } from '@/lib/data/site';

const nav = [
  { href: '/#latest', label: 'Latest' },
  { href: '/#live', label: 'Live' },
  { href: '/#music', label: 'Music' },
  { href: '/#researchers', label: 'Researchers' },
  { href: '/#log', label: 'Log' },
  { href: '/#goods', label: 'Goods' },
  { href: '/#contact', label: 'Contact' },
];

/**
 * ナビゲーション (黒ベース)。
 * 最上部は透明、スクロール後は黒背景 (ぼかし無し・影無し)。
 * ロゴ + ナビリンク + SNSアイコン。
 */
export default function Navbar() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-lab ${
        solid ? 'border-b border-paper/10 bg-ink' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-site items-center justify-between px-5 md:px-8">
        <Link href="/#top" aria-label={site.name} onClick={() => setOpen(false)}>
          <Image
            src="/images/logo/logo-white.png"
            alt={site.name}
            width={2000}
            height={545}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <nav className="flex gap-6" aria-label="メインナビゲーション">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[11px] font-bold tracking-[0.2em] text-paper/70 transition-colors duration-300 ease-lab hover:text-accent"
              >
                {item.label.toUpperCase()}
              </Link>
            ))}
          </nav>
          <span aria-hidden className="h-4 w-px bg-paper/20" />
          <div className="text-paper/70">
            <SocialLinks sns={site.sns} size={15} />
          </div>
        </div>

        <button
          type="button"
          className="text-paper lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="border-t border-paper/10 bg-ink lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            aria-label="メインナビゲーション (モバイル)"
          >
            <ul className="mx-auto max-w-site px-5 py-4">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-3 font-display text-sm font-bold tracking-widest2 text-paper"
                    onClick={() => setOpen(false)}
                  >
                    {item.label.toUpperCase()}
                  </Link>
                </li>
              ))}
              <li className="mt-3 border-t border-paper/10 pt-4 text-paper/70">
                <SocialLinks sns={site.sns} size={18} />
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
