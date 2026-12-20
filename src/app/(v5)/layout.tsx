import type { Metadata } from "next";
import { poppins, display, mono } from "@/versions/v4/assets/fonts";
import { Analytics } from '@vercel/analytics/react';
import "@/versions/v4/assets/globals.css";

export const metadata: Metadata = {
  title: "EZ Michael Yucor | Portfolio v5",
  description: "Plain, fast version of the portfolio of EZ Michael Yucor",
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
