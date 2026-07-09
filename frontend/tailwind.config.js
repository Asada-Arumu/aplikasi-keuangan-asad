/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ledger: {
          bg: "#F6F4EE",
          ink: "#1F2A24",
          line: "#D8D2C2",
        },
        forest: {
          50: "#EEF4EF",
          100: "#D3E3D6",
          400: "#3E7A54",
          600: "#1F4D32",
          700: "#173A26",
        },
        gold: {
          400: "#C89B3C",
          500: "#B08628",
        },
        rust: {
          400: "#B4553F",
          500: "#9C4432",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
