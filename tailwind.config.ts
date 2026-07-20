import type { Config } from 'tailwindcss';

/**
 * ZERO LABORATORY design tokens
 * カラー・フォント・ブレイクポイントは docs/DesignSystem.md のルールに従います。
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    // Mobile First: ベースは375px想定 → 768 / 1024 / 1440 / 1920
    screens: {
      md: '768px',
      lg: '1024px',
      xl: '1440px',
      '2xl': '1920px',
    },
    extend: {
      colors: {
        ink: '#111111', // Primary
        paper: '#FFFFFF', // Background
        sub: '#F5F3EC', // Sub (研究ノートの紙色)
        accent: '#C1121F', // Accent (暗い赤) — 使用は最小限に
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'var(--font-zen-kaku)', 'sans-serif'],
        body: ['var(--font-inter)', 'var(--font-noto-sans-jp)', 'sans-serif'],
        marker: ['var(--font-marker)', 'cursive'], // 手描きマーカー (LABOくんのパーカー文字と同系)
        jp: ['var(--font-zen-kaku)', 'var(--font-noto-sans-jp)', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      maxWidth: {
        site: '72rem', // 1152px — 全セクション共通の最大幅
      },
      transitionTimingFunction: {
        lab: 'cubic-bezier(0.4, 0, 0.2, 1)', // UIトランジション共通
      },
    },
  },
  plugins: [],
};

export default config;
