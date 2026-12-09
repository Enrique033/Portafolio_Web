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
        smoke: '#FAFAFA',
        cobalt: '#1D4ED8',
        'cobalt-hover': '#1E40AF',
        ink: '#111827',
        slate: '#4B5563',
        border: '#E5E7EB',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(17, 24, 39, 0.04), 0 12px 32px -12px rgba(17, 24, 39, 0.06)',
        lift: '0 4px 12px -4px rgba(17, 24, 39, 0.06)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
