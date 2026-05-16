/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./App.jsx",
    "./main.jsx",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#0a0a1a',
        'accent-pink': '#ff006e',
        'accent-gold': '#ffd60a',
        'accent-purple': '#b537f2',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
