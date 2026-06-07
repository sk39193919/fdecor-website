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
        gold: "#C9A84C",
        "gold-light": "#E2C47A",
        "gold-dark": "#A8882F",
        charcoal: "#0D0D0D",
        "charcoal-2": "#141414",
        "charcoal-3": "#1C1C1C",
        "charcoal-4": "#252525",
        cream: "#F5F0E8",
        "cream-muted": "#BEB5A8",
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
    },
  },
  plugins: [],
};
export default config;
