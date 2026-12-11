import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF7F2",
        sand: "#E9DDD0",
        nude: "#C5A894",
        gold: "#A58B66",
        mocha: "#62483D",
        espresso: "#292522",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { luxe: "0.28em" },
      maxWidth: { site: "84rem" },
    },
  },
  plugins: [],
};
export default config;
