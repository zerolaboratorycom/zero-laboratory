import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import StreamingLinks from '@/components/ui/StreamingLinks';
import Button from '@/components/ui/Button';
import MvPlayer from '@/components/sections/music/MvPlayer';
import { formatDate } from '@/lib/format';
import type { Music } from '@/types';

type Props = { music: Music };

/** 02 LATEST — 最新MV・最新曲。 */
export default function LatestMusicSection({ music }: Props) {
  return (
    <section id="latest" className="bg-ink px-5 py-24 text-paper md:py-36">
      <div className="mx-auto max-w-site md:px-8">
        <SectionTitle no="02" title="LATEST" titleJa="最新作" tone="dark" />

        <div className="grid gap-10 md:grid-cols-[3fr_2fr] md:items-end">
          <Reveal>
            {music.youtube ? (
              <MvPlayer youtubeId={music.youtube} cover={music.cover} title={music.title} />
            ) : null}
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-display text-[11px] tracking-widest2 text-accent">
              NEW {music.type.toUpperCase()}
            </p>
            <h3 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
              {music.titleEn}
            </h3>
            <p className="mt-1 font-jp text-sm text-paper/60">
              「{music.title}」 / {formatDate(music.releaseDate)}
            </p>
            <div className="mt-8">
              <StreamingLinks music={music} tone="dark" />
            </div>
            <div className="mt-4">
              <Button href={`/music/${music.slug}/`} tone="dark">
                SONG DETAIL →
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
