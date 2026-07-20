# カスタマイズガイド (初心者向け)

コードが書けなくても大丈夫。ほとんどの更新は
**「`lib/data/` のファイルに1ブロック追加」+「`public/images/` に画像を置く」** だけです。

編集 → 保存 → `git add . && git commit -m "update" && git push` で自動反映されます。

---

## 1. 画像を変更する

| 変えたい画像      | 置き場所                         | 補足                                   |
| ----------------- | -------------------------------- | -------------------------------------- |
| ロゴ (手描きロゴ) | `public/images/logo/logo.svg`    | Navbarに表示。同名で上書きすればOK     |
| favicon           | `public/images/logo/favicon.svg` | ブラウザタブのアイコン                 |
| OGP (シェア画像)  | `public/images/logo/ogp.svg`     | 1200×630。PNG推奨 (SEO.md参照)         |
| ジャケット        | `public/images/music/`           | 正方形 (600×600以上)                   |
| メンバー写真      | `public/images/members/`         | 正方形推奨。自動でモノクロ表示されます |
| ライブ写真        | `public/images/live/`            | 横長 (16:9以上)                        |
| グッズ写真        | `public/images/goods/`           | 正方形                                 |

ファイル名は英数字・ハイフンのみ (例: `zero.jpg`, `live-2026-09.jpg`)。
置いた後、対応するデータファイルのパスを書き換えます (下記参照)。

---

## 2. 新曲・MVを追加する

`lib/data/music.ts` を開き、配列の**一番上**にコピペして書き換えます。

```ts
{
  title: '新曲タイトル',
  titleEn: 'SHINKYOKU',
  slug: 'shinkyoku',                  // 詳細ページのURLになる (英数字とハイフン)
  type: 'Single',                     // 'Single' | 'EP' | 'Album'
  cover: '/images/music/shinkyoku.jpg',
  youtube: 'XXXXXXXXXXX',             // YouTubeのURLの v= の後ろ。MVが無ければ行ごと削除
  spotify: 'https://open.spotify.com/...',
  apple: 'https://music.apple.com/...',
  lyrics: '1行目\n2行目',              // \n が改行。無ければ行ごと削除
  credits: [
    { role: 'Words & Music', name: 'TAKI' },
  ],
  releaseDate: '2026-10-01',
  isLatest: true,                     // ★最新曲に付ける (前の曲の isLatest は消す!)
},
```

これだけで **横スクロール一覧・詳細ページ (/music/shinkyoku/)・sitemap** に自動反映されます。

**ポイント:** `isLatest: true` の曲が LATEST セクションに大きく表示されます。必ず1曲だけに。

---

## 3. ライブを追加する

`lib/data/live.ts` の配列の一番上に追加:

```ts
{
  id: 'exp-005',
  date: '2026-11-23',
  title: 'ZERO LAB. presents「実験005」',
  venue: 'ライブハウス名',
  open: '17:30',
  start: '18:00',
  ticket: 'https://...',              // チケットリンク。無ければ行ごと削除
  mapUrl: 'https://maps.google.com/?q=会場名',  // Google Mapリンク
  status: 'upcoming',                 // 終わったら 'past' に変える
},
```

終演後は `status: 'past'` に変更し、写真があれば `photo: '/images/live/xxx.jpg'` を追加すると
LIVEセクションに大きく表示されます。

---

## 4. メンバーを追加・変更する

`lib/data/members.ts`:

```ts
{
  id: 'yuu',
  name: 'ユウ',
  nameEn: 'YUU',
  role: 'Keyboard',
  number: '05',                       // 研究員ナンバー (連番)
  image: '/images/members/member-05.jpg',
  bio: '自己紹介文。2〜3文くらいがちょうどいい。',
  sns: { x: 'https://x.com/...' },    // 無いSNSは書かなくてOK
  gear: ['Nord Stage 4', 'Prophet-6'],
},
```

---

## 5. グッズを追加する

`lib/data/goods.ts`:

```ts
{
  handle: 'muffler-towel',            // 英数字とハイフン (Shopify移行時の商品IDになる)
  name: 'マフラータオル',
  nameEn: 'MUFFLER TOWEL',
  price: 1500,                        // 数字のみ (¥やカンマ不要)
  image: '/images/goods/towel.jpg',
  description: 'ひとこと説明。',
  soldOut: true,                      // 売り切れの時だけ追加
},
```

