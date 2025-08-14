/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['Space Mono', 'monospace'],
      },
      animation: {
        marquee: 'marquee var(--duration) linear infinite',
      },
      keyframes: {
        marquee: {
          to: { transform: 'translateX(calc(-50% - var(--gap)/2))' },
        },
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
};