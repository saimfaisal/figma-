/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-purple": "#6B4EFF",
        "brand-orange": "#FF7B54",
        "brand-cream": "#FFF8F3",
        "brand-border": "#E2E2E2",
        "foreground": "#333333",
        "primary-foreground": "#FFFFFF",
      },
    },
  },
  plugins: [],
}
