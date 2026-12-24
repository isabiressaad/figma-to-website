import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        limestone: "#EDEFEA",
        snow: "#FFFFFF",
        juniper: { DEFAULT: "#1E3A2F", deep: "#142A21" },
        ochre: { DEFAULT: "#B9852A", soft: "#E9D3A6" },
        shale: "#56645E",
        ridge: "#C9D0C8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial Narrow", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
};
export default config;
