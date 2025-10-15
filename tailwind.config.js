/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        "primary-foreground": "#FFFFFF",
        background: "#0F172A",
        foreground: "#E2E8F0",
        border: "#334155",
        accent: "#22D3EE",
        "muted-foreground": "#94A3B8",
        secondary: "#1E293B",
      },
    },
  },
  plugins: [],
};
