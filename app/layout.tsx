import type { Metadata } from 'next';
// フォントはセルフホスティング (@fontsource) — 外部リクエスト無しで高速に読み込みます
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/zen-kaku-gothic-new/400.css';
import '@fontsource/zen-kaku-gothic-new/500.css';
import '@fontsource/zen-kaku-gothic-new/700.css';
import '@fontsource/noto-sans-jp/400.css';
import '@fontsource/permanent-marker/400.css';
import '@fontsource/space-grotesk/700.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundNoise from '@/components/layout/BackgroundNoise';
import SmoothScroll from '@/components/layout/SmoothScroll';
import LoadingScreen from '@/components/loading/LoadingScreen';
import CustomCursor from '@/components/cursor/CustomCursor';
import { site } from '@/lib/data/site';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [site.name, site.shortName, site.nameJa, 'バンド', 'ロック', 'ライブハウス'],
  alternates: {
    types: { 'application/rss+xml': `${site.url}/feed.xml` },
  },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: site.url,
    images: [{ url: '/images/logo/ogp.png', width: 1200, height: 630, alt: site.name }],
    locale: 'ja_JP',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: ['/images/logo/ogp.png'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/images/logo/favicon.png' },
};

/** JSON-LD (MusicGroup) — 検索エンジンにバンド情報を伝えます。 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  name: site.name,
  alternateName: [site.shortName, site.nameJa],
  url: site.url,
  genre: 'Rock',
  slogan: site.tagline,
  sameAs: [site.sns.x, site.sns.instagram, site.sns.youtube].filter(Boolean),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className="bg-ink font-body text-paper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LoadingScreen />
        <BackgroundNoise />
        <CustomCursor />
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
