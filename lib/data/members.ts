import type { Member } from '@/types';

/**
 * メンバー紹介。1人ずつ縦に表示されます。
 * bio (自己紹介) / sns / gear (好きな機材) は書いた分だけ表示されます。
 * あとで追加するときは '' の中に書くだけでOK (docs/Customize.md 参照)。
 */
export const members: Member[] = [
  {
    id: 'taki',
    name: 'たき',
    nameEn: 'TAKI',
    role: 'Vocal',
    number: '01',
    image: '/images/members/member-01.svg',
    bio: '',
    sns: {
      // 例: x: 'https://x.com/xxxx',
    },
    gear: [
      // 例: 'Fender Telecaster',
    ],
  },
  {
    id: 'mashu',
    name: 'ましゅ',
    nameEn: 'MASHU',
    role: 'Guitar',
    number: '02',
    image: '/images/members/member-02.svg',
    bio: '',
    sns: {},
    gear: [],
  },
  {
    id: 'natsuki',
    name: 'なつき',
    nameEn: 'NATSUKI',
    role: 'Bass',
    number: '03',
    image: '/images/members/member-03.svg',
    bio: '',
    sns: {},
    gear: [],
  },
  {
    id: 'hamo',
    name: 'はも',
    nameEn: 'HAMO',
    role: 'Drums',
    number: '04',
    image: '/images/members/member-04.svg',
    bio: '',
    sns: {},
    gear: [],
  },
];
