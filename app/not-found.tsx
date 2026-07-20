import Link from 'next/link';
import LaboCharacter from '@/components/labo/LaboCharacter';

/** 404 — LABOくんは寝ています。 */
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 px-5 text-center">
      <div className="w-40">
        <LaboCharacter pose="sleep" title="寝ているLABOくん" />
      </div>
      <div>
        <h1 className="font-display text-6xl tracking-tight">404</h1>
        <p className="mt-3 font-jp text-sm text-paper/60">
          このページは実験に失敗したようです。
          <br />
          LABOくんも寝てしまいました。
        </p>
      </div>
      <Link
        href="/"
        className="border-2 border-paper px-6 py-3 text-xs tracking-[0.2em] transition-colors duration-300 ease-lab hover:bg-paper hover:text-ink"
      >
        BACK TO ZERO
      </Link>
    </main>
  );
}
