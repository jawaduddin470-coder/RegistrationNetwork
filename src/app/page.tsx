"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2, ArrowRight, ShieldCheck, Check, Sparkles,
  HelpCircle, UserCheck, Zap, Laptop, Star, Award,
  Timer, ThumbsUp, Search, Calendar, ChevronRight, FileText,
  Target, Flame, CheckSquare, Plus, Video, CreditCard,
  Lock, ArrowUpRight, Globe, MapPin, PhoneCall
} from "lucide-react";
import Link from "next/link";

// Central design configs & reusable components
import { COLORS } from "@/config/design-tokens";
import { STATIC_SERVICES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNHero from "@/components/rn/RNHero";
import RNServiceCard from "@/components/rn/RNServiceCard";
import RNPricingCard from "@/components/rn/RNPricingCard";
import RNAccordion from "@/components/rn/RNAccordion";

// New AI SaaS Components
import RNAIServiceFinder from "@/components/rn/RNAIServiceFinder";
import RNTrustSection from "@/components/rn/RNTrustSection";
import RNStatsSection from "@/components/rn/RNStatsSection";
import RNTestimonialCarousel from "@/components/rn/RNTestimonialCarousel";
import RNConsultationSection from "@/components/rn/RNConsultationSection";
import RNFloatingQuickMenu from "@/components/rn/RNFloatingQuickMenu";
import RNGlobalSearchModal from "@/components/rn/RNGlobalSearchModal";

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const hasShown = sessionStorage.getItem("regnet_splash_shown");
    if (!hasShown) {
      setShowSplash(true);
      const timer = setTimeout(() => {
        setShowSplash(false);
        sessionStorage.setItem("regnet_splash_shown", "true");
        setIsPageVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      setIsPageVisible(true);
    }
  }, []);

  // Interactive Business Roadmap nodes
  const [activeRoadmapNode, setActiveRoadmapNode] = useState(2);
  const roadmapNodes = [
    { id: 0, title: "1. Business Idea", desc: "Define your service value and partners. Start analyzing viability.", timeline: "Day 0" },
    { id: 1, title: "2. Choose Structure", desc: "Select Pvt Ltd vs LLP framework depending on funding models.", timeline: "Day 1-2" },
    { id: 2, title: "3. Company Registration", desc: "Obtain DSC, DIN approvals, reserve names, and file SPICe+ documents.", timeline: "Day 3-7" },
    { id: 3, title: "4. GST Registration", desc: "Acquire your GSTIN tax registration to collect and offset tax credits.", timeline: "Day 8-10" },
    { id: 4, title: "5. Trademark (™)", desc: "Submit logo artwork class registration to prevent brand copies.", timeline: "Day 11-12" },
    { id: 5, title: "6. Compliance setup", desc: "Prepare INC-20A filings and configure annual ROC logs.", timeline: "Ongoing" },
    { id: 6, title: "7. Growth & Scale", desc: "Acquire secondary licenses, audits, and pitch VC funds.", timeline: "Infinity" },
  ];

  // Business Structure Selector state
  const [selectorStep, setSelectorStep] = useState(1);
  const [founders, setFounders] = useState("");
  const [funding, setFunding] = useState("");
  const [liability, setLiability] = useState("");
  const [structureResult, setStructureResult] = useState<string | null>(null);

  const handleEvaluateStructure = () => {
    if (funding === "vc") {
      setStructureResult("Private Limited Company (Pvt Ltd) — Required by VC/Angel investors to allocate shares and ESOPs.");
    } else if (founders === "solo") {
      if (liability === "limited") {
        setStructureResult("One Person Company (OPC) — Retain 100% control with limited liability protection.");
      } else {
        setStructureResult("Sole Proprietorship — Easiest setup for solo developers and freelancers with zero capital constraints.");
      }
    } else {
      if (liability === "limited") {
        setStructureResult("Limited Liability Partnership (LLP) — Perfect for bootstrapped partners seeking limited liability and low compliances.");
      } else {
        setStructureResult("Partnership Firm — Traditional structure for business partners, draft and register partnership deeds.");
      }
    }
    setSelectorStep(4);
  };

  const handleResetSelector = () => {
    setFounders("");
    setFunding("");
    setLiability("");
    setStructureResult(null);
    setSelectorStep(1);
  };

  // FAQ search query
  const [faqSearch, setFaqSearch] = useState("");
  const initialFAQs = [
    { question: "What is a DIN and DSC?", answer: "DIN is a Director Identification Number issued by the MCA, mandatory for anyone wishing to be a director of an Indian company. DSC is a Class 3 Digital Signature Certificate required to sign electronic incorporation files securely." },
    { question: "Can a foreigner start a company in India?", answer: "Yes. Foreign nationals and foreign entities can register a Private Limited Company in India through Foreign Direct Investment (FDI). However, at least one director must be a resident of India." },
    { question: "What is the minimum capital required for a Pvt Ltd?", answer: "There is no minimum paid-up capital required by law to incorporate a Private Limited Company. You can initiate a company with an authorized capital as low as ₹10,000." },
    { question: "How does the GST registration limit work?", answer: "GST registration is mandatory if your aggregate annual turnover exceeds ₹40 Lakhs (for supply of goods) or ₹20 Lakhs (for supply of services) in most states in India." }
  ];

  const filteredFAQs = initialFAQs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
      faq.answer.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <>
      {/* 01 — Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900 text-white"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.05, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center space-y-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-14 w-14 items-center justify-center font-bold text-slate-950 rounded-2xl shadow-lg"
                  style={{ backgroundColor: COLORS.emerald[500] }}
                >
                  <Building2 className="h-8 w-8 text-white" />
                </div>
                <span className="text-2xl font-extrabold tracking-tight font-heading text-white">
                  Registration<span style={{ color: COLORS.emerald[500] }}>Network</span>
                </span>
              </div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 140 }}
                transition={{ delay: 0.4, duration: 0.8, ease: "easeInOut" }}
                className="h-1 bg-emerald-500 mx-auto rounded-full"
              />
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                Incorporate • Protect • Scale
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actual Homepage content */}
      <div className={`flex min-h-screen flex-col bg-slate-50 text-slate-900 ${isPageVisible ? "opacity-100" : "opacity-0"}`}>
        
        {/* Sticky Navbar */}
        <RNNavbar />

        {/* Hero Section with AI Intelligent Finder */}
        <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-slate-50">
          {/* Ambient Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[450px] w-[800px] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1.5 text-xs font-bold text-emerald-700 shadow-xs">
              <Sparkles className="h-4 w-4 animate-pulse text-emerald-600" />
              AI-Powered LegalTech Platform for Startups
            </div>

            {/* Title & Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 font-heading tracking-tight leading-tight max-w-4xl mx-auto">
              Build your business. <br />
              <span className="text-emerald-600">We&apos;ll handle the paperwork.</span>
            </h1>

            <p className="text-sm md:text-base text-slate-600 font-sans max-w-2xl mx-auto leading-relaxed">
              Ditch tedious courier visits, hidden legal costs, and directory hassles. File Private Limited, LLP, GST and Trademarks in a modern founder dashboard.
            </p>

            {/* AI Service Search Component Embedded in Hero */}
            <div className="max-w-3xl mx-auto pt-4">
              <RNAIServiceFinder
                onOpenConsultation={() => {
                  const el = document.getElementById("lead-gen");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              />
            </div>
          </div>
        </section>

        {/* Animated Statistics Section */}
        <RNStatsSection />

        {/* Popular Services Section */}
        <section id="services" className="py-16 md:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
                Comprehensive Offerings
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-heading">
                Popular Business Services
              </h2>
              <p className="text-xs md:text-sm text-slate-600 font-sans">
                Everything required to launch, register statutory licenses, protect IP, and remain ROC compliant.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {STATIC_SERVICES.slice(0, 6).map((service) => (
                <RNServiceCard key={service.id} service={service} />
              ))}
            </div>

            <div className="text-center pt-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-900 font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
              >
                View All 50+ Business Services <ArrowRight className="h-4 w-4 text-emerald-600" />
              </Link>
            </div>
          </div>
        </section>

        {/* Business Structure Evaluator Tool */}
        <section id="selector" className="py-16 bg-white border-y border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 text-xs font-bold text-blue-700 uppercase tracking-widest">
                Interactive Decision Engine
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 font-heading">
                Which Business Entity Should You Choose?
              </h2>
              <p className="text-xs text-slate-600">
                Answer 3 quick questions to get an instant structural recommendation.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 md:p-8 space-y-6 shadow-sm">
              {selectorStep === 1 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900">Step 1: How many co-founders/partners are involved?</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => { setFounders("solo"); setSelectorStep(2); }}
                      className="p-4 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-left text-xs font-bold text-slate-800 hover:text-emerald-600 transition-all shadow-xs"
                    >
                      Single Founder (1 Person)
                    </button>
                    <button
                      onClick={() => { setFounders("multiple"); setSelectorStep(2); }}
                      className="p-4 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-left text-xs font-bold text-slate-800 hover:text-emerald-600 transition-all shadow-xs"
                    >
                      2 or More Co-Founders / Partners
                    </button>
                  </div>
                </div>
              )}

              {selectorStep === 2 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900">Step 2: Do you plan to raise Venture Capital (VC) equity funding?</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => { setFunding("vc"); handleEvaluateStructure(); }}
                      className="p-4 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-left text-xs font-bold text-slate-800 hover:text-emerald-600 transition-all shadow-xs"
                    >
                      Yes, plan to raise VC / Angel funding
                    </button>
                    <button
                      onClick={() => { setFunding("bootstrapped"); setSelectorStep(3); }}
                      className="p-4 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-left text-xs font-bold text-slate-800 hover:text-emerald-600 transition-all shadow-xs"
                    >
                      No, Bootstrapped / Self-funded business
                    </button>
                  </div>
                </div>
              )}

              {selectorStep === 3 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900">Step 3: What is your preferred liability risk protection?</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => { setLiability("limited"); handleEvaluateStructure(); }}
                      className="p-4 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-left text-xs font-bold text-slate-800 hover:text-emerald-600 transition-all shadow-xs"
                    >
                      Limited Liability (Personal assets protected)
                    </button>
                    <button
                      onClick={() => { setLiability("unlimited"); handleEvaluateStructure(); }}
                      className="p-4 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-left text-xs font-bold text-slate-800 hover:text-emerald-600 transition-all shadow-xs"
                    >
                      Low Initial Cost (Unlimited liability okay)
                    </button>
                  </div>
                </div>
              )}

              {selectorStep === 4 && structureResult && (
                <div className="space-y-4 text-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                    <Award className="h-6 w-6" />
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-900 font-heading">
                    Recommended Structure
                  </h4>
                  <p className="text-sm font-semibold text-emerald-700 max-w-lg mx-auto leading-relaxed">
                    {structureResult}
                  </p>
                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={handleResetSelector}
                      className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs transition-colors"
                    >
                      Start Over
                    </button>
                    <Link
                      href="/services/pvt-ltd"
                      className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors shadow-xs"
                    >
                      Start Registration
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Trust Section — 7 Pillars */}
        <RNTrustSection />

        {/* Interactive Roadmap Walkthrough */}
        <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
                Founder Journey
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-heading">
                Step-by-Step Business Incorporation Roadmap
              </h2>
              <p className="text-xs text-slate-600">
                Click any milestone below to see required filings and timeline milestones.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Nodes List */}
              <div className="lg:col-span-5 space-y-2">
                {roadmapNodes.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => setActiveRoadmapNode(node.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      activeRoadmapNode === node.id
                        ? "bg-white border-emerald-500 shadow-md text-emerald-700 font-bold"
                        : "bg-white/60 border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-xs font-bold font-heading">{node.title}</span>
                    <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded-md border border-slate-200">
                      {node.timeline}
                    </span>
                  </button>
                ))}
              </div>

              {/* Active Node Detail Display */}
              <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-8 space-y-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                    Selected Phase Details
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Est. Timeline: {roadmapNodes[activeRoadmapNode].timeline}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-black text-slate-900 font-heading">
                    {roadmapNodes[activeRoadmapNode].title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-sans">
                    {roadmapNodes[activeRoadmapNode].desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    Verified MCA & Statutory Guidance
                  </span>
                  <Link
                    href="/services/pvt-ltd"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors shadow-xs"
                  >
                    Initiate Phase <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Reviews / Testimonials Carousel */}
        <RNTestimonialCarousel />

        {/* Free Consultation CTA Section */}
        <RNConsultationSection
          onOpenConsultation={() => {
            const el = document.getElementById("contact");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Homepage FAQ Section */}
        <section id="faq" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 border border-purple-200 px-3.5 py-1 text-xs font-bold text-purple-700 uppercase tracking-widest">
                Knowledge Base
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 font-heading">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {filteredFAQs.map((faq, idx) => (
                <RNAccordion key={idx} title={faq.question} defaultOpen={idx === 0}>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {faq.answer}
                  </p>
                </RNAccordion>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <RNFooter />

        {/* Expandable Floating Quick Action FAB */}
        <RNFloatingQuickMenu
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenConsultation={() => {
            const el = document.getElementById("lead-gen");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Global Search Modal */}
        <RNGlobalSearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
        />
      </div>
    </>
  );
}
