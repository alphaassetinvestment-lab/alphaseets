import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Strict 3-Color System ─────────────────────────────────
           Primary:   Jet Black (#0E0E10) — Structure, Typography, Buttons
           Secondary: Brushed Gold (#C9A227) — Brand Accent, Active, Highlights
           Tertiary:  Crisp White (#FFFFFF) / Pearl (#F7F7F5) — Surfaces
        ────────────────────────────────────────────────────────── */
        primary: {
          DEFAULT: "#0E0E10",
          hover: "#232329",
          muted: "#4A4A52",
          subtle: "#7A7A82",
        },
        secondary: {
          DEFAULT: "#C9A227",
          hover: "#B58E1E",
          light: "#FBF7E9",
          border: "#EEDCA3",
          dark: "#8F6F12",
        },
        tertiary: {
          DEFAULT: "#FFFFFF",
          canvas: "#F7F7F5",
          border: "#E5E5E0",
          hover: "#F0F0EC",
        },
        gold: {
          DEFAULT: "#C9A227",
          50: "#FBF7E9",
          100: "#F5ECCD",
          200: "#EEDCA3",
          300: "#DFC15E",
          400: "#D4AF37",
          500: "#C9A227",
          600: "#B58E1E",
          700: "#8F6F12",
          800: "#6B520D",
          900: "#423207",
          950: "#241A04",
        },
        brand: {
          DEFAULT: "#0E0E10",
          dark: "#0E0E10",
          accent: "#C9A227",
          light: "#FBF7E9",
          border: "#E5E5E0",
        },
      },
      fontFamily: {
        sans: ["'Manrope'", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
        slab: ["'Manrope'", "sans-serif"],
        serif: ["'Manrope'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
