# SEO設計書

設定箇所: `app/layout.tsx` (メタデータ・JSON-LD) / `app/robots.ts` / `app/sitemap.ts` /
`app/feed.xml/route.ts` (RSS) / `app/music/[slug]/page.tsx` (詳細ページのメタデータ) /
`lib/data/site.ts` (サイト名・URL・説明文)。
**URLや説明文を変えたい時は `lib/data/site.ts` を書き換えるだけで全部に反映されます。**

## タイトル

- トップ: `ZERO LABORATORY | FROM ZERO. TO SOMEONE.`
- 曲詳細: `ZERO 「ゼロ」 | ZERO LABORATORY` (テンプレート `%s | ZERO LABORATORY`)

## Description

> ZERO LABORATORY (ゼロラボ) official website. 何者でもない僕らが、音楽で何者かになるまでの過程を記録するブランド。FROM ZERO. TO SOMEONE.

曲詳細ページは曲名・リリース日入りの説明文を自動生成します。

## OpenGraph

| 項目                    | 値                                                              |
| ----------------------- | --------------------------------------------------------------- |
| og:type                 | website                                                         |
| og:site_name / og:title | ZERO LABORATORY \| FROM ZERO. TO SOMEONE.                       |
| og:image                | `/images/logo/ogp.svg` (1200×630) ※曲詳細はジャケットに自動切替 |
| og:locale               | ja_JP                                                           |

> **注意:** X や LINE はSVGのOGP画像を表示できないことがあります。
> 公開前に 1200×630 の PNG/JPG を `public/images/logo/ogp.png` に置き、
> `app/layout.tsx` の `images` のパスを変更してください。

## Twitter Card

- `summary_large_image`。タイトル・説明・画像は OGP と共通。

## JSON-LD (構造化データ)

`app/layout.tsx` で `MusicGroup` スキーマを出力しています。
SNSのURLを `lib/data/site.ts` に入れると `sameAs` に自動反映され、
Googleがバンドの公式アカウントとして認識しやすくなります。

## robots / sitemap

- `app/robots.ts` → `/robots.txt` (全ページ許可 + sitemapの場所)
- `app/sitemap.ts` → `/sitemap.xml` (トップ + 全曲詳細ページを自動列挙)

## RSS

- `app/feed.xml/route.ts` → `/feed.xml`
- LOG (制作日誌) をRSS 2.0で配信。`lib/data/log.ts` に追加すると自動反映。
- `<head>` に `alternates` として登録済み (RSSリーダーが自動検出)。

## 公開後にやること

1. `lib/data/site.ts` の `url` を本番URLに変更 (canonical / OGP / sitemap / RSS に反映)
2. OGP画像をPNG化
3. Google Search Console にサイト登録 → sitemap.xml を送信
