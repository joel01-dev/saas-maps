/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { 500: "#3b82f6", 600: "#2563eb" },
        secondary: { 500: "#8b5cf6", 600: "#7c3aed" },
        success: { 500: "#10b981" },
        warning: { 500: "#f59e0b" },
        danger: { 500: "#ef4444" }
      }
    },
  },
  plugins: [],
}