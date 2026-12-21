/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#fbfaf7",
          soft: "#fdfcfa",
          warm: "#f4f2ec",
          mist: "#f1efea",
          border: "#ebe9e4",
          line: "#d9d7d2",
        },
        ink: {
          DEFAULT: "#121212",
          deep: "#141414",
          charcoal: "#1b1b1b",
          muted: "#6f6e6a",
          subtle: "#8b8a87",
        },
        pastel: {
          lime: "#c8f06a",
          lavender: "#b7a3f9",
          amber: "#ffad6e",
          sky: "#8bb5f8",
          rose: "#f797b5",
          mint: "#6adbc0",
        },
      },
      fontFamily: {
        serif: ['"Newsreader"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        pill: "inset 0 0 0 1px #ebe9e4, 0 1px 2px rgba(0,0,0,0.03)",
        "pill-active": "0 1px 2px rgba(0,0,0,0.06), 0 4px 10px -4px rgba(0,0,0,0.08)",
        card: "0 1px 0 rgba(255,255,255,0.9) inset, 0 0 0 1px rgba(0,0,0,0.04), 0 22px 44px -24px rgba(40,35,25,0.22)",
        "card-hover": "0 1px 0 rgba(255,255,255,0.95) inset, 0 0 0 1px rgba(0,0,0,0.06), 0 28px 54px -24px rgba(40,35,25,0.3)",
        cta: "0 12px 28px -12px rgba(0,0,0,0.48)",
      },
    },
  },
  plugins: [],
};
