/**
 * Tailwind CSS Configuration
 * 
 * Note: This project uses Tailwind CSS v4 which uses CSS-first configuration
 * via @theme inline in globals.css. This config file is primarily for:
 * - IDE autocomplete and IntelliSense support
 * - Type checking
 * - Documentation purposes
 * 
 * The actual color definitions are in app/globals.css using @theme inline.
 */

import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Named color palette - main theme colors
        softLilac: {
          DEFAULT: "#F7E7FF",
          light: "#FBF3FF",
          dark: "#E8C7FF",
        },
        creamyPeach: {
          DEFAULT: "#FFEFCF",
          light: "#FFF7E6",
          dark: "#FFE5A0",
        },
        babyBlue: {
          DEFAULT: "#C0F2FF",
          light: "#E0F8FF",
          dark: "#8FE2FF",
        },
        mintGreen: {
          DEFAULT: "#D6F5D6",
          light: "#EBFAEB",
          dark: "#B8EBB8",
        },
        blushPink: {
          DEFAULT: "#FFB8C6",
          light: "#FFE0E6",
          dark: "#FF90A6",
        },
        // Semantic mappings (preserve existing class names)
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          light: "var(--color-primary-light)",
          dark: "var(--color-primary-dark)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
          light: "var(--color-secondary-light)",
          dark: "var(--color-secondary-dark)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
          light: "var(--color-accent-light)",
          dark: "var(--color-accent-dark)",
        },
        success: {
          DEFAULT: "var(--success)",
          foreground: "var(--success-foreground)",
          light: "var(--color-success-light)",
          dark: "var(--color-success-dark)",
        },
        highlight: {
          DEFAULT: "var(--highlight)",
          foreground: "var(--highlight-foreground)",
          light: "var(--color-highlight-light)",
          dark: "var(--color-highlight-dark)",
        },
      },
    },
  },
  plugins: [],
}

export default config

