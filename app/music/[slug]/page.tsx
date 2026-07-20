import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import MvPlayer from '@/components/sections/music/MvPlayer';
import StreamingLinks from '@/components/ui/StreamingLinks';
import Reveal from '@/components/ui/Reveal';
import { getAllMusic, getMusicBySlug } from '@/lib/cms';
import { formatDate } from '@/lib/format';

type Props = { params: Promise<{ slug: string }> };

/** 静的書き出し用: 全曲分のページを生成します。 */
export async function generateStaticParams() {
  const releases = await getAllMusic();
  return releases.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const music = await getMusicBySlug(slug);
  if (!music) return {};
  return {
    title: `${music.titleEn} 「${music.title}」`,
    description: `${music.type}「${music.title}」(${formatDate(music.releaseDate)} release) — 歌詞・MV・配信リンク`,
    openGraph: { images: [{ url: music.cover }] },
  };
}

/**
 * MUSIC 詳細ページ。
 * ジャケット / タイトル / 歌詞 / MV / Streaming Links / Release Date / Credits。
 */
export default async function MusicDetailPage({ params }: Props) {
  const { slug } = await params;
  const music = await getMusicBySlug(slug);
  if (!music) notFound();

  return (
    <main className="px-5 pb-24 pt-28 md:pb-36 md:pt-36">
      <div className="mx-auto max-w-site md:px-8">
        <Reveal>
          <Link
            href="/#music"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-paper/50 transition-colors duration-300 ease-lab hover:text-accent"
          >
            <ArrowLeft size={13} aria-hidden />
            BACK TO MUSIC
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
          {/* 左: ジャケット + 配信 */}
          <div>
            <Reveal>
              <div className="relative aspect-square overflow-hidden border-2 border-paper">
                <Image
                  src={music.cover}
                  alt={`「${music.title}」ジャケット`}
                  fill
                  priority
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="mt-6">
              <StreamingLinks music={music} />
            </Reveal>
          </div>

          {/* 右: 情報 */}
          <div>
            <Reveal>
              <p className="font-display text-[11px] tracking-widest2 text-accent">
                {music.type.toUpperCase()}
              </p>
              <h1 className="mt-3 font-display text-5xl tracking-tight md:text-6xl">
                {music.titleEn}
              </h1>
              <p className="mt-2 font-jp text-sm text-paper/60">「{music.title}」</p>
              <p className="mt-1 text-[11px] tracking-[0.2em] text-paper/40">
                RELEASE — {formatDate(music.releaseDate)}
              </p>
            </Reveal>

            {music.youtube && (
              <Reveal delay={0.1} className="mt-10">
                <h2 className="mb-4 text-[10px] tracking-[0.3em] text-paper/40">MUSIC VIDEO</h2>
                <MvPlayer youtubeId={music.youtube} cover={music.cover} title={music.title} />
              </Reveal>
            )}

            {music.lyrics && (
              <Reveal delay={0.15} className="mt-10">
                <h2 className="mb-4 text-[10px] tracking-[0.3em] text-paper/40">LYRICS / 歌詞</h2>
                <p className="ruled whitespace-pre-line border-2 border-paper bg-paper p-6 font-jp text-sm leading-[40px] text-ink/80 md:p-8">
                  {music.lyrics}
                </p>
              </Reveal>
            )}

            {music.credits && music.credits.length > 0 && (
              <Reveal delay={0.2} className="mt-10">
                <h2 className="mb-4 text-[10px] tracking-[0.3em] text-paper/40">CREDITS</h2>
                <dl className="divide-y divide-paper/10 border-y border-paper/10">
                  {music.credits.map((c) => (
                    <div key={`${c.role}-${c.name}`} className="grid grid-cols-2 gap-4 py-3">
                      <dt className="text-[11px] tracking-[0.15em] text-paper/50">{c.role}</dt>
                      <dd className="font-jp text-sm">{c.name}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
