import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: {
        // Text beside the 3D model. BlockWorld switches its camera at the same point.
        side: { raw: "(min-width: 768px) and (min-aspect-ratio: 19/20)" },
      },
      colors: {
        paper: "#E6EBE9",
        sheet: "#F8FAF9",
        ink: "#10201C",
        "ink-soft": "#465A54",
        line: "#C9D3CF",
        pine: "#0E5A48",
        "pine-deep": "#0A2F27",
        "pine-line": "#1F4A40",
        "pine-soft": "#A9C4BB",
        gold: "#F5B335",
        danger: "#A3271B",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(2.25rem, 5.2vw, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        title: ["clamp(1.5rem, 2.4vw, 2.25rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
        lead: ["clamp(1.125rem, 1.35vw, 1.375rem)", { lineHeight: "1.5" }],
      },
      spacing: {
        section: "clamp(6rem, 13vw, 12rem)",
        block: "clamp(3.5rem, 7vw, 6.5rem)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
