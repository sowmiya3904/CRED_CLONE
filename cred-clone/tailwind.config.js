/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        credDark: '#0f0f0f',
        credBlack: '#050505',
        credNeon: '#3b82f6',
      },
      boxShadow: {
        'neopop-flat': '6px 6px 0px 0px #000000',
        'neopop-premium': '10px 10px 0px 0px #111111',
      }
    },
  },
  plugins: [],
}