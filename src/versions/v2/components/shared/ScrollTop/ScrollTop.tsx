"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollToTop } from "@/versions/v2/assets/images";
import { cn } from "@/versions/v2/lib/utils";

gsap.registerPlugin(ScrollToPlugin);

export default function ScrollTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 100);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    gsap.to(window, { duration: 0.5, scrollTo: 0 });
  };

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 opacity-0 transition-opacity duration-300",
        isVisible && "opacity-100",
      )}
    >
      <button
        onClick={scrollToTop}
        className="rounded-lg border-2 border-white bg-mirage-dark p-3 outline-none hover:bg-mirage-light"
      >
        <Image src={ScrollToTop} alt="scroll to top" height={15} />
      </button>
    </div>
  );
}
