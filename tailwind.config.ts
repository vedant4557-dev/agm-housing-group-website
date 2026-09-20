import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        agm: {
          red: "#B21E28",
          "red-dark": "#8C1720",
          white: "#FFFFFF",
          off: "#F6F4F1",
          charcoal: "#161514",
          ink: "#2B2A28",
          grey: "#8A8479",
          "grey-light": "#D9D5CE",
          "arch-grey": "#EDEAE5",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      maxWidth: {
        "8xl": "1600px",
      },
      transitionTimingFunction: {
        signature: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
