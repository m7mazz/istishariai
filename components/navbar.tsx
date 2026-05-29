"use client";

import { useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

interface NavbarProps {
  isRTL: boolean;
  onLanguageToggle: () => void;
}

export function Navbar({ isRTL, onLanguageToggle }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label={isRTL ? "التنقل الرئيسي" : "Main navigation"}
      >
        {/* Logo */}
        <Logo isRTL={isRTL} />

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-4 md:flex">
          <Button
            variant="ghost"
            size="sm"
            onClick={onLanguageToggle}
            className="flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label={isRTL ? "Switch to English" : "التبديل إلى العربية"}
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>{isRTL ? "English" : "العربية"}</span>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </Button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
          role="menu"
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onLanguageToggle();
              setMobileMenuOpen(false);
            }}
            className="flex w-full items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label={isRTL ? "Switch to English" : "التبديل إلى العربية"}
            role="menuitem"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>{isRTL ? "English" : "العربية"}</span>
          </Button>
        </div>
      )}
    </header>
  );
}
