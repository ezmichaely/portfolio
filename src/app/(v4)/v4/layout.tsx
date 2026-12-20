import type { Metadata } from "next";
import { Header, Footer } from "@/versions/v4/components";
import CyberBackdrop from "@/versions/v4/components/three/CyberBackdrop";

export const metadata: Metadata = {
  title: "EZ Michael Yucor | Portfolio v4",
  description: "Cyberpunk 3D version of the portfolio of EZ Michael Yucor",
};

export default function V4Layout({ children }: { children: React.ReactNode }) {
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
