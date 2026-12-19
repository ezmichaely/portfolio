import type { Metadata } from "next";
import { Header, Footer } from "@/components";
import CyberBackdrop from "@/components/three/CyberBackdrop";
import { poppins, display, mono } from "@/assets/fonts";
import { Analytics } from '@vercel/analytics/react';
import "@/assets/globals.css";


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
        <CyberBackdrop />
        <Header />
        <main>
          {children}
        </main>
        <Footer />
        <div className="cyber-scan" aria-hidden="true" />
        <Analytics />
      </body>
    </html>
  );
}
