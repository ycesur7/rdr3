/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        'western': ['Rye', 'serif'],
        'cinzel': ['Cinzel', 'serif']
      },
      colors: {
        'western': {
          brown: '#5C4033',
          sand: '#C2B280',
          blood: '#8B0000',
          gold: '#D4AF37'
        }
      }
    },
  },
  plugins: [],
}
