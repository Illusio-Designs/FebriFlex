/** @type {import('tailwindcss').Config} */

// Tokens are exposed as RGB channel CSS vars in globals.css so that
// Tailwind opacity modifiers (e.g. bg-brand-600/40) work correctly.
const withVar = (v) => `rgb(var(${v}) / <alpha-value>)`;

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Brand — Deep Navy #00006B
        brand: {
          50: withVar("--brand-50"),
          100: withVar("--brand-100"),
          200: withVar("--brand-200"),
          400: withVar("--brand-400"),
          600: withVar("--brand-600"),
          700: withVar("--brand-700"),
          900: withVar("--brand-900"),
        },
        // Accent — Eco Green #32CC32
        eco: {
          100: withVar("--eco-100"),
          300: withVar("--eco-300"),
          500: withVar("--eco-500"),
          600: withVar("--eco-600"),
          700: withVar("--eco-700"),
        },
        ink: withVar("--ink"),
        "ink-soft": withVar("--ink-soft"),
        muted: withVar("--muted"),
        line: withVar("--line"),
        "line-strong": withVar("--line-strong"),
        surface: withVar("--surface"),
        "surface-soft": withVar("--surface-soft"),
        paper: withVar("--paper"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        pill: "999px",
        "4xl": "2rem",
      },
      boxShadow: {
        card: "0 24px 60px -28px rgba(0, 0, 30, 0.28)",
        lift: "0 12px 30px -12px rgba(0, 0, 30, 0.18)",
        pop: "0 18px 50px -16px rgba(0, 0, 30, 0.30)",
        glow: "0 18px 50px -12px rgba(50, 204, 50, 0.40)",
      },
      maxWidth: {
        container: "1280px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease both",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
