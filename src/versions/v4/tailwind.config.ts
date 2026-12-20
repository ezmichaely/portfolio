import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    './src/versions/v4/**/*.{ts,tsx}',
    './src/versions/v5/**/*.{ts,tsx}',
    './src/app/(v4)/**/*.{ts,tsx}',
    './src/app/(v5)/**/*.{ts,tsx}',
    './src/app/(index)/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        lg: '2rem',
        xl: '4rem',
      },
    },
    extend: {
      screens: {
        'xs': '430px',
        "3xl": "1920px"
      },
      fontFamily: {
        poppins: ['var(--font-poppins)'],
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
      },
      backgroundImage: {
        hero: 'linear-gradient(180deg, rgba(26, 31, 51, 0) 60%, #1A1F33 120%)',
        topEdge: 'url("/svg/EdgePaperTop.svg")',
        botEdge: 'url("/svg/EdgePaperBot.svg")',
      },
      colors: {
        darkBlue: '#00367A',
        lightBlue: '#044E9E',
        darkWhite: '#B0B9C2',
        lightWhite: '#EBEFF5',
        moon: '#1A1F33',
        void: '#07080f',
        cyan: '#00F0FF',
        magenta: '#FF2BD6',
        sun: '#FCEE0A',
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config