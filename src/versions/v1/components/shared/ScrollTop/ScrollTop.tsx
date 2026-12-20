"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollToTop } from "@/versions/v1/assets/images";
import { cn } from "@/versions/v1/lib/utils";

gsap.registerPlugin(ScrollToPlugin);

export default function ScrollTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 300);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    gsap.to(window, { duration: 0.5, scrollTo: 0 });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className={cn(
        "fixed bottom-5 right-5 z-50 rounded-full border-2 border-white bg-mirage-dark p-3 shadow-lg transition-all duration-300 hover:bg-blues-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-mirage-dark",
        isVisible ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <Image src={ScrollToTop} alt="" height={18} className="h-[18px] w-auto" />
    </button>
  );
}
