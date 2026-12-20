import type { Metadata } from "next";
import { poppins, display, mono } from "@/versions/v3/assets/fonts";
import { Analytics } from '@vercel/analytics/react';
import "@/versions/v3/assets/globals.css";


export const metadata: Metadata = {
  title: "EZ Michael Yucor | Portfolio",
  description: "Portfolio of EZ Michael Yucor",
  authors: {
    name: 'EZ Michael Yucor',
    url: 'https://ezmichaely.vercel.app'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {

  const cssFonts = `${poppins.variable} ${display.variable} ${mono.variable}`;

  return (
    <html lang="en" className={cssFonts} suppressHydrationWarning>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
