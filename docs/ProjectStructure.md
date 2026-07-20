# ディレクトリ構成

仕様書のディレクトリ構成に準拠しています。

```
zero-laboratory/
├── app/                              # Next.js App Router
│   ├── layout.tsx                    # 全ページ共通レイアウト・メタデータ・JSON-LD・フォント読込
│   ├── page.tsx                      # トップページ (データは lib/cms.ts 経由)
│   ├── music/[slug]/page.tsx         # 曲詳細ページ (静的生成: generateStaticParams)
│   ├── not-found.tsx                 # 404 (寝ているLABOくん)
│   ├── robots.ts / sitemap.ts        # robots.txt / sitemap.xml を静的生成
│   └── feed.xml/route.ts             # LOG の RSS フィード
│
├── components/
│   ├── ui/                           # 再利用UI (Atomic の Atom〜Molecule)
│   │   ├── Button.tsx                # サイト唯一のボタン (outline / accent)
│   │   ├── Reveal.tsx                # スクロールリビール共通ラッパー
│   │   ├── SectionTitle.tsx          # EXPERIMENT No. + 見出し
│   │   ├── AnimatedTitle.tsx         # 行ごとにフェードインする見出し (Hero)
│   │   ├── SocialLinks.tsx           # SNSリンク行 (Member / Contact / Footer 共通)
│   │   ├── StreamingLinks.tsx        # Spotify / Apple Music / YouTube リンク行
│   │   └── XIcon.tsx                 # X (旧Twitter) アイコン
│   ├── layout/                       # ページ全体の骨組み
│   │   ├── Navbar.tsx                # 透明→白背景ナビ (ロゴのみ表示)
│   │   ├── Footer.tsx                # 黒背景フッター
│   │   ├── SmoothScroll.tsx          # Lenis
│   │   └── BackgroundNoise.tsx       # 全面5%ノイズ
│   ├── sections/                     # トップページの各セクション (Organism)
│   │   ├── hero/Hero.tsx, ScrollIndicator.tsx
│   │   ├── manifest/ManifestSection.tsx
│   │   ├── music/LatestMusicSection.tsx, MusicArchive.tsx, MvPlayer.tsx
│   │   ├── live/LiveSection.tsx
│   │   ├── members/MemberSection.tsx
│   │   ├── log/LogSection.tsx
│   │   ├── goods/GoodsSection.tsx
│   │   └── contact/ContactSection.tsx, ContactForm.tsx
│   ├── loading/LoadingScreen.tsx     # ローディング演出
│   ├── cursor/CustomCursor.tsx       # Øカーソル
│   └── labo/LaboCharacter.tsx        # LABOくん (pose × animation)
│
├── hooks/
│   └── useScrolled.ts                # スクロール位置の監視 (Navbar用)
│
├── lib/
│   ├── cms.ts                        # ★データ取得レイヤー (CMS移行時はここだけ書き換える)
│   ├── format.ts                     # 日付フォーマットのユーティリティ
│   └── data/                         # ダミーデータ (TypeScript管理)
│       ├── site.ts                   # サイト名・URL・SNS・メールアドレス
│       ├── music.ts / live.ts / members.ts / log.ts / goods.ts
│
├── types/
│   └── index.ts                      # 全データ型 (仕様書「データ構造」準拠)
│
├── styles/
│   └── globals.css                   # トークン・ノイズ・罫線・カーソル・Markdown表示
│
├── public/
│   ├── images/
│   │   ├── logo/                     # ロゴ・favicon・OGP画像
│   │   ├── members/                  # メンバー写真
│   │   ├── music/                    # ジャケット
│   │   ├── goods/                    # グッズ写真
│   │   ├── live/                     # ライブ写真
│   │   └── labo/                     # LABOくん公式素材の置き場
│   └── fonts/                        # 追加フォント置き場 (基本は@fontsource)
│
├── docs/                             # このドキュメント一式
├── .github/workflows/deploy.yml      # GitHub Pages 自動デプロイ (pnpm)
├── next.config.mjs                   # 静的書き出し・basePath
├── tailwind.config.ts                # デザイントークン (色・フォント・ブレイクポイント)
├── tsconfig.json                     # TypeScript strict
└── package.json                      # pnpm
```

## フォルダの役割まとめ

| フォルダ                        | 役割                        | 触る頻度       |
| ------------------------------- | --------------------------- | -------------- |
| `lib/data/`                     | サイトの中身 (曲・ライブ等) | ★よく触る      |
| `public/images/`                | 画像                        | ★よく触る      |
| `components/sections/`          | 各セクションの見た目        | デザイン変更時 |
| `components/ui,layout,labo,...` | 共通部品                    | ほぼ触らない   |
| `lib/cms.ts`                    | データ取得                  | CMS移行時のみ  |
| `app/`                          | ページの骨組み・SEO・RSS    | SEO変更時      |
