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
        forest: {
          DEFAULT: "#073B2A",
          50: "#EEF6F2",
          100: "#D5EAE0",
          700: "#0B533B",
          800: "#073B2A",
          900: "#04261B",
        },
        solar: {
          green: "#16A34A",
          greenDark: "#11803A",
          yellow: "#FFC928",
          yellowWarm: "#FFB300",
        },
        midnight: {
          DEFAULT: "#0B1628",
          light: "#13233E",
          soft: "#1E3354",
        },
        surface: {
          DEFAULT: "#F7FAF8",
          alt: "#EDF4F0",
          border: "#D8E4DD",
        },
        sky: {
          tint: "#DDF3FF",
          soft: "#EDF8FF",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        tamil: ["var(--font-tamil)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(7, 59, 42, 0.04), 0 8px 24px rgba(7, 59, 42, 0.05)",
        elevated: "0 12px 36px rgba(11, 22, 40, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
