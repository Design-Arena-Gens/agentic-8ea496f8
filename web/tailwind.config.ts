import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        pitch: {
          50: "#f2f9f5",
          100: "#def1e5",
          200: "#bde2cb",
          300: "#94caaa",
          400: "#6aa183",
          500: "#4f8268",
          600: "#3e6552",
          700: "#315143",
          800: "#293f35",
          900: "#223329",
          950: "#101a16"
        }
      }
    }
  },
  plugins: []
};

export default config;
