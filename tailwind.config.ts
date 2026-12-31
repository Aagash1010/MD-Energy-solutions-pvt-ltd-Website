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
          DEFAULT: "#073D32",
          50: "#EEF7F4",
          100: "#D4EBE3",
          700: "#0B5344",
          800: "#073D32",
          900: "#042821",
        },
        solar: {
          green: "#16C784",
          greenDark: "#10A36B",
          yellow: "#FFCA48",
          yellowWarm: "#F4B624",
        },
        midnight: {
          DEFAULT: "#07141F",
          light: "#0F2436",
          soft: "#1B354D",
        },
        charcoal: "#17212B",
        surface: {
          DEFAULT: "#F8FAF7",
          alt: "#EEF3EE",
          border: "#D6E2DC",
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
        card: "0 1px 2px rgba(7, 20, 31, 0.04), 0 10px 28px rgba(7, 61, 50, 0.06)",
        elevated: "0 14px 40px rgba(7, 20, 31, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
