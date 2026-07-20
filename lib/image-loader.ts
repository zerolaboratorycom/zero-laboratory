/**
 * next/image 用カスタムローダー。
 * GitHub Pages のサブパス公開 (basePath) でも画像URLが正しくなるよう、
 * すべての画像パスに NEXT_PUBLIC_BASE_PATH を付けます。
 */
export default function imageLoader({ src }: { src: string }): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return `${basePath}${src}`;
}
