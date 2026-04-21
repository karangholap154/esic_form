/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-sky': '#e0f2fe',
        'brand-blue': '#0284c7',
        'brand-purple': '#7e22ce',
        'brand-purple-light': '#f3e8ff',
        'brand-dark': '#0f172a',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

