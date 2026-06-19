import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#f4f7fb',
        muted: '#9aa4b2',
        paper: '#090d13',
        line: 'rgba(148, 163, 184, 0.18)',
        surface: '#111827',
        surface2: '#172033',
        ocean: '#67e8f9',
        ember: '#fbbf24',
        violet: '#a78bfa'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 24px 70px rgba(0, 0, 0, 0.32)'
      }
    }
  },
  plugins: []
} satisfies Config;
