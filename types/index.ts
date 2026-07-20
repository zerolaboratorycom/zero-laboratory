/**
 * ZERO LABORATORY — データ型定義
 * 仕様書「データ構造」に準拠。CMS移行時 (microCMS / Sanity / Contentful / Notion API) も
 * この型にマッピングすれば UI 側の変更は不要です。
 */

export type SnsLinks = {
  x?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
};

export type Credit = {
  role: string;
  name: string;
};

export type Music = {
  title: string;
  titleEn: string;
  /** 詳細ページのURLになります (/music/[slug]) */
  slug: string;
  type: 'Single' | 'EP' | 'Album';
  /** ジャケット画像 (public/images/music/) */
  cover: string;
  /** YouTube 動画ID (MVがある場合) */
  youtube?: string;
  spotify?: string;
  apple?: string;
  /** 歌詞 (改行区切り) */
  lyrics?: string;
  credits?: Credit[];
  releaseDate: string; // YYYY-MM-DD
  /** LATEST セクションに表示する曲 (1曲のみ true) */
  isLatest?: boolean;
};

export type Member = {
  id: string;
  name: string;
  nameEn: string;
  role: string;
  /** 研究員ナンバー (No.01 など) */
  number: string;
  image: string;
  bio: string;
  sns: SnsLinks;
  /** Favorite Gear */
  gear: string[];
};

export type Live = {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  venue: string;
  open?: string;
  start?: string;
  /** チケット購入リンク */
  ticket?: string;
  /** Google Map リンク */
  mapUrl?: string;
  status: 'upcoming' | 'past';
  /** ライブ写真 (public/images/live/) */
  photo?: string;
};

export type LogCategory = 'Recording' | 'Live' | 'MV' | 'Diary' | 'Equipment';

export type Log = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  category: LogCategory;
  tags: string[];
  thumbnail?: string;
  /** Markdown対応の本文 */
  content: string;
};

export type Goods = {
  /** Shopify 移行時は product handle に対応させます */
  handle: string;
  name: string;
  nameEn: string;
  price: number; // 税込 (円)
  image: string;
  description: string;
  soldOut?: boolean;
};
