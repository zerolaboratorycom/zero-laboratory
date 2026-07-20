# ZERO LABORATORY — Design System

## 1. ブランドコンセプト

**FROM ZERO. TO SOMEONE.**
何者でもない僕らが、音楽で何者かになるまで。

このサイトは「情報を見る場所」ではなく「世界観に没入する場所」。
デザインの判断に迷ったら、以下の3つに立ち返ります。

1. **Apple のような洗練と余白** — 詰め込まない。1画面1メッセージ。
2. **ライブハウスの空気** — 少しラフ。ノイズ、黒、照明のにじみ。
3. **研究ノートの記録感** — 罫線、日付、通し番号 (EXPERIMENT 01…)、赤いマージン線、手描き感。

サイト全体を貫くモチーフは **「Ø」(ゼロ)** と **「実験の記録」** です。
各セクションは EXPERIMENT 01〜08 の実験記録として番号づけされています。

### NG (絶対にやらない)

テンプレート感 / 企業サイト風 / 派手な3D / グラスモーフィズム / ネオン演出 /
炎・ドクロ等の安っぽいロック表現 / 情報過多 / ぼかし・影 (ナビゲーション)

## 2. カラーパレット

| 名前               | HEX       | Tailwind クラス     | 用途                                                                |
| ------------------ | --------- | ------------------- | ------------------------------------------------------------------- |
| Ink (Primary)      | `#111111` | `text-ink` `bg-ink` | テキスト・フッター背景・線                                          |
| Paper (Background) | `#FFFFFF` | `bg-paper`          | 基本背景                                                            |
| Sub                | `#F5F3EC` | `bg-sub`            | 交互セクションの紙色・ノート背景                                    |
| Accent             | `#C1121F` | `text-accent`       | **最小限のみ**。実験番号 / タグライン / ノートのマージン線 / ホバー |

ルール:

- 背景は完全な白ではなく、`body` に薄いグラデーション + 全面8%ノイズ (`BackgroundNoise`) で紙の質感を出す。
- Accent は1画面に1〜2箇所まで。面で塗らない (線・小さな文字・タグのみ)。
- セクション背景のリズム: Hero(黒) → Manifest(Sub) → Latest(黒) → Live(白) → Music(Sub) → Researchers(白) → Log(黒) → Goods(白) → Contact(Sub) → Footer(黒)。ライブハウスの暗転のように黒を挟む。

## 3. フォント

| 役割              | フォント            | Tailwind                   | 用途                                                                |
| ----------------- | ------------------- | -------------------------- | ------------------------------------------------------------------- |
| Display (英)      | Space Grotesk       | `font-display`             | 見出し・数字・タグライン・ロゴ的表現                                |
| Body (英)         | Inter               | `font-body` (body既定)     | 補足テキスト・UI文字                                                |
| Display/本文 (日) | Zen Kaku Gothic New | `font-jp`                  | 日本語見出し・マニフェスト・日誌                                    |
| Body (日)         | Noto Sans JP        | (font-jp のフォールバック) | 日本語本文                                                          |
| Marker (英)       | Permanent Marker    | `font-marker`              | 実験番号・仮ロゴ・手描きアクセント (LABOくんのパーカー文字と同系統) |

ルール:

- 英語見出しは `tracking-tight`、英語ラベルは `tracking-[0.2em]`〜`tracking-widest2 (0.35em)` で強くトラッキング。
- 日本語本文は `leading-loose` でゆったり組む。
- フォントは @fontsource でセルフホスティング (外部リクエスト無し・font optimization)。

## 4. レスポンシブ / ブレイクポイント

Mobile First (ベース375px想定)。Tailwind の screens を仕様書どおりに定義しています。

| プレフィックス | 幅                        |
| -------------- | ------------------------- |
| (なし)         | 〜767px (375px基準で設計) |
| `md:`          | 768px〜                   |
| `lg:`          | 1024px〜                  |
| `xl:`          | 1440px〜                  |
| `2xl:`         | 1920px〜                  |

