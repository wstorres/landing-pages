/** @type {import('tailwindcss').Config} */
// As cores da marca vêm de src/config.ts e são aplicadas como variáveis CSS
// (veja src/main.tsx). Aqui ligamos essas variáveis às classes do Tailwind.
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
