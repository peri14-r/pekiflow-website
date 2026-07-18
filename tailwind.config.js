/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          0: "#070A14",
          1: "#0A0E1A",
          2: "#10162A",
          3: "#161D36",
        },
        teal: {
          DEFAULT: "#14F1D9",
          dim: "#0B8F82",
        },
        ink: {
          hi: "#E8ECF4",
          mid: "#A9B2C4",
          low: "#6B7488",
        },
        line: "#1E2740",
      },
      fontFamily: {
        display: ["var(--font-space)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
    },
  },
  plugins: [],
};
