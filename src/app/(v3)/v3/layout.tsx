import type { Metadata } from "next";
import { Header, Footer } from "@/versions/v3/components";
import CyberBackdrop from "@/versions/v3/components/common/CyberBackdrop";

export const metadata: Metadata = {
  title: "EZ Michael Yucor | Portfolio v3",
  description: "Cyberpunk version of the portfolio of EZ Michael Yucor",
};

export default function V3Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CyberBackdrop />
      <Header />
      <main>{children}</main>
      <Footer />
      <div className="cyber-scan" aria-hidden="true" />
    </>
  );
}
