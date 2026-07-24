"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, PhoneCall, Search, ChevronDown, Sparkles } from "lucide-react";
import RNButton from "./RNButton";
import RNLogo from "./RNLogo";
import RNMegaMenu from "./RNMegaMenu";
import RNGlobalSearchModal from "./RNGlobalSearchModal";
import { AnimatePresence, motion } from "framer-motion";

export default function RNNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services", hasMegaMenu: true },
    { label: "Business Types", href: "/services#selector" },
    { label: "Resources", href: "/knowledge" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all ${
          scrolled
            ? "border-b border-slate-800/80 bg-navy-950/90 backdrop-blur-md shadow-2xl"
            : "bg-navy-950/60 border-b border-slate-800/40 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8 relative">
          {/* Logo */}
          <RNLogo size="sm" link={true} />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              if (link.hasMegaMenu) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setMegaMenuOpen(true)}
                    onMouseLeave={() => setMegaMenuOpen(false)}
                  >
                    <button
                      onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                      className="text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-emerald-400 flex items-center gap-1 py-2 cursor-pointer transition-colors"
                    >
                      {link.label}
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${megaMenuOpen ? "rotate-180 text-emerald-400" : ""}`} />
                    </button>

                    {/* Mega Menu Dropdown */}
                    <AnimatePresence>
                      {megaMenuOpen && (
                        <RNMegaMenu onItemClick={() => setMegaMenuOpen(false)} />
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA Bar */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Global AI Search Trigger Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-1.5 text-xs text-slate-400 hover:border-emerald-500/50 hover:text-white transition-all cursor-pointer shadow-inner"
            >
              <Search className="h-3.5 w-3.5 text-emerald-400" />
              <span className="font-medium">AI Search...</span>
              <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[9px] font-bold text-slate-500 border border-slate-700">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/auth/select-role"
              className="text-xs font-bold text-slate-200 hover:text-emerald-400 transition-colors px-2 py-1"
            >
              Login
            </Link>

            <Link href="/contact">
              <RNButton
                variant="emerald"
                size="sm"
                className="gap-2 font-bold uppercase tracking-wider text-[10px] py-2"
              >
                <PhoneCall className="h-3.5 w-3.5" /> Talk to an Expert
              </RNButton>
            </Link>
          </div>

          {/* Mobile Right Bar: Search Trigger + Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="rounded-xl p-2 bg-slate-900 text-emerald-400 border border-slate-800"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl p-2 text-slate-300 hover:bg-slate-900 hover:text-white cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-b border-slate-800 bg-navy-950 px-4 pb-6 pt-3 lg:hidden shadow-2xl"
            >
              <nav className="flex flex-col gap-3 mb-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-semibold text-slate-200 hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-3 border-t border-slate-800 pt-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsSearchOpen(true);
                  }}
                  className="w-full rounded-xl bg-slate-900 border border-slate-800 py-2.5 px-4 text-xs font-bold text-slate-300 flex items-center justify-center gap-2"
                >
                  <Sparkles className="h-4 w-4 text-emerald-400" /> Open AI Search Assistant
                </button>

                <Link
                  href="/auth/select-role"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center text-sm font-semibold py-2 text-white"
                >
                  Login
                </Link>

                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <RNButton
                    variant="emerald"
                    className="w-full gap-2 font-bold uppercase tracking-wider text-xs py-3"
                  >
                    <PhoneCall className="h-4 w-4" /> Talk to an Expert
                  </RNButton>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global AI Search Modal */}
      <RNGlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
