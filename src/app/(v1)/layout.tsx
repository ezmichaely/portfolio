import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/versions/v1/assets/globals.css";
import { beaufort, markpro, inter } from "@/versions/v1/assets/fonts";
import { Header, Footer } from "@/versions/v1/components/shared";

export const metadata: Metadata = {
  title: "EZ Michael Yucor | Front-end Developer",
  description:
    "Portfolio of EZ Michael Yucor, a front-end developer building web interfaces with React, Next.js, TypeScript and Tailwind CSS.",
  authors: [{ name: "EZ Michael Yucor" }],
  keywords: [
    "EZ Michael Yucor",
    "front-end developer",
    "web developer",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "portfolio",
  ],
  openGraph: {
    title: "EZ Michael Yucor | Front-end Developer",
    description:
      "Portfolio of EZ Michael Yucor, a front-end developer building web interfaces with React, Next.js, TypeScript and Tailwind CSS.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#193263",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${beaufort.variable} ${markpro.variable}`}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-markpro focus:text-blues-dark focus:outline-none focus:ring-2 focus:ring-blues-light focus:ring-offset-2"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
