/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
      },
      keyframes: {
        shake: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "20%": { transform: "translate(-3px, 2px) rotate(-4deg)" },
          "40%": { transform: "translate(3px, -2px) rotate(4deg)" },
          "60%": { transform: "translate(-2px, 3px) rotate(-2deg)" },
          "80%": { transform: "translate(2px, -3px) rotate(2deg)" },
        },
        float: {
          "0%": { transform: "translateY(0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "translateY(-120vh) rotate(360deg)", opacity: "0" },
        },
        glitch: {
          "0%, 100%": { transform: "translate(0)" },
          "33%": { transform: "translate(-2px, 1px)" },
          "66%": { transform: "translate(2px, -1px)" },
        },
      },
      animation: {
        shake: "shake 0.4s ease-in-out infinite",
        float: "float linear forwards",
        glitch: "glitch 0.2s steps(2) infinite",
      },
    },
  },
  plugins: [],
};
