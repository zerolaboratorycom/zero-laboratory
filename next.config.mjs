/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静的書き出し: GitHub Pages / Vercel の両方で動作します。
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  images: {
    // GitHub Pagesのサブパス公開でも画像パスが正しくなるカスタムローダー
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
  },
  trailingSlash: true,
};

export default nextConfig;
