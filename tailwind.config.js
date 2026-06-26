/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          DEFAULT: '#1B2A4A',
          50: '#F8F9FC',
          100: '#EEF1F7',
          200: '#D5DCE9',
          300: '#A8B4CC',
          400: '#6B7A99',
          500: '#3D4F73',
          600: '#1B2A4A',
          700: '#141F38',
          800: '#0F1830',
          900: '#0A1020',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#E8D48B',
          dark: '#9A7B1A',
          50: '#FBF7E8',
        },
        cream: '#FAF8F5',
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 4px 24px rgba(27, 42, 74, 0.08)',
        'card-lg': '0 12px 40px rgba(27, 42, 74, 0.12)',
        royal: '0 4px 20px rgba(201, 162, 39, 0.15)',
      },
    },
  },
  plugins: [],
}
