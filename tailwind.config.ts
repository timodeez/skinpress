import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{json,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        chalk: "#F7F7F5",
        ink: "#101112",
        stone: "#E7E4DF",
        sage: "#B8C6BF",
        error: "#C63737",
        success: "#167C54"
      },
      boxShadow: {
        card: "0 2px 12px rgba(0,0,0,0.06)"
      },
      borderRadius: {
        xl: "12px"
      }
    },
  },
  plugins: [],
}
export default config
