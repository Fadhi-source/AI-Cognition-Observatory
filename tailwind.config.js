/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./frontend/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'glow': '0 0 15px rgba(0, 240, 255, 0.4)',
        'amber-glow': '0 0 15px rgba(255, 184, 0, 0.4)',
        'pulse-glow': '0 0 15px rgba(191, 0, 255, 0.4)',
      }
    },
  },
  plugins: [],
}
