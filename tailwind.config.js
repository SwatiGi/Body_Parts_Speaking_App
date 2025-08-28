
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class", // enable dark mode support
  theme: {
    extend: {
      colors: {
        mint: '#78e08f',
      },
    },
  },
  plugins: [],
};
