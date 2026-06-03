import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./constants/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        foreground: "#FFFFFF",
        border: "#3A3A36",
        input: "#3A3A36",
        ring: "#C6A96B",
        card: {
          DEFAULT: "#242421",
          foreground: "#FFFFFF",
        },
        primary: {
          DEFAULT: "#C6A96B",
          foreground: "#101010",
        },
        secondary: {
          DEFAULT: "#2D2D2A",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#777777",
          foreground: "#A1A1A1",
        },
        accent: {
          DEFAULT: "#C6A96B",
          foreground: "#101010",
        },
        destructive: {
          DEFAULT: "#B45353",
          foreground: "#FFFFFF",
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      fontFamily: {
        sans: ["Inter", "Arial", "Helvetica", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
