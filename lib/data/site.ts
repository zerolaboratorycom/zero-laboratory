/** サイト全体の設定。URL や SNS はここを書き換えるだけで全ページに反映されます。 */
export const site = {
  name: 'ZERO LABORATORY',
  shortName: 'ZERO LAB.',
  nameJa: 'ゼロラボ',
  tagline: 'FROM ZERO. TO SOMEONE.',
  taglineJa: '何者でもない僕らが、音楽で何者かになるまで。',
  description:
    'ZERO LABORATORY (ゼロラボ) official website. 何者でもない僕らが、音楽で何者かになるまでの過程を記録するブランド。FROM ZERO. TO SOMEONE.',
  /** 本番公開URL (デプロイ先に合わせて変更してください) */
  url: 'https://yofukashi-industries.github.io/zero-laboratory',
  contactEmail: 'contact@zerolaboratory.example',
  sns: {
    x: 'https://x.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
  },
} as const;
