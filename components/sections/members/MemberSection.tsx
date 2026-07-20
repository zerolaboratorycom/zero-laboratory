import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import SocialLinks from '@/components/ui/SocialLinks';
import type { Member } from '@/types';

type Props = { members: Member[] };

/**
 * 05 RESEARCHERS — メンバー紹介。
 * カードではなく、1人ずつ縦に並ぶ研究員記録 (画像 / 名前 / Role / SNS / Bio / Favorite Gear)。
 */
export default function MemberSection({ members }: Props) {
  return (
    <section id="researchers" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-site md:px-8">
        <SectionTitle no="04" title="RESEARCHERS" titleJa="メンバー" />

        <div className="space-y-20 md:space-y-28">
          {members.map((m, i) => (
            <Reveal key={m.id}>
              <article
                className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${
                  i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden border-2 border-paper grayscale">
                  <Image
                    src={m.image}
                    alt={`${m.name}の写真`}
                    fill
                    sizes="(min-width: 768px) 24rem, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-paper px-2 py-1 font-marker text-xs text-accent">
                    Researcher No.{m.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-4xl tracking-tight md:text-5xl">{m.nameEn}</h3>
                  <p className="mt-1 font-jp text-sm text-paper/60">
                    {m.name} — {m.role}
                  </p>

                  {m.bio && (
                    <p className="mt-6 max-w-md font-jp text-sm leading-loose text-paper/70">
                      {m.bio}
                    </p>
                  )}

                  {m.gear.length > 0 && (
                    <dl className="mt-6">
                      <dt className="text-[10px] tracking-[0.25em] text-paper/40">FAVORITE GEAR</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {m.gear.map((g) => (
                          <span
                            key={g}
                            className="border border-paper/25 px-2.5 py-1 font-jp text-[11px] text-paper/70"
                          >
                            {g}
                          </span>
                        ))}
                      </dd>
                    </dl>
                  )}

                  <div className="mt-6 text-paper/70">
                    <SocialLinks sns={m.sns} size={17} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
