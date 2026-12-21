import type { Metadata } from "next";
import { Header, Footer, MotionProvider } from "@/versions/v2/components";
import { poppins, robotoSlab } from "@/versions/v2/assets/fonts";
import { Analytics } from '@vercel/analytics/react';
import "@/versions/v2/assets/globals.css";


export const metadata: Metadata = {
  title: "EZ Michael Yucor | Portfolio",
  description: "Portfolio of EZ Michael Yucor",
  authors: {
    name: 'EZ Michael Yucor',
    url: 'https://ezmichaely.vercel.app'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {

  const cssFonts = `${poppins.variable} ${robotoSlab.variable}`;

  return (
    <html lang="en" className={cssFonts} suppressHydrationWarning>
      <body>
        <MotionProvider>
          <a href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-sun focus:px-4 focus:py-2 focus:font-robotoSlab focus:font-bold focus:text-moon">
            Skip to content
          </a>
          <Header />
          <main id="main-content">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
