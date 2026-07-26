import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Near-black canvas — primarily black/white design.
        ink: {
          950: "#06070b",
          900: "#0a0b11",
          800: "#0f1018",
          700: "#15161f",
          600: "#1c1d28",
        },
        // DRACO brand violet — used sparingly as an accent.
        brand: {
          50: "#f3effe",
          100: "#e4d9fd",
          200: "#c8b3fb",
          300: "#a884f6",
          400: "#8b5cf6",
          500: "#7c3aed",
          600: "#6d28d9",
          700: "#5b21b6",
          800: "#4c1d95",
          900: "#3b1473",
        },
        lavender: "#c4b5fd",
        platinum: "#e6e7ec",
        steel: "#8c92a4",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        label: "0.28em",
      },
      boxShadow: {
        glow: "0 0 50px -16px rgba(124, 58, 237, 0.5)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "scan-down": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(900%)" },
        },
        rise: {
          "0%": { transform: "translateY(25%)", opacity: "0" },
          "40%": { opacity: "0.55" },
          "100%": { transform: "translateY(-35%)", opacity: "0" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-1.5%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease forwards",
        float: "float 7s ease-in-out infinite",
        "scan-down": "scan-down 4.5s linear infinite",
        rise: "rise 7s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
