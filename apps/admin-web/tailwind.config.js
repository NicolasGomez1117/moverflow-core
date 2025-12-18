/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'utrucking-blue': '#3b82f6',
        'utrucking-purple': '#8b5cf6',
      },
    },
  },
  plugins: [],
}
