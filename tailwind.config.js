/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ultramarine: {
          50: '#F0F4FF',
          100: '#E0E8FF',
          200: '#C5D0F6',
          300: '#9FB1E5',
          600: '#3B55C9',
          700: '#283D9E',
          800: '#1B2A6B',
          900: '#111A42',
          950: '#0B112B',
        },
        peridot: {
          50: '#F6FCEB',
          100: '#E9F8CE',
          400: '#A8E038',
          500: '#8CC61F',
          700: '#4D7C0F',
          950: '#1D2E06',
        },
        vpink: {
          50: '#FFF0F5',
          100: '#FFE0EB',
          400: '#FF5C93',
          500: '#F23878',
          600: '#D91B5C',
          950: '#3A0B1E',
        },
        surface: {
          dark: '#111A42',
          light: '#F8FAFC',
        },
        gold: {
          50: '#FEF9EB',
          400: '#F5C451',
          700: '#A16207',
        },
      },
      fontFamily: {
        sans: [
          '"Hiragino Sans"',
          '"Hiragino Kaku Gothic ProN"',
          '"Yu Gothic UI"',
          '"Yu Gothic"',
          'Meiryo',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
