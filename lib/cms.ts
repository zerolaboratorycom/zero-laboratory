/**
 * データ取得レイヤー
 * ------------------------------------------------------------------
 * UI コンポーネントは必ずこのファイルの関数経由でデータを取得します。
 * 将来 microCMS / Sanity / Contentful / Notion API に移行する場合は、
 * この中の実装を fetch に置き換えるだけで、コンポーネント側は無変更で済みます。
 * (Goods は Shopify Storefront API への置き換えも同様に可能です)
 *
 * 例 (microCMS):
 *   export async function getAllMusic(): Promise<Music[]> {
 *     const res = await fetch('https://xxxx.microcms.io/api/v1/music', {
 *       headers: { 'X-MICROCMS-API-KEY': process.env.MICROCMS_API_KEY! },
 *     });
 *     const data = await res.json();
 *     return data.contents.map(mapMicroCmsToMusic);
 *   }
 */
import { music } from '@/lib/data/music';
import { live } from '@/lib/data/live';
import { members } from '@/lib/data/members';
import { log } from '@/lib/data/log';
import { goods } from '@/lib/data/goods';
import type { Goods, Live, Log, Member, Music } from '@/types';

export async function getAllMusic(): Promise<Music[]> {
  return music;
}

export async function getMusicBySlug(slug: string): Promise<Music | undefined> {
  return music.find((m) => m.slug === slug);
}

export async function getLatestMusic(): Promise<Music> {
  return music.find((m) => m.isLatest) ?? music[0];
}

export async function getAllLive(): Promise<Live[]> {
  return live;
}

export async function getMembers(): Promise<Member[]> {
  return members;
}

export async function getLog(): Promise<Log[]> {
  return log;
}

export async function getGoods(): Promise<Goods[]> {
  return goods;
}
