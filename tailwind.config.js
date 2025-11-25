/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#10b981',
          foreground: '#ffffff'
        },
      },
      boxShadow: {
        'soft': '0 6px 30px rgba(0,0,0,0.06)'
      }
    },
  },
  plugins: [],
}
