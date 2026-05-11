import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        condensed: ['Barlow Condensed', 'sans-serif'],
        sans: ['Barlow', 'sans-serif'],
      },
      colors: {
        // CromoSwap design tokens
        primary:    '#5B3DB5',
        accent:     '#7C5CBF',
        surface:    '#EDE9F7',
        background: '#F5F3FC',
        heading:    '#1E1440',
        muted:      '#6B6485',
        border:     '#C4B8E8',
        success:    '#27AE6B',
        warning:    '#F0A500',
        danger:     '#E53E3E',
        // Rarity tiers
        rarity: {
          ultra:  '#E53E3E',
          rara:   '#5B3DB5',
          escasa: '#F0A500',
          comun:  '#27AE6B',
        },
        // Card themes (for CromoStickerCard)
        card: {
          indigo: {
            from:  '#7C5CBF',
            mid:   '#3D2B8C',
            to:    '#1E1440',
          },
          gold: {
            from:  '#F5C842',
            mid:   '#C89B12',
            to:    '#7A5C00',
          },
          platinum: {
            from:  '#C8C8D8',
            mid:   '#8890A8',
            to:    '#3A3F52',
          },
        },
      },
      borderRadius: {
        cs: '10px',
      },
      scale: {
        97:  '0.97',
        102: '1.02',
        103: '1.03',
      },
      animation: {
        shimmer:   'shimmer 2s infinite ease-in-out',
        cardFloat: 'cardFloat 4s ease-in-out infinite',
        shimmerDiag: 'shimmerDiag 5s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { backgroundPosition: '-1000px 0' },
          '50%':      { backgroundPosition: '1000px 0' },
        },
        cardFloat: {
          '0%, 100%': { transform: 'translateY(0px) rotateX(0deg)' },
          '50%':      { transform: 'translateY(-6px) rotateX(2deg)' },
        },
        shimmerDiag: {
          '0%':   { transform: 'translateX(-100%) skewX(-15deg)', opacity: '0' },
          '50%':  { opacity: '0.6' },
          '100%': { transform: 'translateX(200%) skewX(-15deg)', opacity: '0' },
        },
      },
      transitionTimingFunction: {
        out:    'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
        drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
        snappy: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      dropShadow: {
        card: '0 32px 48px rgba(91,61,181,0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
