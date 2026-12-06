/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A", // Deep Navy
        secondary: "#059669", // Fresh Emerald Green
        accent: "#F59E0B", // Warm Gold
      },
    },
  },
  plugins: [],
};
