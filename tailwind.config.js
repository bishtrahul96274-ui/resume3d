/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#050816',
        panel: '#0B1120',
        primary: '#6D5DF6',
        secondary: '#8B5CF6',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        neon: '0 0 60px rgba(109,93,246,0.35)',
      },
    },
  },
  plugins: [],
};
