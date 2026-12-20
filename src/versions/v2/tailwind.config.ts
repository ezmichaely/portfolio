import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/versions/v2/**/*.{ts,tsx}",
    "./src/app/(v2)/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      height: {
        "360": "360px",
      },
      width: {
        "360": "360px",
      },
      fontFamily: {
        beaufort: ["var(--font-beaufort)"],
        markpro: ["var(--font-markpro)"],
        inter: ["var(--font-inter)"],
      },
      screens: {
        "3xl": "1920px",
      },
      colors: {
        blues: {
          light: "#3163C4",
          dark: "#193263",
        },
        accent: "#D9D9D9",
        plum: {
          neon: "#C213EE",
          bluish: "#723BE5",
          blue: "#4C16BF",
        },
        mirage: {
          light: "#1C1C27",
          dark: "#191924",
        },
      },
      backgroundImage: {
        submit: "linear-gradient(90deg, #3163C4 0%, #193263 101.7%)",
        reverse: "linear-gradient(90deg, #193263 0%, #3163C4 101.7%)",
      },
    },
  },
  plugins: [forms({ strategy: "base" })],
};

export default config;
