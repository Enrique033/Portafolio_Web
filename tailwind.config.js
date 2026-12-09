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
        ivory: '#FBFBFD',
        paper: '#FFFFFF',
        line: '#E4E7EC',
        ink: '#0F172A',
        slate: '#475569',
        cobalt: '#1E40AF',
        teal: '#0F766E',
      },
      boxShadow: {
        soft: '0 1px 3px rgba(15, 23, 42, 0.06), 0 4px 12px -4px rgba(15, 23, 42, 0.04)',
        lift: '0 6px 16px -6px rgba(15, 23, 42, 0.08)',
      },
      fontFamily: {
        sans: ['var(--font-pjs)', 'Plus Jakarta Sans', 'var(--font-inter)', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
