import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#DF0E0E",
        "brand-deep": "#B50707",
        "brand-bright": "#DF0E0E",
        "brand-tint": "#FFF8F8",
        "accent-navy": "#0C31AC",
        "accent-emerald": "#10B981",
        "accent-amber": "#FFB300",
        "dark-bg": "#0C1020",
        "dark-surface": "#141A2E",
        "dark-border": "#232B42",
        "dark-ink": "#FFFFFF",
        "dark-muted": "#94A3B8",
        "light-bg": "#F6F8FB",
        "light-surface": "#FFFFFF",
        "light-border": "#E1E6EE",
        "light-ink": "#0C1020",
        "light-muted": "#757F95",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        "brand-glow": "0 12px 32px rgba(223, 14, 14, 0.24)",
        "brand-glow-lg": "0 20px 48px rgba(223, 14, 14, 0.3)",
        "emerald-glow": "0 12px 32px rgba(16, 185, 129, 0.2)",
        "amber-glow": "0 12px 32px rgba(255, 179, 0, 0.2)",
        "navy-glow": "0 12px 32px rgba(12, 49, 172, 0.2)",
        "card-soft": "0 6px 24px rgba(12, 16, 32, 0.06)",
        "card-dark": "0 8px 30px rgba(0, 0, 0, 0.42)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
