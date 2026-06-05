/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Instrument Serif", "Georgia", "serif"],
        sans: ["Geist", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "monospace"],
      },
      colors: {
        bg: {
          DEFAULT: "#f2ede6",
          warm: "#ece6dd",
        },
        surface: {
          DEFAULT: "#faf8f5",
          2: "#f5f1eb",
        },
        card: "#ffffff",
        border: {
          DEFAULT: "#ddd8cf",
          2: "#c8c2b8",
        },
        ink: {
          DEFAULT: "#1c1917",
          2: "#44403c",
          3: "#78716c",
          4: "#a8a29e",
        },
      },
      backgroundImage: {
        "dot-grid":
          "radial-gradient(circle, rgba(100,90,80,0.16) 1px, transparent 1px)",
        "hatch-diagonal":
          "repeating-linear-gradient(-55deg, rgba(140,120,100,0.05) 0px, rgba(140,120,100,0.05) 1px, transparent 1px, transparent 20px)",
        "hatch-60":
          "repeating-linear-gradient(60deg, rgba(140,120,100,0.055) 0px, rgba(140,120,100,0.055) 1px, transparent 1px, transparent 18px)",
        crosshatch: `repeating-linear-gradient(0deg, rgba(130,110,90,0.055) 0px, rgba(130,110,90,0.055) 1px, transparent 1px, transparent 32px),
          repeating-linear-gradient(90deg, rgba(130,110,90,0.055) 0px, rgba(130,110,90,0.055) 1px, transparent 1px, transparent 32px)`,
      },
      backgroundSize: {
        "dot-sm": "20px 20px",
        "dot-md": "24px 24px",
        "dot-lg": "28px 28px",
      },
    },
  },
  plugins: [],
};
module.exports = config;
