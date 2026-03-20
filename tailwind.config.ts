import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          "navy-950": "#172554",
          "navy-800": "#1e3a8a",
          "slate-600": "#475569",
          "slate-200": "#e7e8eb",
          "ink-950": "#001736",
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
