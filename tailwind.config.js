/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        poster: ['"Oswald"', '"DIN Condensed"', '"Arial Narrow"', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', '"Noto Serif SC"', 'serif'],
        serifCn: ['"Noto Serif SC"', '"Songti SC"', '"STSong"', 'Georgia', 'serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
