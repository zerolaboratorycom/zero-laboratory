'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScrolled } from '@/hooks/useScrolled';
import { site } from '@/lib/data/site';

const nav = [
  { href: '/#manifest', label: 'Manifest' },
  { href: '/#music', label: 'Music' },
  { href: '/#live', label: 'Live' },
  { href: '/#researchers', label: 'Researchers' },
  { href: '/#log', label: 'Log' },
  { href: '/#goods', label: 'Goods' },
  { href: '/#contact', label: 'Contact' },
];

/**
 * ナビゲーション。
 * 最上部 (黒Heroの上) では透明+白ロゴ、スクロール後は白背景+黒ロゴ (ぼかし無し・影無し)。
 */
export default function Navbar() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onDarkHero = pathname === '/'; // 黒Heroがあるのはトップのみ
  const solid = scrolled || open || !onDarkHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-lab ${
        solid ? 'bg-paper' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-site items-center justify-between px-5 md:px-8">
        <Link href="/#top" aria-label={site.name} onClick={() => setOpen(false)}>
          <Image
            src={solid ? '/images/logo/logo-black.png' : '/images/logo/logo-white.png'}
            alt={site.name}
            width={2000}
            height={545}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <nav className="hidden gap-6 lg:flex" aria-label="メインナビゲーション">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[11px] font-bold tracking-[0.2em] transition-colors duration-300 ease-lab hover:text-accent ${
                solid ? 'text-ink/70' : 'text-paper/80'
              }`}
            >
              {item.label.toUpperCase()}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className={`transition-colors duration-300 ease-lab lg:hidden ${solid ? 'text-ink' : 'text-paper'}`}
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
            className="bg-paper lg:hidden"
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
                    className="block py-3 font-display text-sm font-bold tracking-widest2"
                    onClick={() => setOpen(false)}
                  >
                    {item.label.toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
