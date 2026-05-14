/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#6366F1',
          light: '#818CF8',
          bg: '#0D0D0D',
          section: '#111827',
          border: '#1F2937',
          text: '#F9FAFB',
          muted: '#9CA3AF',
        },
      },
      boxShadow: {
        glow: '0 0 30px rgba(99,102,241,0.4)',
        'glow-lg': '0 0 60px rgba(99,102,241,0.5)',
        'glow-sm': '0 0 15px rgba(99,102,241,0.25)',
      },
    },
  },
  plugins: [],
}
