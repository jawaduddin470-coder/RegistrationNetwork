"use client";

import React, { use, useState } from "react";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2, Check, X, ShieldCheck, AlertCircle,
  HelpCircle, ArrowRight, UserCheck, Timer, FileText,
  Target, Info, Star, ChevronDown, CheckCircle2, PhoneCall, Sparkles, MessageSquare
} from "lucide-react";
import { STATIC_SERVICES, STATIC_CATEGORIES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNAccordion from "@/components/rn/RNAccordion";

// New AI SaaS Components
import RNDocumentChecklist from "@/components/rn/RNDocumentChecklist";
import RNProcessTimeline from "@/components/rn/RNProcessTimeline";
import RNSmartRecommendations from "@/components/rn/RNSmartRecommendations";
import RNConsultationSection from "@/components/rn/RNConsultationSection";
import RNFloatingQuickMenu from "@/components/rn/RNFloatingQuickMenu";
import RNGlobalSearchModal from "@/components/rn/RNGlobalSearchModal";

interface ServicePageProps {
  params: Promise<{ serviceSlug: string }>;
}

export default function ServiceTemplatePage({ params }: ServicePageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const serviceSlug = resolvedParams.serviceSlug;
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const service = STATIC_SERVICES.find((srv) => srv.slug === serviceSlug);
  if (!service) {
    notFound();
  }

  const category = STATIC_CATEGORIES.find((cat) => cat.id === service.categoryId);

  // Default dynamic details generator
  const getServiceMetadata = () => {
    const isInc = service.categoryId === "business-registration";
    const isTax = service.categoryId === "taxation" || service.categoryId === "accounting-services";

    return {
      eligibility: [
        "Minimum required directors/partners based on entity structure",
        "Valid identity proof & registered office address in India",
        "Unique business name or logo artwork (if applying for IP/Trademark)",
      ],
      whatsIncluded: [
        "Name availability & statutory portal checks",
        "Document verification by Chartered Accountant",
        "Government filing & registration fee processing",
        "Official Certificate & PAN/TAN delivery to dashboard",
      ],
      whatsNotIncluded: [
        "State-specific stamp duty variations (calculated at checkout)",
        "Late filing penalty fees for previous overdue tax cycles",
      ],
      faqs: [
        {
          question: `How fast can ${service.title} be completed?`,
          answer: `Our legal team completes verification within 24 hours. Total processing time is estimated at ${service.processingTime}.`,
        },
        {
          question: "Can I track government approval status in real-time?",
          answer: "Yes! Once submitted, you receive live stage updates and document downloads directly inside your RegistrationNetwork account dashboard.",
        },
        {
          question: "Is there any hidden cost beyond the checkout price?",
          answer: "No. All professional fees, digital signatures, and government charges are fully transparent with zero hidden fees.",
        },
      ],
    };
  };

  const metadata = getServiceMetadata();

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello RegistrationNetwork! I want to get started with ${service.title}.`
    );
    window.open(`https://wa.me/919876501234?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-navy-950 text-white font-sans flex flex-col justify-between">
      <RNNavbar />

      <main className="flex-1 py-10 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-16">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-emerald-400">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-emerald-400">Services</Link>
          <span>/</span>
          <span className="text-emerald-400 font-bold">{service.title}</span>
        </div>

        {/* Service Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            {category && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-400 uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5" /> {category.name}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight leading-tight">
              {service.title}
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed font-medium max-w-2xl">
              {service.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold pt-2">
              <span className="flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl">
                <Timer className="h-4 w-4" /> Processing: {service.processingTime}
              </span>
              <span className="flex items-center gap-1.5 text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-xl">
                <ShieldCheck className="h-4 w-4" /> 100% CA Verified Filing
              </span>
            </div>
          </div>

          {/* Pricing & Checkout Card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 md:p-8 space-y-6 shadow-2xl">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Starting Package
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white font-heading">
                    ₹{service.pricingPlans?.[0]?.price?.toLocaleString("en-IN") || "4,999"}
                  </span>
                  <span className="text-xs text-slate-400 font-sans">+ Govt Fees</span>
                </div>
              </div>

              <div className="space-y-2 border-t border-b border-slate-800 py-4">
                <span className="text-xs font-bold text-slate-300 block">Package Includes:</span>
                {service.pricingPlans?.[0]?.features?.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <Link
                  href={`/checkout/${service.slug}`}
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-navy-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xl shadow-emerald-500/20"
                >
                  Proceed to Order <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  onClick={handleWhatsApp}
                  className="w-full py-3 px-4 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" /> Get Quote on WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 md:p-10 space-y-6">
          <h3 className="text-xl font-extrabold text-white font-heading border-b border-slate-800 pb-4">
            Key Advantages & Statutory Benefits
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-navy-950/80 border border-slate-800/80">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs md:text-sm font-semibold text-slate-200">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Document Checklist Component */}
        <RNDocumentChecklist documents={service.documentsRequired} />

        {/* 6-Step Process Timeline Component */}
        <RNProcessTimeline />

        {/* Smart Service Recommendations / Add-ons */}
        <RNSmartRecommendations currentServiceSlug={service.slug} />

        {/* Free Consultation CTA */}
        <RNConsultationSection
          onOpenConsultation={() => {
            const el = document.getElementById("lead-gen");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* FAQs */}
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 md:p-10 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
            <HelpCircle className="h-5 w-5 text-emerald-400" />
            <h3 className="text-xl font-extrabold text-white font-heading">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {metadata.faqs.map((faq, idx) => (
              <RNAccordion key={idx} title={faq.question} defaultOpen={idx === 0}>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {faq.answer}
                </p>
              </RNAccordion>
            ))}
          </div>
        </div>
      </main>

      <RNFooter />

      {/* Floating Action FAB & Global Search Modal */}
      <RNFloatingQuickMenu
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenConsultation={() => {
          const el = document.getElementById("lead-gen");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      <RNGlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
