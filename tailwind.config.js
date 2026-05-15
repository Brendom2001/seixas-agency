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
          DEFAULT: '#8B5CF6',
          light: '#A78BFA',
          bg: '#09080F',
          section: '#100D1C',
          border: '#1E1830',
          text: '#F9FAFB',
          muted: '#9CA3AF',
        },
      },
      boxShadow: {
        glow: '0 0 30px rgba(139,92,246,0.4)',
        'glow-lg': '0 0 60px rgba(139,92,246,0.5)',
        'glow-sm': '0 0 15px rgba(139,92,246,0.25)',
      },
    },
  },
  plugins: [],
}
