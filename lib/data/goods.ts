import type { Goods } from '@/types';

/**
 * グッズ。handle は Shopify 移行時の product handle に対応します。
 * 画像は public/images/goods/ に置いてください。
 */
export const goods: Goods[] = [
  {
    handle: 'logo-tee-white',
    name: 'ロゴTシャツ (白)',
    nameEn: 'LOGO TEE — WHITE',
    price: 3500,
    image: '/images/goods/tee-white.svg',
    description: '定番の白T。胸にØの一本線ロゴ。',
  },
  {
    handle: 'lab-hoodie-black',
    name: 'ラボパーカー (黒)',
    nameEn: 'LAB HOODIE — BLACK',
    price: 6800,
    image: '/images/goods/hoodie-black.svg',
    description: 'ライブハウスの帰り道のための厚手パーカー。',
  },
  {
    handle: 'labo-kun-keyholder',
    name: 'LABOくん アクリルキーホルダー',
    nameEn: 'LABO-KUN KEYHOLDER',
    price: 800,
    image: '/images/goods/labo-keyholder.svg',
    description: 'ブランドアイコンLABOくんのアクリルキーホルダー。',
  },
  {
    handle: 'sticker-set',
    name: 'ステッカーセット',
    nameEn: 'STICKER SET',
    price: 500,
    image: '/images/goods/sticker.svg',
    description: '機材ケースに貼るための2枚セット。',
  },
  {
    handle: 'original-picks',
    name: 'オリジナルピック (2枚組)',
    nameEn: 'ORIGINAL PICKS',
    price: 400,
    image: '/images/goods/pick.svg',
    description: 'Øの刻印入り。白と赤の2枚組。',
    soldOut: true,
  },
];
