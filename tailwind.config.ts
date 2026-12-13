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

        // ---- Your new brand palette ----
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

        // ---- Kept your old keys, remapped to new palette ----
        brand: {
          50: "#FBF1EC",   // soft rust tint
          100: "#F4DED3",  // light rust
          500: "#B5502F",  // rust (primary accent)
          700: "#8F3D22",  // deeper rust
          900: "#3A2214",  // maple deep
        },
        gold: "#C9A24A",      // keep — works great with this palette
        ink: "#3A2214",       // was purple ink → now deep maple brown
        muted: "#6E5F47",     // warm muted (khaki-dark)
        whatsapp: "#25D366",  // leave (brand color)
        pink: "#B5502F",      // was purple → now rust
        chocolate: "#3A2214", // deep maple
        cream: "#F7F3EA",     // warm khaki-tinted cream (was #FAF7FE)

        // extra neutral to give breathing room
        neutral: {
          cream: "#F5EFE6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-cormorant)", "serif"],
        brand: ["var(--font-montserrat)", "sans-serif"],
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
