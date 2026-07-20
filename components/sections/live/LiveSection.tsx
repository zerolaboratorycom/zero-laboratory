import Image from 'next/image';
import { MapPin, Ticket } from 'lucide-react';
import LaboCharacter from '@/components/labo/LaboCharacter';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import { formatDate, formatMonthDay } from '@/lib/format';
import type { Live } from '@/types';

type Props = { events: Live[] };

/** 03 LIVE — ライブ一覧 (日付 / 場所 / OPEN / START / Ticket / Google Map) と写真。 */
export default function LiveSection({ events }: Props) {
  const upcoming = events.filter((e) => e.status === 'upcoming');
  const photos = events.filter((e) => e.photo);

  return (
    <section id="live" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-site md:px-8">
        <div className="flex items-end justify-between">
          <SectionTitle no="02" title="LIVE" titleJa="ライブ情報" />
          <Reveal className="mb-12 hidden w-16 md:mb-16 md:block">
            <LaboCharacter pose="guitar" title="ギターを持つLABOくん" />
          </Reveal>
        </div>

        <div className="divide-y divide-paper/10 border-y border-paper/10">
          {upcoming.length === 0 && (
            <Reveal>
              <p className="py-10 font-jp text-sm text-paper/60">
                次の実験 (ライブ) は準備中です。決まり次第ここでお知らせします。
              </p>
            </Reveal>
          )}
          {upcoming.map((e, i) => (
            <Reveal key={e.id} delay={i * 0.08}>
              <article className="grid gap-4 py-8 md:grid-cols-[180px_1fr_auto] md:items-center md:gap-8">
                <time
                  dateTime={e.date}
                  className="font-display text-3xl tracking-tight md:text-4xl"
                >
                  {formatMonthDay(e.date)}
                  <span className="ml-2 align-top text-xs tracking-[0.2em] text-paper/40">
                    {e.date.slice(0, 4)}
                  </span>
                </time>
                <div>
                  <h3 className="font-jp text-base md:text-lg">{e.title}</h3>
                  <p className="mt-1 text-xs tracking-[0.15em] text-paper/50">
                    {e.venue}
                    {e.open && ` / OPEN ${e.open}`}
                    {e.start && ` / START ${e.start}`}
                  </p>
                  {e.mapUrl && (
                    <a
                      href={e.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-[0.15em] text-paper/60 transition-colors duration-300 ease-lab hover:text-accent"
                    >
                      <MapPin size={12} aria-hidden />
                      GOOGLE MAP
                    </a>
                  )}
                </div>
                {e.ticket && (
                  <Button href={e.ticket} variant="accent">
                    <Ticket size={13} aria-hidden />
                    TICKET
                  </Button>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {photos[0]?.photo && (
          <Reveal className="mt-14">
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden border-2 border-paper md:aspect-[21/9]">
                <Image
                  src={photos[0].photo}
                  alt={`${photos[0].title} のライブ写真`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[10px] tracking-[0.2em] text-paper/40">
                {formatDate(photos[0].date)} — {photos[0].title} @ {photos[0].venue}
              </figcaption>
            </figure>
          </Reveal>
        )}
      </div>
    </section>
  );
}
