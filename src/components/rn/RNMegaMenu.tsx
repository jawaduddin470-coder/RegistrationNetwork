"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  FileCheck,
  Scale,
  CalendarRange,
  ArrowRight,
  Sparkles,
  ChevronRight,
} from "lucide-react";

interface RNMegaMenuProps {
  onItemClick?: () => void;
}

export default function RNMegaMenu({ onItemClick }: RNMegaMenuProps) {
  const categories = [
    {
      title: "Business Registration",
      icon: Building2,
      color: "text-[#10B981]",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
      items: [
        { name: "Private Limited Company", slug: "pvt-ltd", desc: "Most popular for high-growth startups" },
        { name: "Limited Liability Partnership (LLP)", slug: "llp", desc: "Ideal for partners & consultancy firms" },
        { name: "One Person Company (OPC)", slug: "opc", desc: "100% solo founder ownership structure" },
        { name: "Partnership Firm", slug: "partnership-firm", desc: "Simple registration for co-founders" },
      ],
    },
    {
      title: "Licenses & Registrations",
      icon: FileCheck,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100",
      items: [
        { name: "GST Registration", slug: "gst-registration", desc: "Mandatory tax registration for sales" },
        { name: "FSSAI Food License", slug: "fssai", desc: "Required for restaurants & cloud kitchens" },
        { name: "Udyam MSME Certificate", slug: "msme-udyam", desc: "Govt subsidies & priority bank loans" },
        { name: "Import Export Code (IEC)", slug: "iec", desc: "Essential DGFT code for overseas trade" },
      ],
    },
    {
      title: "Legal & Intellectual Property",
      icon: Scale,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-100",
      items: [
        { name: "Trademark Filing (™)", slug: "trademark", desc: "Protect your brand name & logo rights" },
        { name: "Legal Document Drafting", slug: "legal-drafting", desc: "Co-founder deeds, NDAs & Contracts" },
        { name: "Startup India DPIIT", slug: "startup-india", desc: "Tax exemption & govt seed funding" },
      ],
    },
    {
      title: "Compliance & Taxation",
      icon: CalendarRange,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-100",
      items: [
        { name: "ROC Annual Filing", slug: "roc-filing", desc: "MCA director logs & annual balance sheets" },
        { name: "GST Return Filing", slug: "gst-returns", desc: "Monthly & quarterly GSTR-1 / GSTR-3B" },
        { name: "Accounting & Virtual CFO", slug: "accounting", desc: "Outsourced financial bookkeeping" },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-full left-1/2 -translate-x-1/2 w-[90vw] max-w-5xl mt-3 rounded-[24px] bg-white border border-black/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.14)] p-6 md:p-8 z-50 overflow-hidden text-[#0A0F1D]"
    >
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.title} className="space-y-3.5">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${cat.bg} border ${cat.border} ${cat.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-extrabold text-[#0A0F1D] font-heading tracking-tight">
                  {cat.title}
                </h4>
              </div>

              <div className="space-y-1">
                {cat.items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    onClick={onItemClick}
                    className="group block p-2 rounded-xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-[#10B981] transition-colors">
                        {item.name}
                      </span>
                      <ChevronRight className="h-3 w-3 text-slate-400 group-hover:text-[#10B981] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5 font-sans">
                      {item.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Banner */}
      <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Sparkles className="h-4 w-4 text-[#10B981] flex-shrink-0" />
          <span>Need custom business filing assistance? Talk with our Chartered Accountants.</span>
        </div>
        <Link
          href="/services"
          onClick={onItemClick}
          className="text-xs font-bold text-[#10B981] hover:text-emerald-600 flex items-center gap-1 transition-colors flex-shrink-0"
        >
          View All 50+ Services <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}
