import type { Log } from '@/types';

/**
 * 制作日誌。新しい記録は配列の先頭に追加してください。
 * content は Markdown で書けます (見出し・太字・リスト・リンク等)。
 */
export const log: Log[] = [
  {
    slug: 'vocal-take-23',
    title: '新曲のボーカル録り。テイク23。',
    date: '2026-07-02',
    category: 'Recording',
    tags: ['新曲', 'ボーカル'],
    content:
      'サビの一音のために**23回**歌った。22回目までは全部違った。\n\nこういう夜のことを、たぶん一生覚えている。\n\n- コンデンサとダイナミック両方で録って比較\n- 最終的に選んだのはダイナミックの方だった',
  },
  {
    slug: 'zero-mv-release',
    title: '「ゼロ」MV公開しました。',
    date: '2026-06-21',
    category: 'MV',
    tags: ['ゼロ', 'MV'],
    thumbnail: '/images/music/zero.svg',
    content:
      '照明ゼロのライブハウスで、**懐中電灯だけ**で撮った。\n\n予算はなかったけど、アイデアはあった。それで十分だと思えた。\n\n[YouTubeで見る](https://www.youtube.com/)',
  },
  {
    slug: 'experiment-002-report',
    title: '実験002、終了。',
    date: '2026-05-25',
    category: 'Live',
    tags: ['ワンマン', 'RAD HALL'],
    thumbnail: '/images/live/live-photo.svg',
    content:
      '初ワンマン。\n\nフロアの一番後ろで腕を上げてくれた人へ。あなたのおかげで、僕らは少しだけ何者かになれました。',
  },
  {
    slug: 'secondhand-comp',
    title: '中古で買ったコンプの話。',
    date: '2026-04-30',
    category: 'Equipment',
    tags: ['機材', 'レコーディング'],
    content:
      'スタジオの隅で埃をかぶっていた一台。通しただけで声が前に出る。\n\n機材にも第二の人生がある。',
  },
  {
    slug: 'why-zero',
    title: 'なぜ「ゼロ」なのか。',
    date: '2026-04-02',
    category: 'Diary',
    tags: ['ブランド'],
    content:
      '何者でもないことは、弱点じゃなくて実験の自由だと思う。\n\nだからバンド名に **ZERO** を置いた。ここから先は全部記録していく。',
  },
];
