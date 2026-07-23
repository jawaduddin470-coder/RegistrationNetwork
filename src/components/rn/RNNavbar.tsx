"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, PhoneCall } from "lucide-react";
import RNButton from "./RNButton";
import RNLogo from "./RNLogo";
import { AnimatePresence, motion } from "framer-motion";

export default function RNNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll position to apply glass blur
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Services", href: "#services" },
    { label: "Business Types", href: "#selector" },
    { label: "Resources", href: "#resources" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetElement = document.querySelector(href);
      if (targetElement) {
        setMobileMenuOpen(false);
        const offset = 80; // Navbar height offset
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  };

  return (
    <header 
      className={`sticky top-0 z-40 w-full transition-premium ${
        scrolled 
          ? "border-b border-navy-100/50 bg-white/80 backdrop-blur-md dark:border-navy-900/50 dark:bg-navy-950/80 shadow-sm" 
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <RNLogo size="sm" link={true} />

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-premium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link href="/auth/select-role" className="text-xs font-bold text-navy-950 dark:text-white hover:text-emerald-600 transition-premium mr-2">
            Login
          </Link>
          <a href="#lead-gen" onClick={(e) => handleNavClick(e, "#lead-gen")}>
            <RNButton variant="emerald" size="sm" className="gap-2 font-bold uppercase tracking-wider text-[10px]">
              <PhoneCall className="h-3.5 w-3.5" /> Talk to an Expert
            </RNButton>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-slate-600 lg:hidden hover:bg-slate-100 hover:text-navy-950 dark:hover:bg-navy-900 dark:hover:text-white cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-navy-100 bg-white px-4 pb-6 pt-2 lg:hidden dark:border-navy-900 dark:bg-navy-950 shadow-lg"
          >
            <nav className="flex flex-col gap-4 mb-6">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-500"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <Link href="/auth/select-role" onClick={() => setMobileMenuOpen(false)} className="w-full text-center text-sm font-semibold py-2 text-navy-950 dark:text-white">
                Login
              </Link>
              <a href="#lead-gen" onClick={(e) => handleNavClick(e, "#lead-gen")}>
                <RNButton variant="emerald" className="w-full gap-2 font-bold uppercase tracking-wider text-xs">
                  <PhoneCall className="h-4 w-4" /> Talk to an Expert
                </RNButton>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
