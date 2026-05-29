"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";

export default function Home() {
  const [isRTL, setIsRTL] = useState(true);

  // Update document direction when language changes
  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = isRTL ? "ar" : "en";
  }, [isRTL]);

  const toggleLanguage = () => {
    setIsRTL(!isRTL);
  };

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        {isRTL ? "انتقل إلى المحتوى الرئيسي" : "Skip to main content"}
      </a>

      <Navbar isRTL={isRTL} onLanguageToggle={toggleLanguage} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection isRTL={isRTL} />
        <HowItWorksSection isRTL={isRTL} />
        <FeaturesSection isRTL={isRTL} />
      </main>

      <Footer isRTL={isRTL} />
    </div>
  );
}
