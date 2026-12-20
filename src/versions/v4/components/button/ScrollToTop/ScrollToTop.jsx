'use client'

import { useState, useEffect } from 'react';
import styles from './scrollToTop.module.css'
import { gsap } from "gsap";
import { ArrowUp } from 'lucide-react';
import { colors } from '@/versions/v4/constants/colors';
import { ScrollToPlugin } from "gsap/ScrollToPlugin.js";

const ScrollToTop = () => {
  gsap.registerPlugin(ScrollToPlugin);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.pageYOffset > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    gsap.to(window, { duration: 0.5, scrollTo: 0 });
  };

  return (
    <div className={`${styles.scrollToTop} ${isVisible ? styles.visible : ''}`}>
      <button type="button" onClick={scrollToTop} aria-label="Scroll to top">
        <ArrowUp color={colors.sun} aria-hidden="true" />
      </button>
    </div>
  );
};

export default ScrollToTop;