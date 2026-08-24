import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        stage: {
          black: "#0a0a0a",
          charcoal: "#181414",
          card: "#1f1919",
        },
        latent: {
          red: "#e01a2b",
          deep: "#6e0014",
          ember: "#ff4d3d",
        },
        gold: "#d4af37",
        chalk: "#f3ede1",
      },
      fontFamily: {
        display: [
          '"Arial Narrow"',
          '"Haettenschweiler"',
          '"Impact"',
          '"Oswald"',
          "sans-serif",
        ],
        body: [
          '"Inter"',
          "system-ui",
          "-apple-system",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          '"Roboto Mono"',
          "monospace",
        ],
      },
      boxShadow: {
        glow: "0 0 60px rgba(224, 26, 43, 0.45)",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.4)", opacity: "0" },
          "100%": { transform: "scale(1.4)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        popIn: {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "60%": { transform: "scale(1.08)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        confetti: {
          "0%": { transform: "translateY(-10vh) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(110vh) rotate(720deg)", opacity: "0" },
        },
      },
      animation: {
        pulseRing: "pulseRing 1.8s cubic-bezier(0.2,0.6,0.4,1) infinite",
        marquee: "marquee 22s linear infinite",
        popIn: "popIn 0.5s cubic-bezier(.2,.9,.3,1.2) both",
        confetti: "confetti linear forwards",
      },
    },
  },
  plugins: [],
};

export default config;
