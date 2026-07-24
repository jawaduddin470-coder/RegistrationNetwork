"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  HelpCircle,
  Sparkles,
  Building2,
  Sliders,
  ShieldCheck,
  Check,
  Clock,
} from "lucide-react";
import { STATIC_SERVICES, STATIC_CATEGORIES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNContainer from "@/components/rn/RNContainer";
import RNSectionTitle from "@/components/rn/RNSectionTitle";
import RNCTA from "@/components/rn/RNCTA";
import RNFloatingQuickMenu from "@/components/rn/RNFloatingQuickMenu";
import RNGlobalSearchModal from "@/components/rn/RNGlobalSearchModal";

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"name" | "price-low" | "price-high">("name");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Popular search tags shortcut
  const popularSearches = ["GST", "Private Limited", "Trademark", "MSME", "FSSAI", "ROC", "IEC"];

  // Filter and Sort services list
  const filteredServices = STATIC_SERVICES.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.slug.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = activeCategory === "all" || service.categoryId === activeCategory;

    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.pricingPlans[0].price - b.pricingPlans[0].price;
    if (sortBy === "price-high") return b.pricingPlans[0].price - a.pricingPlans[0].price;
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0a0f1d" }}>
      <RNNavbar />

      {/* ── Hero Section ── */}
      <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "#0a0f1d" }}>
        {/* Ambient glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 pointer-events-none h-[500px] w-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)" }}
        />

        <RNContainer className="text-center space-y-6 max-w-3xl relative z-10">
          {/* Badge */}
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-emerald-400 uppercase tracking-widest"
            style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}
          >
            <Sparkles className="h-3.5 w-3.5" /> 100+ Startup Services Supported
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-white font-heading">
            Corporate filings,{" "}
            <span className="text-emerald-400">demystified.</span>
          </h1>

          <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            Search our dynamic registry database. Acquire company names, register GST details, file trademarks, and manage monthly accounting returns.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search services (e.g. Private Limited, GST Return)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl pl-12 pr-5 py-4 text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.10)",
              }}
              onFocus={(e) => {
                e.currentTarget.style.border = "1px solid rgba(16,185,129,0.50)";
                e.currentTarget.style.boxShadow = "0 0 0 3px rgba(16,185,129,0.10)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.10)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Popular search tags */}
          <div className="flex flex-wrap justify-center items-center gap-2 pt-1">
            <span className="text-[10px] text-slate-500 font-bold uppercase mr-1">Popular:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="rounded-full px-3 py-1 text-[10px] font-semibold text-slate-400 hover:text-emerald-400 cursor-pointer transition-all"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {term}
              </button>
            ))}
          </div>
        </RNContainer>
      </section>

      {/* ── Main Catalog View ── */}
      <section className="pb-20 px-4">
        <RNContainer>

          {/* Controls — Categories and Sort filters */}
          <div
            className="flex flex-col gap-5 mb-10 pb-8"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
          >
            {/* Category pills */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory("all")}
                className="rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer"
                style={
                  activeCategory === "all"
                    ? { background: "#10b981", color: "#0a0f1d" }
                    : {
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "#94a3b8",
                      }
                }
              >
                All Categories
              </button>
              {STATIC_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer"
                  style={
                    activeCategory === cat.id
                      ? { background: "#10b981", color: "#0a0f1d" }
                      : {
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "#94a3b8",
                        }
                  }
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Count + Sort */}
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span>
                Showing{" "}
                <span className="text-emerald-400 font-bold">{filteredServices.length}</span>{" "}
                services
              </span>
              <div className="flex items-center gap-2">
                <Sliders className="h-3.5 w-3.5 text-slate-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "name" | "price-low" | "price-high")}
                  className="font-bold text-slate-300 focus:outline-none cursor-pointer bg-transparent border-none"
                >
                  <option value="name" style={{ background: "#111827" }}>Sort: A–Z</option>
                  <option value="price-low" style={{ background: "#111827" }}>Price: Low to High</option>
                  <option value="price-high" style={{ background: "#111827" }}>Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Service Cards Grid */}
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredServices.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group rounded-2xl p-6 flex flex-col justify-between min-h-[240px] transition-all duration-300"
                  style={{
                    background: "rgba(15,23,42,0.85)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(16,185,129,0.30)";
                    e.currentTarget.style.boxShadow = "0 8px 40px rgba(16,185,129,0.10)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)";
                    e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.2)";
                  }}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      {/* Icon placeholder */}
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl"
                        style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}
                      >
                        <Building2 className="h-4.5 w-4.5 text-emerald-400" />
                      </span>
                      {/* Processing time badge */}
                      <span
                        className="text-[10px] font-bold text-emerald-400 px-2.5 py-1 rounded-full uppercase tracking-wide flex items-center gap-1"
                        style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}
                      >
                        <Clock className="h-3 w-3" />
                        {service.processingTime}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-white font-heading leading-snug group-hover:text-emerald-400 transition-colors">
                        <Link href={`/services/${service.slug}`}>{service.title}</Link>
                      </h3>
                      <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-3 font-sans">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className="pt-4 mt-5 flex items-center justify-between"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <div>
                      <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                        Starting Price
                      </span>
                      <span className="text-sm font-black text-emerald-400 font-heading">
                        ₹{service.pricingPlans[0].price.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-emerald-400 transition-colors group/link"
                    >
                      Explore
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-24 rounded-3xl max-w-sm mx-auto"
              style={{ border: "1px dashed rgba(255,255,255,0.10)" }}
            >
              <HelpCircle className="h-10 w-10 text-slate-600 mx-auto mb-4" />
              <h3 className="font-bold text-white font-heading">No Services Found</h3>
              <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed mx-auto">
                No filing categories match your keywords. Please verify search term inputs or try active tags.
              </p>
            </div>
          )}
        </RNContainer>
      </section>

      {/* ── Comparison Grid ── */}
      <section
        className="py-20 px-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <RNContainer>
          <RNSectionTitle
            subtitle="Side-by-side"
            title="The SaaS-Tech Advantage"
            description="How we differ from traditional CA consultancies and cheap template brokers."
            className="mb-12 text-center"
          />

          <div
            className="overflow-x-auto rounded-2xl"
            style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(15,23,42,0.85)" }}
          >
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  <th className="p-4 text-slate-400 font-bold uppercase tracking-wider">Feature</th>
                  <th className="p-4 text-emerald-400 font-bold uppercase tracking-wider">RegistrationNetwork</th>
                  <th className="p-4 text-slate-400 font-bold uppercase tracking-wider">Traditional CA Firms</th>
                  <th className="p-4 text-slate-400 font-bold uppercase tracking-wider">Generic Online Agents</th>
                </tr>
              </thead>
              <tbody className="text-slate-400 font-medium">
                {[
                  {
                    feature: "MCA Tracking Status",
                    us: "✓ Real-time status timeline",
                    ca: "✗ Manual updates via WhatsApp",
                    generic: "✗ Zero visibility after payment",
                  },
                  {
                    feature: "Filing Fees Markup",
                    us: "✓ Zero markup (govt rates)",
                    ca: "✗ Variable based on urgency",
                    generic: "✗ Hidden stamp duties added later",
                  },
                  {
                    feature: "DSC & Document Vault",
                    us: "✓ Secure encrypted cloud files",
                    ca: "✗ Physical courier / email",
                    generic: "✗ Non-secure database setups",
                  },
                  {
                    feature: "AI Service Finder",
                    us: "✓ NLP-powered recommendations",
                    ca: "✗ Manual consultation only",
                    generic: "✗ Basic keyword search",
                  },
                ].map((row, idx) => (
                  <tr
                    key={idx}
                    style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="p-4 font-bold text-slate-200">{row.feature}</td>
                    <td className="p-4 text-emerald-400 font-bold">{row.us}</td>
                    <td className="p-4">{row.ca}</td>
                    <td className="p-4">{row.generic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RNContainer>
      </section>

      {/* ── CTA Section ── */}
      <section className="py-16 px-4 pb-24">
        <RNContainer>
          <RNCTA
            title="Need Custom Setup Advisory?"
            description="Schedule a 15-minute consultation call with a startup corporate law specialist to discuss DIN, DSC, or MCA filings."
            actionLabel="Schedule Call"
            actionLink="/contact"
            secondaryActionLabel="Explore FAQ"
            secondaryActionLink="/#faq"
          />
        </RNContainer>
      </section>

      <RNFooter />

      <RNFloatingQuickMenu
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenConsultation={() => {}}
      />
      <RNGlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
}
