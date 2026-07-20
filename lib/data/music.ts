import type { Music } from '@/types';

/**
 * 作品データ。新しい曲は配列の先頭に追加してください。
 * slug が詳細ページのURLになります (/music/zero など)。
 * isLatest: true の曲が LATEST セクションに表示されます (1曲のみ)。
 */
export const music: Music[] = [
  {
    title: 'ゼロ',
    titleEn: 'ZERO',
    slug: 'zero',
    type: 'Single',
    cover: '/images/music/zero.svg',
    youtube: 'dQw4w9WgXcQ',
    spotify: 'https://open.spotify.com/',
    apple: 'https://music.apple.com/',
    lyrics:
      '何者でもない朝に\nまだ名前のない歌を\nゼロから鳴らす 震える手で\nいつか誰かに届くまで\n\n実験は続く 失敗も記録して\n昨日の自分を 少しずつ超えて',
    credits: [
      { role: 'Words & Music', name: 'TAKI' },
      { role: 'Arrangement', name: 'ZERO LABORATORY' },
      { role: 'Mix & Mastering', name: 'YOFUKASHI INDUSTRIES' },
      { role: 'Jacket Design', name: 'LABO DESIGN DEPT.' },
    ],
    releaseDate: '2026-06-20',
    isLatest: true,
  },
  {
    title: '記録',
    titleEn: 'KIROKU',
    slug: 'kiroku',
    type: 'Single',
    cover: '/images/music/kiroku.svg',
    youtube: 'dQw4w9WgXcQ',
    spotify: 'https://open.spotify.com/',
    apple: 'https://music.apple.com/',
    lyrics: '消えないように 書き留めた\n今日の音を 今日の熱を',
    credits: [
      { role: 'Words & Music', name: 'TAKI' },
      { role: 'Arrangement', name: 'ZERO LABORATORY' },
    ],
    releaseDate: '2026-03-14',
  },
  {
    title: 'ホワイトノイズ',
    titleEn: 'WHITE NOISE',
    slug: 'white-noise',
    type: 'EP',
    cover: '/images/music/white-noise.svg',
    spotify: 'https://open.spotify.com/',
    apple: 'https://music.apple.com/',
    credits: [{ role: 'Words & Music', name: 'TAKI' }],
    releaseDate: '2025-11-01',
  },
];
