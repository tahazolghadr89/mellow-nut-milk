/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Montserrat", "Helvetica Neue", "Arial", "sans-serif"],
        sans: ["Manrope", "Helvetica Neue", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
