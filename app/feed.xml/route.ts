import { getLog } from '@/lib/cms';
import { site } from '@/lib/data/site';

export const dynamic = 'force-static';

/** LOG (制作日誌) の RSS フィード。 */
export async function GET() {
  const entries = await getLog();

  const items = entries
    .map(
      (e) => `    <item>
      <title><![CDATA[${e.title}]]></title>
      <link>${site.url}/#log</link>
      <guid isPermaLink="false">${e.slug}</guid>
      <pubDate>${new Date(`${e.date}T00:00:00+09:00`).toUTCString()}</pubDate>
      <category><![CDATA[${e.category}]]></category>
      <description><![CDATA[${e.content}]]></description>
    </item>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${site.name} — LOG</title>
    <link>${site.url}</link>
    <description>${site.name} の制作日誌 (Recording / Live / MV / Diary / Equipment)</description>
    <language>ja</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
