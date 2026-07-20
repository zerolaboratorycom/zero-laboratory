# ZERO LABORATORY — Official Website

> FROM ZERO. TO SOMEONE.
> 何者でもない僕らが、音楽で何者かになるまで。

ZERO LABORATORY (ゼロラボ) のブランドサイトです。
「情報を見るホームページ」ではなく、ブランドを体験するWeb作品として設計されています。

## 技術構成

- **Next.js 15** (App Router / 静的書き出し)
- **TypeScript** (strict)
- **Tailwind CSS** (Mobile First: 375 / 768 / 1024 / 1440 / 1920)
- **Framer Motion** (スクロールリビール / Øカーソル / LABOくんアニメーション)
- **Lenis** (慣性スクロール)
- **Lucide React**
- **react-markdown** (LOGのMarkdown本文)
- **@fontsource** (Space Grotesk / Inter / Zen Kaku Gothic New / Noto Sans JP をセルフホスティング)
- **pnpm** / ESLint + Prettier / エラー0・警告0

## セットアップ

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## コマンド一覧

| コマンド      | 説明                                    |
| ------------- | --------------------------------------- |
| `pnpm dev`    | 開発サーバー起動                        |
| `pnpm build`  | 本番ビルド (静的サイトが `out/` に生成) |
| `pnpm lint`   | ESLint チェック                         |
| `pnpm format` | Prettier で整形                         |

## ページ構成

| パス                         | 内容                                             |
| ---------------------------- | ------------------------------------------------ |
| `/`                          | トップ (Hero + EXPERIMENT 01〜08 の8セクション)  |
| `/music/[slug]/`             | 曲詳細 (ジャケット / 歌詞 / MV / 配信 / Credits) |
| `/feed.xml`                  | LOG (制作日誌) の RSS                            |
| `/sitemap.xml` `/robots.txt` | SEO用 (自動生成)                                 |

## ドキュメント

すべて `docs/` にあります。

| ファイル                                        | 内容                                                      |
| ----------------------------------------------- | --------------------------------------------------------- |
| [DesignSystem.md](docs/DesignSystem.md)         | ブランド・カラー・フォント・余白・LABOくんのルール        |
| [Components.md](docs/Components.md)             | 全コンポーネントの責務・Props・再利用方法                 |
| [ProjectStructure.md](docs/ProjectStructure.md) | ディレクトリ構成                                          |
| [SEO.md](docs/SEO.md)                           | タイトル / OGP / JSON-LD / RSS などのSEO設計              |
| [Deploy.md](docs/Deploy.md)                     | GitHub Pages / Vercel のデプロイ手順                      |
| [Customize.md](docs/Customize.md)               | 曲・ライブ・メンバー・グッズ・日誌の追加方法 (初心者向け) |
| [Animation.md](docs/Animation.md)               | アニメーション一覧 (場所 / 秒数 / 距離 / Ease)            |

## データの追加

曲・ライブ・メンバー・日誌・グッズはすべて `lib/data/` のTypeScriptファイルで管理しています。
配列に1件追加するだけでサイト (と詳細ページ・RSS・sitemap) に反映されます。

将来 microCMS / Sanity / Contentful / Notion API に移行する場合は
`lib/cms.ts` の中身を書き換えるだけで対応できます (UI側の変更は不要)。
Goods は Shopify Storefront API への接続を想定した `handle` ベースの構造です。

## ライセンス / 素材

- ロゴ・LABOくんは ZERO LABORATORY のブランド素材です。
- 現在のロゴ・写真・ジャケットはプレースホルダーです。差し替え方法は Customize.md を参照してください。

SEE YOU AT LIVE HOUSE.
