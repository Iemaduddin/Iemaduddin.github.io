/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: {
          950: "#040809",
          900: "#060c0d",
          850: "#091112",
          800: "#0c1618",
          700: "#122224",
          600: "#1a2e31",
        },
        accent: {
          50: "#ecfdf9",
          100: "#cffaf1",
          200: "#a1f2e4",
          300: "#6ee7d3",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
        display: ["Sora", ...defaultTheme.fontFamily.sans],
        mono: ['"JetBrains Mono"', "ui-monospace", ...defaultTheme.fontFamily.mono],
      },
      keyframes: {
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.7" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 22s linear infinite",
        float: "float 7s ease-in-out infinite",
        "pulse-glow": "pulse-glow 5s ease-in-out infinite",
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(20, 184, 166, 0.45)",
        "glow-sm": "0 0 30px -10px rgba(20, 184, 166, 0.5)",
      },
    },
  },
  plugins: [],
};
