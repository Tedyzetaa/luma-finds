/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#FAFAF8",
        secondary: "#F2F4F5",
        text: "#1F2933",
        textmuted: "#6B7280",
        brand: "#AFCFE8",
        accent: "#CFE8DF",
        cta: "#4A90E2",
        buttonText: "#FFFFFF",
        ink: "#1F2933",
        inkmuted: "#6B7280",
        gold: "#AFCFE8",
        goldsoft: "#CFE8DF",
        green: "#4A90E2",
        greendark: "#3166B2",
        growth: "#4A90E2",
        sky: "#AFCFE8",
        alert: "#B45309",
        line: "#D9E1E5"
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-plexmono)", "monospace"]
      },
      borderRadius: {
        card: "18px"
      },
      boxShadow: {
        card: "0 1px 2px rgba(32,36,31,0.04), 0 8px 24px -12px rgba(32,36,31,0.12)",
        lift: "0 20px 40px -18px rgba(32,36,31,0.28)"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" }
        },
        rise: {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
        rise: "rise 0.5s cubic-bezier(.2,.7,.3,1) both"
      }
    }
  },
  plugins: []
};
