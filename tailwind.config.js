/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nude: "#F5EDE3",
        "nude-dark": "#EAD9C7",
        "nude-deeper": "#D4B896",
        brown: {
          50: "#FAF5EE",
          100: "#F0E4D0",
          200: "#DCC4A0",
          300: "#C9A472",
          400: "#B8884A",
          500: "#8B5E3C",
          600: "#6D4A2F",
          700: "#523822",
          800: "#3A2716",
          900: "#21160B",
        },
        gold: {
          light: "#F0D080",
          DEFAULT: "#C9A84C",
          dark: "#9A7A30",
        },
        cream: "#FDFAF6",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'Jost'", "sans-serif"],
        accent: ["'Playfair Display'", "serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "ticker": "ticker 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
