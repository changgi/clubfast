import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F4EFE5",
          50: "#FBF8F2",
          100: "#F4EFE5",
          200: "#EAE3D4",
          300: "#DCD3C0",
        },
        ink: {
          DEFAULT: "#1B1813",
          soft: "#4A4439",
          mute: "#6B6457",
          faint: "#8C8474",
        },
        line: {
          DEFAULT: "#D6CCB9",
          strong: "#B9AD96",
        },
        pine: {
          DEFAULT: "#1E4D3B",
          deep: "#163A2C",
          soft: "#2C6A52",
          wash: "#E3EBE5",
        },
        ember: {
          DEFAULT: "#AC3E19",
          soft: "#F3E2D8",
        },
        sand: {
          DEFAULT: "#E6D6B8",
          deep: "#C9B287",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-noto-sans-kr)",
          "Pretendard",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        serif: [
          "var(--font-noto-serif-kr)",
          "Noto Serif KR",
          "Georgia",
          "Times New Roman",
          "serif",
        ],
        mono: [
          "var(--font-jetbrains-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      maxWidth: {
        "8xl": "84rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
