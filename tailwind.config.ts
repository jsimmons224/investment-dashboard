import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0a0e17",
          secondary: "#111827",
          tertiary: "#1a2332",
          card: "#151d2b",
          hover: "#1e2a3a",
        },
        accent: {
          green: "#00d4aa",
          red: "#ff4757",
          blue: "#3b82f6",
          amber: "#f59e0b",
          purple: "#8b5cf6",
        },
        text: {
          primary: "#e8ecf1",
          secondary: "#8899aa",
          muted: "#5a6a7a",
        },
        border: {
          primary: "#1e2d3d",
          hover: "#2a3d50",
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', "monospace"],
        sans: ['"DM Sans"', "sans-serif"],
        display: ['"Space Grotesk"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
