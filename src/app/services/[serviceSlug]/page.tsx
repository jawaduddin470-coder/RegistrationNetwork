"use client";

import React, { use, useState } from "react";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2, Check, ShieldCheck, AlertCircle,
  HelpCircle, ArrowRight, Timer, FileText,
  Target, Info, Star, ChevronDown, CheckCircle2, PhoneCall, Sparkles, MessageSquare, Calendar, UserCheck
} from "lucide-react";
import { STATIC_SERVICES, STATIC_CATEGORIES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNAccordion from "@/components/rn/RNAccordion";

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

  // Default dynamic details generator for service specifics
  const getServiceMetadata = () => {
    return {
      eligibility: [
        "Valid identity proof & address details for business owners/promoters",
        "Valid registered office address proof (utility bill / rent agreement with NOC)",
        "Unique business name / brand logo artwork for registration",
        "Clean compliance track record with Statutory/MCA regulatory bodies",
      ],
      whatsIncluded: [
        "Name availability reservation & portal verification checks",
        "Document verification & drafting by qualified Chartered Accountants",
        "Government filing & statutory registration processing",
        "Official Certificate & registration credentials delivered to your dashboard",
      ],
      faqs: [
        {
          question: `How fast can ${service.title} be completed?`,
          answer: `Our legal team initiates document verification within 24 hours. Total processing time is estimated at ${service.processingTime}.`,
        },
        {
          question: "Can I track government approval status in real-time?",
          answer: "Yes! Once submitted, you receive live stage updates and certificate downloads directly inside your RegistrationNetwork account dashboard.",
        },
        {
          question: "How do I receive custom pricing details?",
          answer: "Click 'Request Pricing on WhatsApp' to connect directly with a senior compliance advisor who will review your specific entity requirements and share a transparent quote.",
        },
        {
          question: "What documents are required to get started?",
          answer: "Basic identity proofs (PAN, Aadhaar) and address proofs are needed initially. Our team guides you step-by-step through the checklist.",
        },
      ],
    };
  };

  const metadata = getServiceMetadata();

  const handleWhatsAppPricing = () => {
    const text = encodeURIComponent(
      `Hello RegistrationNetwork! I would like to request custom pricing and consultation for: ${service.title}`
    );
    window.open(`https://wa.me/919010588450?text=${text}`, "_blank");
  };

  const handleCallUs = () => {
    window.location.href = "tel:+919010588450";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
      <RNNavbar />

      <main className="flex-1 py-10 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-16">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-emerald-600 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-emerald-600 transition-colors">Services</Link>
          <span>/</span>
          <span className="text-slate-900 font-bold">{service.title}</span>
        </div>

        {/* ── 1. Hero Section ── */}
        <section className="relative rounded-3xl bg-white border border-slate-200 p-8 md:p-12 overflow-hidden shadow-sm">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  {category?.name || "LegalTech Service"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700">
                  <Timer className="h-3.5 w-3.5 text-emerald-600" />
                  Est. {service.processingTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-slate-900 leading-tight">
                {service.title}
              </h1>

              <p className="text-sm md:text-base text-slate-600 leading-relaxed font-sans max-w-2xl">
                {service.description}
              </p>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleWhatsAppPricing}
                  className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-500/15"
                >
                  <MessageSquare className="h-4 w-4" /> Request Pricing on WhatsApp
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById("lead-gen");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <Calendar className="h-4 w-4 text-emerald-400" /> Book Free Consultation
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500 pt-3 border-t border-slate-100 font-medium">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> 100% Statutory Guarantee
                </span>
                <span className="flex items-center gap-1.5">
                  <UserCheck className="h-4 w-4 text-emerald-600" /> Verified CA / Lawyer Review
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Real-time Dashboard Updates
                </span>
              </div>
            </div>

            {/* Right Card — Service Summary Card */}
            <div className="lg:col-span-4">
              <RNCard hoverEffect={false} className="p-6 space-y-5 bg-slate-50 border border-slate-200">
                <h3 className="text-base font-extrabold text-slate-900 font-heading border-b border-slate-200 pb-3 flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-emerald-600" />
                  Service Summary
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                    <span className="text-slate-500 font-medium">Processing Time</span>
                    <span className="font-bold text-slate-900">{service.processingTime}</span>
                  </div>

                  <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                    <span className="text-slate-500 font-medium">Filing Authority</span>
                    <span className="font-bold text-slate-900">Statutory / MCA</span>
                  </div>

                  <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                    <span className="text-slate-500 font-medium">Pricing</span>
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Shared on WhatsApp
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1.5">
                    <span className="text-slate-500 font-medium">Support</span>
                    <span className="font-bold text-slate-900">Dedicated CA Desk</span>
                  </div>
                </div>

                <button
                  onClick={handleWhatsAppPricing}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <MessageSquare className="h-4 w-4" /> Get Custom Quote
                </button>
              </RNCard>
            </div>
          </div>
        </section>

        {/* ── 2. Key Benefits Section ── */}
        <section className="space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
              Core Advantages
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-heading">
              Why Choose {service.title}?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.benefits.map((benefit, idx) => (
              <RNCard key={idx} className="p-6 bg-white border border-slate-200 flex flex-col justify-between space-y-3">
                <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <Check className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold text-slate-900 leading-relaxed font-sans">
                  {benefit}
                </p>
              </RNCard>
            ))}
          </div>
        </section>

        {/* ── 3. Eligibility & Whats Included Section ── */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 space-y-5 shadow-xs">
            <h3 className="text-xl font-extrabold text-slate-900 font-heading flex items-center gap-2 border-b border-slate-100 pb-3">
              <Target className="h-5 w-5 text-emerald-600" />
              Eligibility & Prerequisites
            </h3>
            <ul className="space-y-3 text-xs text-slate-700">
              {metadata.eligibility.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 space-y-5 shadow-xs">
            <h3 className="text-xl font-extrabold text-slate-900 font-heading flex items-center gap-2 border-b border-slate-100 pb-3">
              <Info className="h-5 w-5 text-emerald-600" />
              What Is Included
            </h3>
            <ul className="space-y-3 text-xs text-slate-700">
              {metadata.whatsIncluded.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 4. Required Documents Checklist ── */}
        <RNDocumentChecklist documents={service.documentsRequired} />

        {/* ── 5. Step-by-Step Process Timeline ── */}
        <RNProcessTimeline />

        {/* ── 6. FAQs Accordion ── */}
        <section className="rounded-3xl bg-white border border-slate-200 p-6 md:p-10 space-y-6 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <HelpCircle className="h-5 w-5 text-emerald-600" />
            <h3 className="text-xl font-extrabold text-slate-900 font-heading">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {metadata.faqs.map((faq, idx) => (
              <RNAccordion key={idx} title={faq.question} defaultOpen={idx === 0}>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {faq.answer}
                </p>
              </RNAccordion>
            ))}
          </div>
        </section>

        {/* ── 7. Related Add-on Services ── */}
        <RNSmartRecommendations currentServiceSlug={service.slug} />

        {/* ── 8. Free Consultation Call CTA Section ── */}
        <RNConsultationSection
          onOpenConsultation={() => {
            const formEl = document.getElementById("lead-gen");
            if (formEl) formEl.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </main>

      <RNFooter />

      {/* Floating Action FAB & Search Modal */}
      <RNFloatingQuickMenu
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenConsultation={() => {}}
      />
      <RNGlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
