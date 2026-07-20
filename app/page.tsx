import Hero from '@/components/sections/hero/Hero';
import ManifestSection from '@/components/sections/manifest/ManifestSection';
import LatestMusicSection from '@/components/sections/music/LatestMusicSection';
import LiveSection from '@/components/sections/live/LiveSection';
import MusicArchive from '@/components/sections/music/MusicArchive';
import MemberSection from '@/components/sections/members/MemberSection';
import LogSection from '@/components/sections/log/LogSection';
import GoodsSection from '@/components/sections/goods/GoodsSection';
import ContactSection from '@/components/sections/contact/ContactSection';
import { getAllLive, getAllMusic, getGoods, getLatestMusic, getLog, getMembers } from '@/lib/cms';

/**
 * トップページ。
 * データは必ず lib/cms.ts 経由で取得します (CMS移行に備えた分離)。
 */
export default async function Home() {
  const [latest, releases, events, members, logEntries, goodsItems] = await Promise.all([
    getLatestMusic(),
    getAllMusic(),
    getAllLive(),
    getMembers(),
    getLog(),
    getGoods(),
  ]);

  return (
    <main>
      <Hero />
      <ManifestSection />
      <LatestMusicSection music={latest} />
      <LiveSection events={events} />
      <MusicArchive releases={releases} />
      <MemberSection members={members} />
      <LogSection entries={logEntries} />
      <GoodsSection items={goodsItems} />
      <ContactSection />
    </main>
  );
}
