export default {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FFCE22",
        "primary-hover": "#FFD84D",
        "background-light": "#F4F4F4",
        "background-dark": "#1F2937",
        "card-light": "#FFFFFF",
        "card-dark": "#374151",
        "text-light": "#1F2937",
        "text-dark": "#F3F4F6",
        "border-light": "#E5E7EB",
        "border-dark": "#4B5563",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
      boxShadow: {
        card: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        "card-hover":
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [],
};
