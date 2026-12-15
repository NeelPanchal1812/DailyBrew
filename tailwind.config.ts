import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        frost: "#f2f7fc",
        ink: "#071426",
        brew: "#1769e8",
        amber: "#b9d8ff",
        mist: "#d7e2ef",
        deep: "#071d3b",
        silver: "#b9c6d6",
        electric: "#2f8cff",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-body)"],
      },
      boxShadow: {
        glow: "0 18px 60px rgba(38, 132, 255, .22)",
        card: "0 24px 70px rgba(7, 29, 59, .10)",
      },
    },
  },
  plugins: [],
};

export default config;
