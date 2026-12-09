/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#0A0A0A',
        paper: '#11120F',
        line: '#2A2B25',
        ink: '#F4F4F0',
        slate: '#A5A69E',
        cobalt: '#CCFF00',
        teal: '#CCFF00',
      },
      boxShadow: {
        soft: '0 10px 40px rgba(0, 0, 0, 0.24)',
        lift: '0 20px 60px rgba(0, 0, 0, 0.36)',
      },
      fontFamily: {
        sans: ['var(--font-pjs)', 'Plus Jakarta Sans', 'var(--font-inter)', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
