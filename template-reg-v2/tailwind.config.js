/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        marca: {
          DEFAULT: 'var(--cor-primaria)',
          escuro: 'var(--cor-fundo-escuro)',
        },
        destaque: {
          DEFAULT: 'var(--cor-destaque)',
          claro: 'var(--cor-destaque-suave)',
          texto: 'var(--cor-destaque-texto)',
        },
        superficie: {
          clara: 'var(--cor-fundo-claro)',
        },
        botao: {
          DEFAULT: 'var(--cor-botao)',
          hover: 'var(--cor-botao-hover)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
