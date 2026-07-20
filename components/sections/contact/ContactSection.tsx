import LaboCharacter from '@/components/labo/LaboCharacter';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import SocialLinks from '@/components/ui/SocialLinks';
import ContactForm from '@/components/sections/contact/ContactForm';
import { site } from '@/lib/data/site';

/** 08 CONTACT — フォーム / SNSリンク。 */
export default function ContactSection() {
  return (
    <section id="contact" className="bg-sub px-5 py-24 md:py-36">
      <div className="mx-auto max-w-site md:px-8">
        <SectionTitle no="08" title="CONTACT" titleJa="お問い合わせ" />

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md font-jp text-sm leading-loose text-ink/70">
              出演依頼・取材・その他のご連絡はフォーム、またはSNSのDMからお願いします。
              ライブハウスのブッキング担当の方、いつでも実験にお呼びください。
            </p>
            <div className="mt-8 text-ink/70">
              <SocialLinks sns={site.sns} />
            </div>
            <div className="mt-10 w-28 md:w-40">
              <LaboCharacter pose="standing" animation="wave" title="LABOくん" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
