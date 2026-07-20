/** 日付表示のユーティリティ。表記ゆれ防止のため必ずここを使います。 */

/** '2026-06-20' → '2026.06.20' */
export function formatDate(iso: string): string {
  return iso.replaceAll('-', '.');
}

/** '2026-06-20' → '06.20' */
export function formatMonthDay(iso: string): string {
  return iso.slice(5).replace('-', '.');
}

/** '2026-06-20' → '2026.06' (LOGの年月グルーピング用) */
export function formatYearMonth(iso: string): string {
  return iso.slice(0, 7).replace('-', '.');
}
