"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, HelpCircle, Check, Sparkles, Building2, Sliders, ShieldCheck } from "lucide-react";
import { STATIC_SERVICES, STATIC_CATEGORIES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";
import RNSectionTitle from "@/components/rn/RNSectionTitle";
import RNCTA from "@/components/rn/RNCTA";

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"name" | "price-low" | "price-high">("name");
  
  // Popular search tags shortcut
  const popularSearches = ["GST", "Private Limited", "Trademark", "MSME", "FSSAI", "ROC", "CFO"];

  // Filter and Sort services list
  const filteredServices = STATIC_SERVICES.filter((service) => {
    const matchesSearch = 
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.slug.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCategory = activeCategory === "all" || service.categoryId === activeCategory;
    
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === "price-low") {
      return a.pricingPlans[0].price - b.pricingPlans[0].price;
    }
    if (sortBy === "price-high") {
      return b.pricingPlans[0].price - a.pricingPlans[0].price;
    }
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <RNNavbar />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50 dark:from-navy-950 dark:to-navy-950/60 px-4 border-b border-navy-100/50 dark:border-navy-900/30">
        <RNContainer className="text-center space-y-6 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/30 px-4 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" /> 100+ Startup Services Supported
          </span>
          
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-navy-950 dark:text-white font-heading">
            Corporate filings, <span className="text-emerald-500">demystified.</span>
          </h1>
          
          <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            Search our dynamic registry database. Acquire company names, register GST details, file trademarks, and manage monthly accounting returns.
          </p>

          {/* Interactive Search Bar */}
          <div className="relative max-w-xl mx-auto mt-8 shadow-sm">
            <Search className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search services (e.g. Private Limited, GST Return)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-navy-200 bg-white pl-12 pr-4 py-3.5 text-xs md:text-sm text-navy-950 focus:border-emerald-500 focus:outline-none dark:border-navy-800 dark:bg-navy-950 dark:text-white shadow-lg shadow-navy-100/10"
            />
          </div>

          {/* Popular searches suggestions */}
          <div className="flex flex-wrap justify-center items-center gap-2 pt-2">
            <span className="text-[10px] text-slate-400 font-bold uppercase mr-1">Popular searches:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="rounded-full bg-white border border-navy-100 dark:border-navy-900 dark:bg-navy-950 px-3 py-1 text-[10px] text-slate-500 hover:border-emerald-500 hover:text-emerald-500 cursor-pointer transition-premium"
              >
                {term}
              </button>
            ))}
          </div>
        </RNContainer>
      </section>

      {/* Main Catalog View */}
      <section className="py-16 px-4">
        <RNContainer>
          
          {/* Controls - Categories and Sort filters */}
          <div className="flex flex-col gap-6 mb-12 border-b border-navy-100 dark:border-navy-900 pb-8">
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => setActiveCategory("all")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-premium cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-emerald-500 text-navy-950"
                    : "bg-white border border-navy-100 text-slate-500 hover:border-emerald-500/30"
                }`}
              >
                All Categories
              </button>
              {STATIC_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-premium cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-emerald-500 text-navy-950"
                      : "bg-white border border-navy-100 text-slate-500 hover:border-emerald-500/30"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 px-1">
              <span>Showing {filteredServices.length} services</span>
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent border-none font-bold text-navy-950 dark:text-white focus:outline-none cursor-pointer"
                >
                  <option value="name">Sort: A-Z</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Dynamic Grid of Services */}
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <RNCard key={service.id} className="p-6 flex flex-col justify-between min-h-[240px]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                        {service.processingTime}
                      </span>
                      <Building2 className="h-4.5 w-4.5 text-slate-300" />
                    </div>
                    
                    <div>
                      <h3 className="text-base font-black text-navy-950 dark:text-white font-heading hover:text-emerald-500 transition-premium">
                        <Link href={`/services/${service.slug}`}>{service.title}</Link>
                      </h3>
                      <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-3 font-sans">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-50 dark:border-navy-900/50 pt-4 mt-6 flex items-center justify-between">
                    <div>
                      <span className="block text-[8px] text-slate-400 font-bold uppercase">Starting Price</span>
                      <span className="text-sm font-extrabold text-navy-950 dark:text-white font-heading">
                        ₹{service.pricingPlans[0].price.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <Link href={`/services/${service.slug}`} className="group text-xs font-bold text-emerald-500 hover:text-emerald-600 flex items-center gap-1">
                      Explore Service <ArrowRight className="h-3.5 w-3.5 transition-premium group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </RNCard>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 border border-dashed border-navy-100 rounded-2xl max-w-sm mx-auto">
              <HelpCircle className="h-10 w-10 text-slate-300 mx-auto mb-4" />
              <h3 className="font-bold text-navy-950 dark:text-white font-heading">No Services Found</h3>
              <p className="text-xs text-slate-400 mt-2 max-w-xs leading-relaxed mx-auto">
                No filing categories match your keywords. Please verify search term inputs or try active tags.
              </p>
            </div>
          )}
        </RNContainer>
      </section>

      {/* Comparison Grid Block */}
      <section className="py-24 bg-white dark:bg-navy-950/20 border-t border-navy-100/50 dark:border-navy-900/30 px-4">
        <RNContainer>
          <RNSectionTitle
            subtitle="Side-by-side"
            title="SaaS-Tech Advantage"
            description="How we differ from traditional CA consultancies and cheap template brokers."
            className="mb-16 text-center"
          />

          <div className="overflow-x-auto rounded-2xl border border-navy-100 dark:border-navy-900 bg-white dark:bg-navy-950/40 glass-effect">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-navy-100 dark:border-navy-900 bg-slate-50 dark:bg-navy-950/60 font-bold uppercase tracking-wider text-navy-950 dark:text-white">
                  <th className="p-4">Feature Metric</th>
                  <th className="p-4 text-emerald-500">RegistrationNetwork</th>
                  <th className="p-4">Traditional CA Firms</th>
                  <th className="p-4">Generic Online Agents</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-900 text-slate-400 font-medium">
                <tr>
                  <td className="p-4 font-bold text-navy-950 dark:text-slate-200">MCA Tracking Status</td>
                  <td className="p-4 text-emerald-500 font-bold">✓ Real-time status timeline</td>
                  <td className="p-4">✗ Manual updates via WhatsApp/Phone</td>
                  <td className="p-4">✗ Zero visibility after payment</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-navy-950 dark:text-slate-200">Filing Fees Markup</td>
                  <td className="p-4 text-emerald-500 font-bold">✓ Zero markup (govt rates calc)</td>
                  <td className="p-4">✗ Variable based on size/urgency</td>
                  <td className="p-4">✗ Hidden stamp duties added later</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-navy-950 dark:text-slate-200">DSC and Document Vault</td>
                  <td className="p-4 text-emerald-500 font-bold">✓ Secure encrypted cloud files</td>
                  <td className="p-4">✗ Emailed attachments / physical courier</td>
                  <td className="p-4">✗ Non-secure database setups</td>
                </tr>
              </tbody>
            </table>
          </div>
        </RNContainer>
      </section>

      {/* Book call CTA */}
      <section className="py-20 px-4 bg-slate-50 dark:bg-navy-950">
        <RNContainer>
          <RNCTA
            title="Need Custom Setup Advisory?"
            description="Schedule a 15-minute consultation call with a startup corporate law specialist to discuss DIN, DSC, or MCA filings."
            actionLabel="Schedule Call"
            actionLink="/auth/login"
            secondaryActionLabel="Explore FAQ Desk"
            secondaryActionLink="#faqs"
          />
        </RNContainer>
      </section>

      <RNFooter />
    </div>
  );
}
