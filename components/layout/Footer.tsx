import Image from 'next/image';
import LaboCharacter from '@/components/labo/LaboCharacter';
import SocialLinks from '@/components/ui/SocialLinks';
import { site } from '@/lib/data/site';

/** 黒背景フッター。Ø / ZERO LABORATORY / SNS / Copyright。 */
export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink px-5 py-20 text-center text-paper">
      <div className="mx-auto mb-6 w-20">
        <LaboCharacter pose="standing" title="LABOくん" />
      </div>
      <p className="font-display text-4xl" aria-hidden>
        Ø
      </p>
      <Image
        src="/images/logo/logo-white.png"
        alt={site.name}
        width={2000}
        height={545}
        className="mx-auto mt-5 w-56 md:w-72"
      />
      <div className="mt-8 flex justify-center text-paper/70">
        <SocialLinks sns={site.sns} size={18} />
      </div>
      <p className="mt-8 text-[11px] tracking-[0.25em] text-paper/60">SEE YOU AT LIVE HOUSE.</p>
      <p className="mt-6 text-[10px] text-paper/40">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
