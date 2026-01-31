/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Dark mode base colors (Skeuominimalism)
        background: {
          DEFAULT: "#0f1419",
          card: "#1a1f2e",
          elevated: "#252b3b",
        },
        primary: {
          DEFAULT: "#3b82f6",
          hover: "#2563eb",
          light: "#60a5fa",
        },
        success: {
          DEFAULT: "#10b981",
          hover: "#059669",
          light: "#34d399",
        },
        warning: {
          DEFAULT: "#f59e0b",
          hover: "#d97706",
          light: "#fbbf24",
        },
        danger: {
          DEFAULT: "#ef4444",
          hover: "#dc2626",
          light: "#f87171",
        },
        text: {
          primary: "#f9fafb",
          secondary: "#d1d5db",
          muted: "#9ca3af",
        },
        border: {
          DEFAULT: "#374151",
          light: "#4b5563",
        },
      },
      boxShadow: {
        soft: "0 2px 8px rgba(0, 0, 0, 0.1)",
        "soft-lg": "0 4px 16px rgba(0, 0, 0, 0.15)",
        "inner-soft": "inset 0 2px 4px rgba(0, 0, 0, 0.1)",
        glow: "0 0 20px rgba(59, 130, 246, 0.3)",
        "glow-success": "0 0 20px rgba(16, 185, 129, 0.3)",
        "glow-danger": "0 0 20px rgba(239, 68, 68, 0.3)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};
