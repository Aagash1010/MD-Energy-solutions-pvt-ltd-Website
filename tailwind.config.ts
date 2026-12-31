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
        // Core Brand Design System
        primary: {
          DEFAULT: "#202A35", // Deep Charcoal
          light: "#2C3947",
          soft: "#384859",
          dark: "#161E26",
        },
        secondary: {
          DEFAULT: "#397C78", // Muted Teal
          50: "#EEF5F4",
          100: "#D8EAE8",
          600: "#397C78",
          700: "#2D6461",
          800: "#234E4C",
        },
        accent: {
          DEFAULT: "#E58B70", // Warm Coral
          light: "#F0A993",
          dark: "#D47457",
          soft: "#FDF2EE",
        },
        ink: {
          primary: "#29333D", // Dark Slate
          secondary: "#5B6570", // High-legibility Muted Grey (AA+ on white & ivory)
          subtle: "#78818A", // Original Muted Grey for large/decorative metadata
          body: "#3A4550", // Crisp, comfortable reading slate on light backgrounds
        },
        surface: {
          DEFAULT: "#F7F7F2", // Soft Ivory
          alt: "#EFEEE7",
          card: "#FFFFFF",
          border: "#E2E1D8",
        },

        // Harmonized aliases so existing semantic references stay consistent
        forest: {
          DEFAULT: "#202A35",
          50: "#EEF5F4",
          100: "#D8EAE8",
          700: "#2C3947",
          800: "#202A35",
          900: "#161E26",
        },
        solar: {
          green: "#397C78",
          greenDark: "#2D6461",
          yellow: "#E58B70",
          yellowWarm: "#D47457",
        },
        midnight: {
          DEFAULT: "#202A35",
          light: "#293542",
          soft: "#364556",
        },
        charcoal: "#29333D",
        sky: {
          tint: "#E6F0EF",
          soft: "#F1F6F5",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        tamil: ["var(--font-tamil)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(32, 42, 53, 0.04), 0 8px 24px -4px rgba(32, 42, 53, 0.06)",
        "card-hover":
          "0 4px 10px rgba(32, 42, 53, 0.06), 0 20px 40px -12px rgba(32, 42, 53, 0.14)",
        elevated: "0 16px 44px -10px rgba(32, 42, 53, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
