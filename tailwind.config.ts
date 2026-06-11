import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#243757",
        teal: "#1A6D67",
        cream: "#FFF6EA",
        beige: "#DAD5B7",
        "pink-soft": "#FFDEE4",
        "pink-pale": "#F4D9E4",
        "pink-card": "#FADCE3",
        "blue-card": "#A9D7E6",
        "cta-green": "#24C73A",
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Quicksand", "sans-serif"],
        button: ["Sora", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
