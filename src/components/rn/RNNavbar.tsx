"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  PhoneCall,
  Search,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import RNMegaMenu from "./RNMegaMenu";
import RNGlobalSearchModal from "./RNGlobalSearchModal";
import { AnimatePresence, motion } from "framer-motion";

export default function RNNavbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  // Monitor scroll position to apply compact floating card transformation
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
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/services") return pathname.startsWith("/services");
    if (href === "/services#selector") return pathname.startsWith("/services");
    if (href === "/knowledge") return pathname.startsWith("/knowledge");
    if (href === "/about") return pathname.startsWith("/about");
    if (href === "/contact") return pathname.startsWith("/contact") || pathname.startsWith("/book-consultation");
    return false;
  };

  return (
    <>
      {/* Outer Floating Container detached from browser edges */}
      <header className="sticky top-0 z-40 w-full flex justify-center px-3 sm:px-6 lg:px-8 pt-4 pb-2 transition-all duration-300 pointer-events-none">
        {/* Inner Floating Card — 92-94% width, max 1500px, 24px rounded corners */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto w-[94%] max-w-[1500px] rounded-[24px] transition-all duration-300 backdrop-blur-[10px] relative ${
            scrolled
              ? "py-3 px-5 sm:px-8 bg-white/95 border border-black/[0.06] shadow-[0_16px_48px_rgba(0,0,0,0.12)]"
              : "py-[18px] px-6 sm:px-8 bg-white border border-black/[0.06] shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
          }`}
        >
          <div className="flex items-center justify-between gap-4 relative">
            {/* ─── LOGO AREA ────────────────────────────────────────────── */}
            <Link
              href="/"
              className="flex items-center gap-3 cursor-pointer group transition-transform duration-300 hover:scale-[1.02]"
            >
              {/* Official Logo Image */}
              <div className="relative flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="RegistrationNetwork Logo"
                  className="h-[46px] w-auto object-contain transition-all"
                />
              </div>

              {/* Typography Brand Name */}
              <span className="text-lg font-extrabold tracking-tight font-heading flex items-center">
                <span className="text-[#0A0F1D] group-hover:text-black transition-colors">
                  Registration
                </span>
                <span className="text-[#10B981] group-hover:text-emerald-500 transition-colors">
                  Network
                </span>
              </span>
            </Link>

            {/* ─── CENTER NAVIGATION (Desktop) ─────────────────────────── */}
            <nav className="hidden lg:flex items-center gap-8 mx-auto">
              {navLinks.map((link) => {
                const active = isLinkActive(link.href);
                const isHovered = hoveredLink === link.label;

                if (link.hasMegaMenu) {
                  return (
                    <div
                      key={link.label}
                      className="relative"
                      onMouseEnter={() => {
                        setHoveredLink(link.label);
                        setMegaMenuOpen(true);
                      }}
                      onMouseLeave={() => {
                        setHoveredLink(null);
                        setMegaMenuOpen(false);
                      }}
                    >
                      <button
                        onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                        className={`relative py-1 text-sm tracking-wide flex items-center gap-1.5 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-md px-1 ${
                          active ? "font-extrabold text-[#10B981]" : "font-semibold text-[#0A0F1D] hover:text-[#10B981]"
                        }`}
                        aria-expanded={megaMenuOpen}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            megaMenuOpen || active ? "rotate-180 text-[#10B981]" : "text-slate-500"
                          }`}
                        />

                        {/* Underline Animation for Active or Hovered */}
                        {(active || isHovered) && (
                          <motion.div
                            layoutId="navbar-underline"
                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#10B981] rounded-full"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            exit={{ scaleX: 0 }}
                            transition={{ duration: 0.2 }}
                          />
                        )}
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onMouseEnter={() => setHoveredLink(link.label)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className={`relative py-1 text-sm tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-md px-1 ${
                      active ? "font-extrabold text-[#10B981]" : "font-semibold text-[#0A0F1D] hover:text-[#10B981]"
                    }`}
                  >
                    <span>{link.label}</span>

                    {/* Underline Animation for Active or Hovered */}
                    {(active || isHovered) && (
                      <motion.div
                        layoutId="navbar-underline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#10B981] rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        exit={{ scaleX: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* ─── RIGHT SIDE ACTIONS (Desktop) ────────────────────────── */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Search Icon Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-slate-50 border border-black/[0.08] text-slate-600 hover:bg-slate-100 hover:text-[#10B981] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shadow-sm focus-visible:ring-2 focus-visible:ring-[#10B981]"
                aria-label="Open AI Search"
                title="Search (⌘K)"
              >
                <Search className="h-4 w-4 transition-transform group-hover:rotate-12" />
              </button>

              {/* Login Button */}
              <Link
                href="/auth/select-role"
                className="px-4 py-2 text-xs font-bold text-[#0A0F1D] bg-white border border-black/[0.08] rounded-[14px] hover:bg-slate-100 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shadow-sm flex items-center justify-center focus-visible:ring-2 focus-visible:ring-[#10B981]"
              >
                Login
              </Link>

              {/* Talk To Expert Button */}
              <Link
                href="/book-consultation"
                className="px-4 py-2 text-xs font-bold text-slate-950 bg-[#10B981] hover:bg-[#059669] rounded-[14px] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shadow-md shadow-emerald-500/20 flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-[#10B981]"
              >
                <PhoneCall className="h-3.5 w-3.5 text-slate-950" />
                <span>Talk To Expert</span>
              </Link>
            </div>

            {/* ─── MOBILE RIGHT TRIGGER BAR ───────────────────────────── */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="rounded-xl p-2 bg-slate-100 text-[#10B981] border border-black/[0.06]"
                aria-label="Search"
              >
                <Search className="h-4.5 w-4.5" />
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="rounded-xl p-2 text-[#0A0F1D] hover:bg-slate-100 cursor-pointer transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* ─── DESKTOP MEGA MENU (floats below navbar, centered) ─── */}
          <AnimatePresence>
            {megaMenuOpen && (
              <div
                className="hidden lg:block absolute left-0 right-0 top-full z-50"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                <RNMegaMenu onItemClick={() => setMegaMenuOpen(false)} />
              </div>
            )}
          </AnimatePresence>

          {/* ─── MOBILE DRAWER MENU ───────────────────────────────────── */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-black/[0.06] mt-4 pt-4 lg:hidden space-y-4"
              >
                <nav className="flex flex-col gap-2.5">
                  {navLinks.map((link) => {
                    const active = isLinkActive(link.href);
                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-sm font-semibold py-1.5 px-2 rounded-lg transition-colors ${
                          active ? "text-[#10B981] font-bold bg-emerald-50" : "text-[#0A0F1D] hover:text-[#10B981] hover:bg-slate-50"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="flex flex-col gap-2.5 pt-3 border-t border-black/[0.06]">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsSearchOpen(true);
                    }}
                    className="w-full rounded-[14px] bg-slate-100 border border-black/[0.06] py-2.5 px-4 text-xs font-bold text-[#0A0F1D] flex items-center justify-center gap-2"
                  >
                    <Sparkles className="h-4 w-4 text-[#10B981]" /> Open AI Search Assistant
                  </button>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      href="/auth/select-role"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-center text-xs font-bold py-2.5 text-[#0A0F1D] bg-white border border-black/[0.08] rounded-[14px]"
                    >
                      Login
                    </Link>
                    <Link
                      href="/book-consultation"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-center text-xs font-bold py-2.5 text-slate-950 bg-[#10B981] rounded-[14px]"
                    >
                      Talk To Expert
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </header>

      {/* Global AI Search Modal */}
      <RNGlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
