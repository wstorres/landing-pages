/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#0B0E14',
          elevated: '#0F172A',
          card: '#111827',
          'card-hover': '#172033',
          line: '#1E293B',
        },
        brand: {
          DEFAULT: '#B8965A',
          light: '#C9A96E',
          dark: '#9A7B46',
        },
        cta: {
          DEFAULT: '#1F7A4D',
          hover: '#258E5A',
          ink: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#F4F3EF',
          muted: '#B4BAC6',
        },
        danger: {
          DEFAULT: '#B91C1C',
          soft: '#F87171',
        },
        warning: {
          DEFAULT: '#B45309',
          soft: '#E2C383',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
