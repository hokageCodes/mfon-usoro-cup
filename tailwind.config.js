import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        /* Brand */
        primary: {
          DEFAULT: "#0F3D2E", // deep tennis green
          50: "#E6F4EF",
          100: "#C3E5D8",
          200: "#9DD6BF",
          300: "#6FBFA0",
          400: "#3EA57E",
          500: "#1F7A5C",
          600: "#155E47",
          700: "#0F3D2E",
          800: "#0B2E22",
          900: "#061F16",
        },

        accent: {
          DEFAULT: "#F5C518", // gold
          50: "#FFF8E1",
          100: "#FFECB3",
          200: "#FFE082",
          300: "#FFD54F",
          400: "#FFCA28",
          500: "#F5C518",
          600: "#D4A514",
          700: "#B38C10",
          800: "#8F6F0C",
          900: "#6B5208",
        },

        /* Neutral UI */
        surface: "#F9FAF9",
        border: "#E5E7EB",

        /* Status */
        success: "#16A34A",
        warning: "#F59E0B",
        danger: "#DC2626",
      },

      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        display: ["Poppins", ...defaultTheme.fontFamily.sans],
      },

      boxShadow: {
        soft: "0 8px 24px rgba(0,0,0,0.06)",
        card: "0 4px 20px rgba(0,0,0,0.08)",
        focus: "0 0 0 3px rgba(245,197,24,0.35)",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },

      backgroundImage: {
        "hero-gradient":
          "linear-gradient(to bottom, rgba(0,0,0,0.65), rgba(0,0,0,0.25))",
        "primary-gradient":
          "linear-gradient(135deg, #0F3D2E 0%, #1F7A5C 100%)",
      },
    },
  },
  plugins: [],
}

