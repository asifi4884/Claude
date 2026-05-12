import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1D1D1F',
        mist: '#F5F5F7',
        accent: '#0071E3',
        accent2: '#5E5CE6',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Display',
          'SF Pro Text',
          'Inter',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      fontSize: {
        hero: ['clamp(48px, 7vw, 96px)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        display: ['clamp(36px, 4.5vw, 64px)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
      },
      maxWidth: {
        page: '1120px',
        prose: '720px',
      },
      borderRadius: {
        pill: '980px',
      },
      boxShadow: {
        soft: '0 30px 60px rgba(0,0,0,0.08)',
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.28, 0.16, 0.22, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
