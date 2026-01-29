/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'tech-gold': '#FFD700',
        'tech-dark': '#0a0a0a',
        'tech-light': '#D0F6FF',
      },
    },
  },
  plugins: [],
}
