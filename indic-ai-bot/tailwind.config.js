/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'DM Sans', 'ui-sans-serif', 'system-ui'],
        mono: ['IBM Plex Mono', 'JetBrains Mono', 'ui-monospace', 'SFMono-Regular'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 0 35px rgba(0,245,255,0.15)',
        neon: '0 0 24px rgba(0,245,255,0.35)',
      },
    },
  },
  plugins: [],
};
