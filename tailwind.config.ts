import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        heading: ['var(--font-montserrat)', 'sans-serif'],
        sans: ['var(--font-open-sans)', 'sans-serif'],
      },
      colors: {
        maxwell: {
          crimson: '#8C1D2F',
          crimsonDeep: '#6E1523',
          navy: '#162644',
          navyDeep: '#0E192E',
          gold: '#D99B26',
          goldText: '#9A6810',
          goldSoft: '#F7EBCE',
          ivory: '#FAF8F5',
          slate: '#2B303A',
          muted: '#4A5160',
          line: '#E2DDD5',
        },
      },
    },
  },
  plugins: [],
};

export default config;
