import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1360px",
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0B1220",
          50: "#F4F6FA",
          100: "#E4E9F2",
          200: "#C3CEE0",
          300: "#95A6C4",
          400: "#5C74A0",
          500: "#374B74",
          600: "#243356",
          700: "#182440",
          800: "#101A30",
          900: "#0B1220",
          950: "#060A14",
        },
        secondary: {
          DEFAULT: "#1E40AF",
          50: "#EEF3FE",
          100: "#DBE6FD",
          200: "#B3C9FA",
          300: "#82A5F5",
          400: "#4F76E4",
          500: "#2E52C7",
          600: "#1E40AF",
          700: "#183389",
          800: "#142A6C",
          900: "#122459",
        },
        accent: {
          DEFAULT: "#3B82F6",
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
        },
        highlight: {
          DEFAULT: "#38BDF8",
          50: "#F0F9FF",
          100: "#E0F2FE",
          200: "#BAE6FD",
          300: "#7DD3FC",
          400: "#38BDF8",
          500: "#0EA5E9",
        },
        surface: "#F8FAFC",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(59,130,246,0.18), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(56, 189, 248, 0.25)",
        card: "0 1px 2px rgba(11,18,32,0.04), 0 12px 32px -12px rgba(11,18,32,0.18)",
        "card-hover": "0 1px 2px rgba(11,18,32,0.06), 0 24px 48px -16px rgba(30,64,175,0.28)",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marquee-reverse 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
