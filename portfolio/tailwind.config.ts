import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"SF Pro Display"', "Inter", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      colors: { mauve: "#D5B4BD", charcoal: "#4A4A4A", macblue: "#0A84FF" },
    },
  },
  plugins: [],
};
export default config;
