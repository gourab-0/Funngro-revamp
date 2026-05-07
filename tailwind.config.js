/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0B1120',
        bg2: '#0e1628',
        card: '#111827',
        card2: '#1a2236',
        primary: '#22C55E',
        accent: '#3B82F6',
        textMain: '#F9FAFB',
        textSub: '#9CA3AF',
        textDim: '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
