import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: "#050505",
          panel: "#0d0d0d",
          border: "#1a1a1a",
          text: "#BFBFBF",
          muted: "#8a8a8a",
          accent: "#5b9a6f",
          accentDim: "#4a8a5e",
          accentSoft: "#3d7a52",
          cyan: "#7ab8c4",
          warning: "#c4a35a",
        },
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "Fira Code",
          "Monaco",
          "Courier New",
          "monospace",
        ],
        display: [
          "JetBrains Mono",
          "monospace",
        ],
      },
      animation: {
        "cursor-blink": "blink 1s step-end infinite",
        "scan": "scan 8s linear infinite",
        "fade-in": "fadeIn 0.5s ease-in",
        "slide-up": "slideUp 0.5s ease-out",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        blink: {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(91,154,111,0.3), 0 0 10px rgba(91,154,111,0.2)" },
          "100%": { boxShadow: "0 0 8px rgba(91,154,111,0.4), 0 0 16px rgba(91,154,111,0.2)" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, #080808 1px, transparent 1px), linear-gradient(to bottom, #080808 1px, transparent 1px)",
        "noise": "url('/noise.svg')",
      },
      backgroundSize: {
        "grid": "20px 20px",
      },
    },
  },
  plugins: [],
};

export default config;
