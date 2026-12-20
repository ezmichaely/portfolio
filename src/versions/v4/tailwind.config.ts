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
        blink: { "50%": { opacity: "0" } },
        "stack-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "none" },
        },
        "stack-pulse": { "50%": { opacity: "0.15" } },
        "stack-scan": {
          from: { transform: "translateY(-100%)" },
          to: { transform: "translateY(100%)" },
        },
        "stack-ticker": { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        blink: "blink 1s steps(2) infinite",
        "stack-in": "stack-in 0.45s ease-out backwards",
        "stack-pulse": "stack-pulse 1.8s steps(2, end) infinite",
        "stack-scan": "stack-scan 1s linear",
        "stack-ticker": "stack-ticker 36s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config