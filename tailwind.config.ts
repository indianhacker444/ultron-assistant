import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ultron: {
          bg: "#040407",
          surface: "#0b0d14",
          red: "#ff3046",
          cyan: "#00e5ff",
        },
      },
      boxShadow: {
        "red-glow": "0 0 28px rgba(255, 48, 70, 0.55)",
        "cyan-glow": "0 0 24px rgba(0, 229, 255, 0.35)",
      },
      animation: {
        "spin-slow": "spin 14s linear infinite",
        "spin-reverse": "spin 10s linear infinite reverse",
      },
    },
  },
  plugins: [],
};

export default config;