## 5. 余白ルール

- セクション縦余白: `py-24` (モバイル) / `md:py-36` (PC)。**これ未満に詰めない。**
- コンテンツ最大幅: `max-w-site` (1152px)。左右 `px-5` / `md:px-8`。
- 見出しとコンテンツの間: `mb-12 md:mb-16` (`SectionTitle` が内包)。
- 要素間はまず `gap-6` 以上から検討。迷ったら広く。

## 6. ボタンルール

ボタンは `components/ui/Button.tsx` の1種類のみ。**枠線ボタン**。

- `variant="outline"`: 通常。ホバーで黒反転。
- `variant="accent"`: 行動喚起 (チケット・送信)。ホバーで赤反転。
- 角丸なし・塗りつぶしなし・影なし。`text-[11px] tracking-[0.2em]`。
- 新しいボタンスタイルを追加しない。必要なら variant を増やす。

## 7. カードルール

- 原則 `border border-ink/10 bg-paper`、影は使わない。角丸なし。
- 区切りは `divide-y divide-ink/10` の罫線で表現する (LIVE / CREDITS)。
- RESEARCHERS はカード禁止 (1人ずつ縦の研究員記録レイアウト)。
- MUSIC はカードグリッド禁止 (横スクロールのアーカイブ)。

## 8. アイコンルール

- 基本は **lucide-react**、サイズ 12〜20px、stroke のまま塗らない。
- X (旧Twitter) のみ自前SVG (`components/ui/XIcon.tsx`)。
- SNSは必ず `SocialLinks` コンポーネント経由で表示する。
- 装飾目的でアイコンを増やさない。意味のある場所 (外部リンク・チケット・地図・SNS) のみ。

## 9. ロゴ使用ルール

- 正式ロゴは手描きロゴ (`logo-black.png` / 黒背景用 `logo-white.png`)。Navbar/Hero/Footerで使用中。
- Navbar はロゴ画像のみ表示 (テキストブランド名は置かない)。
- Ø 単体はシンボルとして使用可 (フッター・ローディング・カーソル)。
- ロゴの変形・色変更は不可。黒 (#111111) または白抜きのみ。

## 10. LABOくん使用ルール

LABOくんは**マスコットではなくブランドアイコン**です。

- 実装: `components/labo/LaboCharacter.tsx` (公式イラスト `public/images/labo/labo-kun.png` を使用)
- Props: `pose` (姿勢) × `animation` (動き) の組み合わせで表現。
- Øの顔にX、黒パーカー。太い一本線のタッチがブランドの基準線。ポーズ別イラストは `POSE_IMAGES` に追加 (Customize.md 9章)。
- ページ/セクションごとにポーズを変える (同じページに同じポーズを2回出さない):

| 場所               | pose        | animation         |
| ------------------ | ----------- | ----------------- |
| トップ (Hero 右下) | `standing`  | `blink` (瞬き)    |
| MANIFEST           | `writing`   | —                 |
| LIVE               | `guitar`    | —                 |
| MUSIC              | `headphone` | —                 |
| GOODS              | `hoodie`    | —                 |
| CONTACT            | `standing`  | `wave` (手を振る) |
| 404                | `sleep`     | —                 |

- `walking` ポーズ / `walk` `idle` アニメーションは演出追加用の予備。
- サイズは控えめに (`w-14`〜`w-40`)。主役はタイポグラフィ。
- 喋らせない。セリフ・吹き出しは付けない。

## 11. アニメーションルール

- **スクロールリビール (仕様): opacity 0→1 / translateY 30→0 / duration 0.7 / easeOut** — 必ず `Reveal` を使う。
- UIトランジション (ホバー等): 0.3s / `ease-lab`。
- カーソル: hover scale 1.4 / click scale 0.8。
- 派手な3D・バウンドは禁止。ホバーは色変化か 1.02〜1.08 倍のスケールまで。
- `prefers-reduced-motion: reduce` では全アニメーションを無効化する (実装済み)。
- 詳細な一覧は `Animation.md` を参照。
