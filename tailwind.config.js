/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1220",
          soft: "#111A2C",
          line: "#1E2A42",
        },
        paper: {
          DEFAULT: "#F1EDE4",
          dim: "#E7E1D3",
        },
        signal: {
          amber: "#E8A33D",
          green: "#3FA796",
          red: "#D9564F",
          slate: "#94A3B8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(#1E2A42 1px, transparent 1px), linear-gradient(90deg, #1E2A42 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
    },
  },
  plugins: [],
};
