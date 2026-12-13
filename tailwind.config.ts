import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",

        // ---- Warm brand palette ----
        rust: {
          50: "#FBF1EC",
          100: "#F4DED3",
          500: "#B5502F",
          700: "#8F3D22",
          900: "#5C2715",
        },
        khaki: {
          50: "#F7F3EA",
          100: "#EDE6D6",
          500: "#C3B091",
          700: "#A08E6F",
          900: "#6E5F47",
        },
        maple: {
          50: "#F5EFE9",
          100: "#E6D6C8",
          500: "#6B4226",
          700: "#54331D",
          900: "#3A2214",
        },

        // ---- Legacy keys remapped to warm palette (keeps old classes working) ----
        brand: {
          50: "#FBF1EC",
          100: "#F4DED3",
          500: "#B5502F",
          700: "#8F3D22",
          900: "#3A2214",
        },
        gold: "#C9A24A",
        ink: "#3A2214",
        muted: "#6E5F47",
        whatsapp: "#25D366",
        pink: "#B5502F",
        chocolate: "#3A2214",
        cream: "#F7F3EA",

        neutral: {
          cream: "#F5EFE6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],          // body
        serif: ["var(--font-cormorant)", "serif"],          // headings
        brand: ["var(--font-montserrat)", "sans-serif"],    // buttons/labels
        display: ["var(--font-bricolage)", "sans-serif"],   // optional hero text
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'marquee-slow': 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
