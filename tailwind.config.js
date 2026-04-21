export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: "#171717",
        accent: "#00f0ff",
        "accent-glow": "rgba(0, 240, 255, 0.4)",
        textPrimary: "#f5f5f5",
        textSecondary: "#a3a3a3",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
