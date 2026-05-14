/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.js",
    "./src/**/*.jsx",
    "./src/**/*.ts",
    "./src/**/*.tsx",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1a5fa8",
        accent: "#f47920",
        success: "#4caf50",
      },
    },
  },
  plugins: [],
}
