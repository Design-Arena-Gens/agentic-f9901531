import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          500: "#008080",
          600: "#006f6f",
          700: "#005f5f"
        },
        sunshine: {
          400: "#FFDA63",
          500: "#F7C948",
          600: "#E3B339"
        }
      },
      fontFamily: {
        sans: ["'Open Sans'", "var(--font-open-sans)"],
        display: ["'Open Sans'", "var(--font-open-sans)"]
      },
      boxShadow: {
        glow: "0 10px 30px rgba(0, 128, 128, 0.2)",
        card: "0 12px 25px rgba(0,0,0,0.08)"
      }
    }
  },
  plugins: [],
};

export default config;
