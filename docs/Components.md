# コンポーネント設計書

Atomic Design を意識した3層構成です。
データを持つのは `lib/data/`、取得は `lib/cms.ts`、表示はコンポーネント、という分離を徹底しています。

- **Atom / Molecule** → `components/ui/`
- **Organism (セクション)** → `components/sections/`
- **Template / 全体機構** → `components/layout/` `loading/` `cursor/` `labo/`

## 一覧

| コンポーネント                      | 種別   | 責務                                  |
| ----------------------------------- | ------ | ------------------------------------- |
| `ui/Button`                         | Server | サイト唯一のボタン (outline / accent) |
| `ui/Reveal`                         | Client | スクロールリビール共通化              |
| `ui/SectionTitle`                   | Server | EXPERIMENT No. 付き見出し             |
| `ui/AnimatedTitle`                  | Client | 行ごとフェードインの見出し            |
| `ui/SocialLinks`                    | Server | SNSリンク行                           |
| `ui/StreamingLinks`                 | Server | 配信リンク行                          |
| `ui/XIcon`                          | Server | Xアイコン                             |
| `layout/Navbar`                     | Client | 透明→白背景ナビ・モバイルメニュー     |
| `layout/Footer`                     | Server | 黒背景フッター                        |
| `layout/SmoothScroll`               | Client | Lenis慣性スクロール                   |
| `layout/BackgroundNoise`            | Server | 5%ノイズ                              |
| `loading/LoadingScreen`             | Client | ローディング演出                      |
| `cursor/CustomCursor`               | Client | Øカーソル                             |
| `labo/LaboCharacter`                | Client | LABOくん (pose × animation)           |
| `sections/hero/Hero`                | Client | 100vhファーストビュー                 |
| `sections/hero/ScrollIndicator`     | Client | SCROLL点滅表示                        |
| `sections/manifest/ManifestSection` | Server | 01: ブランド思想                      |
| `sections/music/LatestMusicSection` | Server | 02: 最新曲                            |
| `sections/music/MusicArchive`       | Server | 04: 作品横スクロール                  |
| `sections/music/MvPlayer`           | Client | MV遅延読み込みプレイヤー              |
| `sections/live/LiveSection`         | Server | 03: ライブ一覧・写真                  |
| `sections/members/MemberSection`    | Server | 05: メンバー縦表示                    |
| `sections/log/LogSection`           | Server | 06: 制作日誌 (Markdown)               |
| `sections/goods/GoodsSection`       | Server | 07: グッズ                            |
| `sections/contact/ContactSection`   | Server | 08: 連絡先                            |
| `sections/contact/ContactForm`      | Client | お問い合わせフォーム                  |

## Props 詳細

### `LaboCharacter`

```ts
pose?: 'standing' | 'walking' | 'writing' | 'guitar' | 'headphone' | 'hoodie' | 'sleep'
animation?: 'blink' | 'walk' | 'wave' | 'idle' | 'none'
className?: string   // 幅はここで指定 (例: "w-16")
title?: string       // アクセシビリティ用ラベル。'' で装飾扱い
```

姿勢 (pose) と動き (animation) は独立して組み合わせられます。
例: `<LaboCharacter pose="standing" animation="wave" />` = 立って手を振る。
reduced-motion 時はアニメーションが自動で無効になります。

### `Reveal`

```ts
children: ReactNode
delay?: number       // 秒。リスト要素をずらす時 (例: i * 0.08)
className?: string
```

「opacity 0→1 / y 30→0 / 0.7s / easeOut」を全サイト共通で提供。
**新しい要素を追加する時は必ずこれで包む** (アニメーションのバラつき防止)。

### `Button`

```ts
href?: string                    // 指定でリンク化 (http/mailtoは新規タブ等を自動処理)
variant?: 'outline' | 'accent'   // accent は行動喚起 (チケット・送信) のみ
type?: 'button' | 'submit'
onClick?: () => void
```

### `SectionTitle`

```ts
no: string; // 実験番号 "01"〜"08"
title: string; // 英語見出し (例: "MANIFEST")
titleJa: string; // 日本語ラベル (例: "ブランド思想")
```

### `AnimatedTitle`

```ts
lines: string[]   // 行ごとの配列 (例: ['ZERO', 'LABORATORY'])
delay?: number
```

### `SocialLinks` / `StreamingLinks`

```ts
<SocialLinks sns={SnsLinks} size={20} />      // 存在するSNSだけ描画
<StreamingLinks music={Pick<Music, 'spotify'|'apple'|'youtube'>} />
```

### `MvPlayer`

```ts
youtubeId: string;
cover: string;
title: string;
```

クリックまで iframe を読み込まないファサード。LATESTと詳細ページで再利用。

### セクション (データを受け取るもの)

| コンポーネント       | Props               | 由来 (lib/cms.ts)  |
| -------------------- | ------------------- | ------------------ |
| `LatestMusicSection` | `music: Music`      | `getLatestMusic()` |
| `MusicArchive`       | `releases: Music[]` | `getAllMusic()`    |
| `LiveSection`        | `events: Live[]`    | `getAllLive()`     |
| `MemberSection`      | `members: Member[]` | `getMembers()`     |
| `LogSection`         | `entries: Log[]`    | `getLog()`         |
| `GoodsSection`       | `items: Goods[]`    | `getGoods()`       |

## 構造の約束ごと

- セクションは必ず `<section id="..."> → max-w-site コンテナ → SectionTitle → 内容` の順。
- Client Component (`'use client'`) はアニメーション・状態が必要な場合のみ。
- 色・フォント・easeはTailwindトークン以外を直接書かない。
- 日付表示は必ず `lib/format.ts` を使う (表記ゆれ防止)。
- 新セクションは `components/sections/新名前/` にフォルダを作り、`app/page.tsx` に1行追加。