### Shopifyに接続したくなったら

`lib/cms.ts` の `getGoods()` を Shopify Storefront API の fetch に置き換えるだけです。
`handle` がShopifyの product handle に対応する設計になっています。

---

## 6. 制作日誌 (LOG) を書く

`lib/data/log.ts` の一番上に追加。**本文はMarkdownが使えます。**

```ts
{
  slug: 'log-2026-07-20',             // 英数字とハイフン (RSSのIDになる)
  title: '今日の記録のタイトル',
  date: '2026-07-20',
  category: 'Recording',   // 'Recording' | 'Live' | 'MV' | 'Diary' | 'Equipment'
  tags: ['新曲', 'スタジオ'],
  thumbnail: '/images/live/xxx.jpg',  // 画像。無ければ行ごと削除
  content: '本文。**太字**や\n\n- リスト\n- [リンク](https://...)\n\nが使えます。',
},
```

追加すると自動で年月ごとにまとまり、RSS (`/feed.xml`) にも配信されます。

---

## 7. お問い合わせフォームを本格運用する

現在は送信ボタンでメールソフトが起動する方式です (サーバー不要)。
フォーム送信サービスに接続する場合 (無料枠あり):

1. https://formspree.io でフォームを作成しURLを取得
2. `components/sections/contact/ContactForm.tsx` の `submit` 関数を以下に変更:

```ts
const submit = async (e: React.FormEvent) => {
  e.preventDefault();
  await fetch('https://formspree.io/f/あなたのID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  });
  alert('送信しました。ありがとうございます!');
};
```

---

## 8. SNS・メールアドレス・サイトURLを変える

`lib/data/site.ts` を書き換えるだけで、Navbar・Contact・Footer・SEO・RSSすべてに反映されます。

---

## 9. LABOくんのポーズ絵を追加する

公式イラスト (`public/images/labo/labo-kun.png`) を全ページで使用中です。
ポーズ別のイラスト (書く・ギター・寝る等) が完成したら:

1. 透過PNGを `public/images/labo/` に置く (例: `writing.png`)
   ※ 顔の白い部分は「透明」ではなく「白で塗った」状態で書き出してください
2. `components/labo/LaboCharacter.tsx` の `POSE_IMAGES` に1行追加:

```ts
const POSE_IMAGES: Partial<Record<LaboPose, string>> = {
  writing: '/images/labo/writing.png',
  sleep: '/images/labo/sleep.png',
};
```

これだけで該当ポーズの使用箇所すべてが自動で切り替わります。
未登録のポーズは standing の絵に傾きをつけて表示されます。

## 9.5 バンドロゴ画像に差し替える

ロゴは入稿済みです。差し替えたい場合は同名で上書きしてください:

| ファイル                            | 用途                                      |
| ----------------------------------- | ----------------------------------------- |
| `public/images/logo/logo-black.png` | 白背景用 (スクロール後のNavbar)           |
| `public/images/logo/logo-white.png` | 黒背景用 (Hero / 最上部のNavbar / Footer) |
| `public/images/logo/ogp.png`        | SNSシェア画像 (1200×630)                  |
| `public/images/logo/favicon.png`    | ブラウザタブのアイコン                    |

**書き出しの注意:** 透過PNGで書き出す際、背景ごと黒く塗りつぶされないよう
プレビューで市松模様 (透明) の上にロゴの形が見えているか確認してください。

## よくあるエラー

| 症状                      | 原因                                                             |
| ------------------------- | ---------------------------------------------------------------- |
| 画面が真っ白 / ビルド失敗 | `,` や `'` の消し忘れ。追加したブロックの最後に `,` があるか確認 |
| 画像が出ない              | パスの先頭の `/` 忘れ、またはファイル名の大文字小文字違い        |
| 最新曲が変わらない        | 古い曲の `isLatest: true` を消し忘れ                             |
| 詳細ページが404           | `slug` に日本語やスペースが入っている                            |

困ったら `pnpm dev` でローカル確認 → エラーメッセージの行番号を見るのが近道です。
