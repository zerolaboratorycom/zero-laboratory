import type { Member } from '@/types';

/** メンバー紹介。1人ずつ縦に表示されます。 */
export const members: Member[] = [
  {
    id: 'taki',
    name: 'タキ',
    nameEn: 'TAKI',
    role: 'Vocal / Guitar',
    number: '01',
    image: '/images/members/member-01.svg',
    bio: '歌は実験。今日の声は今日しか録れない。深夜の作業と、朝のコーヒーと、ライブハウスの匂いでできている。',
    sns: { x: 'https://x.com/', instagram: 'https://www.instagram.com/' },
    gear: ['Fender Telecaster', 'Shure SM58', '自作VSTプラグイン'],
  },
  {
    id: 'ren',
    name: 'レン',
    nameEn: 'REN',
    role: 'Guitar',
    number: '02',
    image: '/images/members/member-02.svg',
    bio: '歪みの配合を毎晩研究している。理想の音は「壁一枚向こうで鳴っている花火」。',
    sns: { x: 'https://x.com/' },
    gear: ['Gibson Les Paul', 'ProCo RAT', 'Fender Twin Reverb'],
  },
  {
    id: 'sora',
    name: 'ソラ',
    nameEn: 'SORA',
    role: 'Bass',
    number: '03',
    image: '/images/members/member-03.svg',
    bio: '低音は空気。見えないけど全部支えてる。機材車の運転担当。',
    sns: { instagram: 'https://www.instagram.com/' },
    gear: ['Fender Jazz Bass', 'Darkglass B7K'],
  },
  {
    id: 'haru',
    name: 'ハル',
    nameEn: 'HARU',
    role: 'Drums',
    number: '04',
    image: '/images/members/member-04.svg',
    bio: 'BPMより心拍数を信じるタイプ。リハ前のストレッチは欠かさない。',
    sns: { youtube: 'https://www.youtube.com/' },
    gear: ['Canopus RFM', 'Zildjian K Custom', 'VF 5A'],
  },
];
