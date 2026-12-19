/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#050807',
          900: '#0A0F0D',
          800: '#111815',
          700: '#1A2420',
        },
        brand: {
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
        },
        accent: {
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        floatSlow: 'float 10s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
