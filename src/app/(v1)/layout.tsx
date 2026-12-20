import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/versions/v1/assets/globals.css";
import { beaufort, markpro, inter } from "@/versions/v1/assets/fonts";
import { Header, Footer } from "@/versions/v1/components/shared";

export const metadata: Metadata = {
  title: "Portfolio | EZ MICHAEL",
  description: "A personal portfolio of EZ MICHAEL YUCOR",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${beaufort.variable} ${markpro.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
