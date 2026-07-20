import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import { formatDate, formatYearMonth } from '@/lib/format';
import type { Log } from '@/types';

type Props = { entries: Log[] };

/**
 * 06 LOG — ニュースではなく制作日誌。
 * 年月ごとにグルーピングし、Markdown本文・カテゴリー・タグを表示します。
 */
export default function LogSection({ entries }: Props) {
  // 年月ごとにまとめる (データは新しい順で渡ってくる前提)
  const groups = entries.reduce<{ ym: string; items: Log[] }[]>((acc, entry) => {
    const ym = formatYearMonth(entry.date);
    const last = acc[acc.length - 1];
    if (last?.ym === ym) last.items.push(entry);
    else acc.push({ ym, items: [entry] });
    return acc;
  }, []);

  return (
    <section id="log" className="bg-ink px-5 py-24 md:py-36">
      <div className="mx-auto max-w-site md:px-8">
        <SectionTitle no="06" title="LOG" titleJa="制作日誌" tone="dark" />

        <div className="mx-auto max-w-3xl space-y-14">
          {groups.map((group) => (
            <div key={group.ym}>
              <Reveal>
                <h3 className="mb-8 font-marker text-lg text-paper/50">{group.ym}</h3>
              </Reveal>

              <div className="space-y-8">
                {group.items.map((entry, i) => (
                  <Reveal key={entry.slug} delay={i * 0.05}>
                    <article
                      className={`relative border-2 border-ink bg-paper p-6 md:p-8 ${
                        i % 2 === 0 ? 'md:rotate-[0.4deg]' : 'md:-rotate-[0.4deg]'
                      }`}
                    >
                      <span className="tape" aria-hidden />
                      <header className="flex flex-wrap items-center gap-3">
                        <time
                          dateTime={entry.date}
                          className="font-display text-xs tracking-[0.2em] text-ink/50"
                        >
                          {formatDate(entry.date)}
                        </time>
                        <span className="border border-accent/50 px-2 py-0.5 text-[10px] tracking-[0.2em] text-accent">
                          {entry.category.toUpperCase()}
                        </span>
                        {entry.tags.map((tag) => (
                          <span key={tag} className="font-jp text-[10px] text-ink/40">
                            #{tag}
                          </span>
                        ))}
                      </header>

                      <h4 className="mt-4 font-jp text-base md:text-lg">{entry.title}</h4>

                      {entry.thumbnail && (
                        <div className="relative mt-4 aspect-[21/9] overflow-hidden border border-ink/10">
                          <Image
                            src={entry.thumbnail}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 48rem, 100vw"
                            className="object-cover"
                          />
                        </div>
                      )}

                      <div className="prose-log mt-3 font-jp text-sm leading-loose text-ink/70">
                        <ReactMarkdown>{entry.content}</ReactMarkdown>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
