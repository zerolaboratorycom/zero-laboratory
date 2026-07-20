/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静的書き出し: GitHub Pages / Vercel の両方で動作します。
  output: 'export',
  // GitHub Pages のプロジェクトページで公開する場合は
  // 環境変数 NEXT_PUBLIC_BASE_PATH="/リポジトリ名" を設定してください (docs/Deploy.md 参照)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
