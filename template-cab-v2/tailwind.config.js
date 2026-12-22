/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: 'var(--color-dark)',
        primary: 'var(--color-primary)',
        accent: 'var(--color-accent)',
        'accent-text': 'var(--color-accent-text)',
        button: 'var(--color-button)',
        'button-hover': 'var(--color-button-hover)',
        text: 'var(--color-text)',
        'text-muted': 'var(--color-text-muted)',
        'text-on-dark': 'var(--color-text-on-dark)',
        'card-bg': 'var(--color-card-bg)',
        'light-bg': 'var(--color-light-bg)',
        border: 'var(--color-border)',
        'accent-soft': 'var(--color-accent-soft)',
        'pill-bg': 'var(--color-pill-bg)',
        'pill-border': 'var(--color-pill-border)',
        whatsapp: 'var(--color-whatsapp)',
        'whatsapp-hover': 'var(--color-whatsapp-hover)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Montserrat', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
