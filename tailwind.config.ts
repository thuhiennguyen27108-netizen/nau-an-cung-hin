import type { Config } from "tailwindcss";

// Bảng màu Hìn – giữ đồng bộ với demo/index.html (tailwind.config trong thẻ script)
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8EF",
        beige: "#EADCCB",
        wood: { DEFAULT: "#8B6248", dark: "#6E4A35", light: "#B08467" },
        olive: { DEFAULT: "#87936A", dark: "#6B7652", light: "#DDE2CF" },
        terra: { DEFAULT: "#C9825B", dark: "#B06A44", light: "#F4DCCB" },
        ink: { DEFAULT: "#3D342E", soft: "#6B5E55" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "Be Vietnam Pro", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Baloo 2", "Be Vietnam Pro", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(61,52,46,0.25)",
        lift: "0 18px 40px -14px rgba(61,52,46,0.35)",
      },
      borderRadius: { "4xl": "2rem" },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(12px)" }, "100%": { opacity: "1", transform: "none" } },
        pop: { "0%": { transform: "scale(.85)", opacity: "0" }, "100%": { transform: "scale(1)", opacity: "1" } },
      },
      animation: {
        "fade-up": "fade-up .5s ease-out both",
        pop: "pop .2s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
