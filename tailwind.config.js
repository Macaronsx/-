/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // DramaWave core palette
        dw: {
          black:    '#000000',
          surface:  '#0D0D0D',
          card:     '#141414',
          border:   '#1F1F1F',
          // Pink — all interactive / active elements
          pink:     '#FF2D78',
          'pink-dim':'#FF2D7833',
          // Gold — VIP / premium only
          gold:     '#FFD060',
          'gold-dim':'#FFD06033',
          // Text hierarchy
          text:     '#FFFFFF',
          'text-2': '#AAAAAA',
          'text-3': '#666666',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      borderRadius: {
        pill: '9999px',
      },
    },
  },
  plugins: [],
}
