/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: "#d4af37",
        primary: "#006600",
        secondary: "#0077b6",
      },
    },
  },
  plugins: [],
};
