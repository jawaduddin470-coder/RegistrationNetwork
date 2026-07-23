"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, ArrowRight, ShieldCheck, Check, Sparkles, 
  HelpCircle, UserCheck, Zap, Laptop, Star, Award, 
  Timer, ThumbsUp, Search, Calendar, ChevronRight, FileText,
  Target, Flame, CheckSquare, Plus, Video, CreditCard,
  Lock, ArrowUpRight, HelpCircle as HelpIcon, Globe, MapPin, PhoneCall
} from "lucide-react";
import Link from "next/link";

// Central design configs & reusable components
import { COLORS, ANIMATIONS } from "@/config/design-tokens";
import { STATIC_SERVICES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNStats from "@/components/rn/RNStats";
import RNTimeline from "@/components/rn/RNTimeline";
import RNFAQ from "@/components/rn/RNFAQ";
import RNBadge from "@/components/rn/RNBadge";
import RNInput from "@/components/rn/RNInput";
import RNSelect from "@/components/rn/RNSelect";
import RNLogo from "@/components/rn/RNLogo";
import RNContainer from "@/components/rn/RNContainer";
import RNGrid from "@/components/rn/RNGrid";
import RNHero from "@/components/rn/RNHero";
import RNServiceCard from "@/components/rn/RNServiceCard";
import RNTestimonialCard from "@/components/rn/RNTestimonialCard";
import RNPricingCard from "@/components/rn/RNPricingCard";
import RNSearchBar from "@/components/rn/RNSearchBar";
import RNBreadcrumb from "@/components/rn/RNBreadcrumb";
import RNAccordion from "@/components/rn/RNAccordion";
import RNSectionTitle from "@/components/rn/RNSectionTitle";
import RNCTA from "@/components/rn/RNCTA";

export default function HomePage() {
  // 01 — Splash Screen state checking (Skip for returning users in same session)
  const [showSplash, setShowSplash] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(false);
  
  useEffect(() => {
    const hasShown = sessionStorage.getItem("regnet_splash_shown");
    if (!hasShown) {
      setShowSplash(true);
      const timer = setTimeout(() => {
        setShowSplash(false);
        sessionStorage.setItem("regnet_splash_shown", "true");
        setIsPageVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setIsPageVisible(true);
    }
  }, []);

  // 03 — Hero search queries
  const [heroSearch, setHeroSearch] = useState("");

  // 05 — Interactive Business Roadmap nodes
  const [activeRoadmapNode, setActiveRoadmapNode] = useState(2); // Default is Company Registration
  
  const roadmapNodes = [
    { id: 0, title: "1. Business Idea", desc: "Define your service value and partners. Start analyzing viability.", timeline: "Day 0" },
    { id: 1, title: "2. Choose Structure", desc: "Select Pvt Ltd vs LLP framework depending on funding models.", timeline: "Day 1-2" },
    { id: 2, title: "3. Company Registration", desc: "Obtain DSC, DIN approvals, reserve names, and file SPICe+ documents.", timeline: "Day 3-7" },
    { id: 3, title: "4. GST Registration", desc: "Acquire your GSTIN tax registration to collect and offset tax credits.", timeline: "Day 8-10" },
    { id: 4, title: "5. Trademark (™)", desc: "Submit logo artwork class registration to prevent brand copies.", timeline: "Day 11-12" },
    { id: 5, title: "6. Compliance setup", desc: "Prepare INC-20A filings and configure annual ROC logs.", timeline: "Ongoing" },
    { id: 6, title: "7. Growth & Scale", desc: "Acquire secondary licenses, audits, and pitch VC funds.", timeline: "Infinity" },
  ];

  // 08 — Business Structure Selector questionnaire state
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
        setStructureResult("Limited Liability Partnership (LLP) — Perfect for bootsrapped partners seeking limited liability and low compliances.");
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

  // 11 — Founder profile (replaces fake testimonials)
  // No carousel needed — single real founder card

  // 13 — FAQ search query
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

  // 14 — Lead Generation state
  const [leadForm, setLeadForm] = useState({ name: "", phone: "", email: "", business: "", city: "", service: "", message: "" });
  const [leadSuccess, setLeadSuccess] = useState(false);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone || !leadForm.email) return;
    setLeadSuccess(true);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetElement = document.querySelector(href);
      if (targetElement) {
        const offset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* 01 — Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white text-navy-950"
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
                  className="flex h-14 w-14 items-center justify-center font-bold text-navy-950 rounded-2xl shadow-sm"
                  style={{ backgroundColor: COLORS.emerald[500] }}
                >
                  <Building2 className="h-8 w-8" />
                </div>
                <span className="text-2xl font-extrabold tracking-tight font-heading text-navy-950">
                  Registration<span style={{ color: COLORS.emerald[500] }}>Network</span>
                </span>
              </div>
              
              {/* Underline green animation */}
              <motion.div 
                initial={{ width: 0 }} 
                animate={{ width: 140 }} 
                transition={{ delay: 0.4, duration: 0.8, ease: "easeInOut" }}
                className="h-1 bg-emerald-500 mx-auto rounded-full"
              />
              
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.4 }}
                className="text-[10px] text-slate-400 font-bold uppercase tracking-widest"
              >
                Incorporate • Protect • Grow
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actual Homepage content */}
      <div className={`flex min-h-screen flex-col bg-slate-50 dark:bg-navy-950 ${isPageVisible ? "opacity-100" : "opacity-0"}`}>
        
        {/* 02 — Sticky Navbar */}
        <RNNavbar />

        {/* 03 — Hero Section */}
        <RNHero
          badge={
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/30 px-4 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" /> Automating Indian Corporate registries
            </div>
          }
          title={
            <>
              Build your business. <br />
              <span style={{ color: COLORS.emerald[500] }}>We&apos;ll handle the paperwork.</span>
            </>
          }
          description="Ditch tedious courier visits, hidden legal costs, and directory hassles. File Private Limited, LLP, GST and Trademarks in a premium founder dashboard."
          actions={
            <div className="space-y-4 w-full sm:w-auto">
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filing Private Limited, GST, Trademark..."
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  className="w-full sm:w-[320px] rounded-xl border border-navy-200 bg-white pl-11 pr-4 py-3 text-xs md:text-sm text-navy-950 focus:border-emerald-500 focus:outline-none dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a href="#selector" onClick={(e) => handleNavClick(e, "#selector")}>
                  <RNButton variant="emerald" className="w-full sm:w-auto font-bold uppercase tracking-wider text-xs">
                    Launch Entity Builder
                  </RNButton>
                </a>
                <a href="#services" onClick={(e) => handleNavClick(e, "#services")}>
                  <RNButton variant="outline" className="w-full sm:w-auto font-bold uppercase tracking-wider text-xs">
                    Explore Services
                  </RNButton>
                </a>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 text-center sm:text-left">
                ⭐ Trusted by 10,000+ Indian founders with 99.4% filing accuracy.
              </p>
            </div>
          }
          visual={
            /* Interactive roadmap teaser illustration */
            <RNCard hoverEffect={false} className="w-full max-w-sm p-5 border border-navy-100 dark:border-navy-900 bg-white/70 dark:bg-navy-950/40 glass-effect">
              <div className="flex items-center justify-between border-b border-navy-50 dark:border-navy-900 pb-3 mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Interactive Roadmap</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              
              <div className="space-y-3.5">
                {[
                  { step: "Entity Name Check", time: "Day 1-2", done: true },
                  { step: "DSC & DIN Issuance", time: "Day 3-4", active: true },
                  { step: "SPICe+ MCA filing", time: "Day 5-7" },
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs p-2 rounded-lg border border-slate-50 dark:border-navy-900/40 bg-slate-50/50 dark:bg-navy-900/30">
                    <span className="flex items-center gap-2 text-slate-300 font-medium">
                      <span className={`h-4 w-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                        item.done 
                          ? "bg-emerald-500 text-navy-950" 
                          : item.active 
                            ? "bg-amber-500 text-navy-950 animate-pulse" 
                            : "bg-navy-900 text-slate-500 border border-slate-800"
                      }`}>
                        {item.done ? "✓" : idx + 1}
                      </span>
                      {item.step}
                    </span>
                    <span className="text-[10px] text-slate-500 font-bold">{item.time}</span>
                  </div>
                ))}
              </div>
            </RNCard>
          }
        />

        {/* 04 — Trust Section */}
        <section className="py-12 px-4 bg-white dark:bg-navy-950/20 border-y border-navy-100/50 dark:border-navy-900/30">
          <RNContainer>
            <RNStats />
            
              {/* Incorporated startups trust bar */}
              <div className="mt-12 border-t border-slate-100 dark:border-navy-900 pt-8 text-center space-y-4">
                <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                  Trusted by Indian founders across every industry
                </span>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-30 dark:opacity-40 select-none grayscale">
                  <span className="text-sm font-extrabold tracking-tight font-heading text-navy-950 dark:text-white">TECH STARTUPS</span>
                  <span className="text-sm font-extrabold tracking-tight font-heading text-navy-950 dark:text-white">D2C BRANDS</span>
                  <span className="text-sm font-extrabold tracking-tight font-heading text-navy-950 dark:text-white">FINTECH</span>
                  <span className="text-sm font-extrabold tracking-tight font-heading text-navy-950 dark:text-white">HEALTHCARE</span>
                </div>
              </div>
          </RNContainer>
        </section>

        {/* 05 — Interactive Business Roadmap */}
        <section id="services" className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
          <RNContainer>
            <RNSectionTitle
              subtitle="Signature Feature"
              title="Interactive Business Roadmap"
              description="A visualization of your corporate registry setup lifecycle. Click the steps to explore milestones."
              className="mb-16"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Sidebar list of nodes */}
              <div className="lg:col-span-5 space-y-2">
                {roadmapNodes.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => setActiveRoadmapNode(node.id)}
                    className="w-full text-left"
                  >
                    <div 
                      className={`p-4 rounded-xl border transition-premium flex items-center justify-between gap-4 cursor-pointer ${
                        activeRoadmapNode === node.id
                          ? "border-emerald-500 bg-emerald-500/10 dark:bg-emerald-950/20"
                          : "border-navy-100 bg-white hover:border-emerald-500/20 dark:border-navy-900 dark:bg-navy-950/20"
                      }`}
                    >
                      <div>
                        <span className={`block text-xs font-bold transition-premium ${
                          activeRoadmapNode === node.id ? "text-emerald-400" : "text-navy-950 dark:text-white"
                        }`}>
                          {node.title}
                        </span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">Timeline: {node.timeline}</span>
                      </div>
                      <ChevronRight className={`h-4 w-4 transition-premium ${
                        activeRoadmapNode === node.id ? "text-emerald-400 translate-x-0.5" : "text-slate-400"
                      }`} />
                    </div>
                  </button>
                ))}
              </div>

              {/* Dynamic details pane */}
              <div className="lg:col-span-7 h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRoadmapNode}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    <RNCard hoverEffect={false} className="p-8 border-2 border-emerald-500/30 h-full flex flex-col justify-between min-h-[360px]">
                      <div className="space-y-6">
                        <div className="flex justify-between items-center">
                          <RNBadge variant="emerald">Step {activeRoadmapNode + 1} of {roadmapNodes.length}</RNBadge>
                          <span className="text-xs text-slate-400 font-bold">Standard Limit: {roadmapNodes[activeRoadmapNode].timeline}</span>
                        </div>
                        
                        <h3 className="text-xl md:text-2xl font-black text-navy-950 dark:text-white font-heading">
                          {roadmapNodes[activeRoadmapNode].title.split(". ")[1]}
                        </h3>
                        
                        <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
                          {roadmapNodes[activeRoadmapNode].desc}
                        </p>

                        <ul className="space-y-2 text-xs text-slate-400">
                          <li className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Direct verification checks by corporate registry desk
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Automatic sync to your compliance vault dashboard
                          </li>
                        </ul>
                      </div>

                      <div className="pt-8 border-t border-navy-50 dark:border-navy-900/50 mt-6 flex justify-end">
                        <a href="#lead-gen">
                          <RNButton variant="emerald" className="gap-1 text-xs">
                            Initialize Step <ArrowRight className="h-4 w-4" />
                          </RNButton>
                        </a>
                      </div>
                    </RNCard>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </RNContainer>
        </section>

        {/* 06 — Start • Build • Grow */}
        <section className="py-24 px-4 bg-white dark:bg-navy-950/20 border-y border-navy-100/30 dark:border-navy-900/20">
          <RNContainer>
            <RNSectionTitle
              subtitle="Categorized Offerings"
              title="Start • Build • Grow"
              description="SaaS framework modules to support your business lifecycle across India."
              className="mb-16"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* START */}
              <RNCard className="p-6 space-y-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black font-heading text-navy-950 dark:text-white">1. START</h3>
                  <p className="text-xs text-slate-400 mt-1">Incorporate entities and secure basic tax footprints.</p>
                </div>
                <ul className="space-y-3 border-t border-slate-50 dark:border-navy-900/40 pt-4 text-xs text-slate-400">
                  <li className="flex justify-between"><span>Private Limited Company</span> <span className="font-bold text-emerald-500">7-10 Days</span></li>
                  <li className="flex justify-between"><span>Limited Liability Partnership</span> <span className="font-bold text-slate-200">LLP</span></li>
                  <li className="flex justify-between"><span>GST Registration</span> <span className="font-bold text-slate-200">Tax</span></li>
                  <li className="flex justify-between"><span>MSME Certification</span> <span className="font-bold text-slate-200">Udyam</span></li>
                  <li className="flex justify-between"><span>FSSAI License</span> <span className="font-bold text-slate-200">Food</span></li>
                </ul>
              </RNCard>

              {/* BUILD */}
              <RNCard className="p-6 space-y-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black font-heading text-navy-950 dark:text-white">2. BUILD</h3>
                  <p className="text-xs text-slate-400 mt-1">Protect brands, formalize deeds, and structure accounts.</p>
                </div>
                <ul className="space-y-3 border-t border-slate-50 dark:border-navy-900/40 pt-4 text-xs text-slate-400">
                  <li className="flex justify-between"><span>Trademark Filing (™)</span> <span className="font-bold text-emerald-500">Filing</span></li>
                  <li className="flex justify-between"><span>Legal Agreements</span> <span className="font-bold text-slate-200">Contracts</span></li>
                  <li className="flex justify-between"><span>Accounting Setup</span> <span className="font-bold text-slate-200">Ledgers</span></li>
                  <li className="flex justify-between"><span>Corporate Income Tax</span> <span className="font-bold text-slate-200">ITR-6</span></li>
                </ul>
              </RNCard>

              {/* GROW */}
              <RNCard className="p-6 space-y-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black font-heading text-navy-950 dark:text-white">3. GROW</h3>
                  <p className="text-xs text-slate-400 mt-1">Ensure continuous statutory compliance and audit audits.</p>
                </div>
                <ul className="space-y-3 border-t border-slate-50 dark:border-navy-900/40 pt-4 text-xs text-slate-400">
                  <li className="flex justify-between"><span>ROC Annual Compliance</span> <span className="font-bold text-emerald-500">AOC-4 / MGT-7</span></li>
                  <li className="flex justify-between"><span>VC Fundraising Audits</span> <span className="font-bold text-slate-200">Due Diligence</span></li>
                  <li className="flex justify-between"><span>GeM Portal Registration</span> <span className="font-bold text-slate-200">Govt Bid</span></li>
                  <li className="flex justify-between"><span>ONDC Seller Setup</span> <span className="font-bold text-slate-200">Commerce</span></li>
                </ul>
              </RNCard>
            </div>
          </RNContainer>
        </section>

        {/* 07 — Popular Services */}
        <section className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
          <RNContainer>
            <RNSectionTitle
              subtitle="Popular Services"
              title="Acquire Essential Business Credentials"
              description="A listing of our most requested digital corporate setup services."
              className="mb-16"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {STATIC_SERVICES.map((service) => (
                <RNServiceCard
                  key={service.id}
                  title={service.title}
                  description={service.description}
                  slug={service.slug}
                  price={service.pricingPlans[0].price}
                  timeline={service.processingTime}
                  icon={Building2}
                />
              ))}
            </div>
          </RNContainer>
        </section>

        {/* 08 — Business Structure Selector */}
        <section id="selector" className="py-24 px-4 bg-white dark:bg-navy-950/20 border-y border-navy-100/30 dark:border-navy-900/20">
          <RNContainer className="max-w-3xl">
            <RNSectionTitle
              subtitle="Interactive Quiz"
              title="Business Structure Selector"
              description="Determine the optimal entity framework for your enterprise goals."
              className="mb-12"
            />

            <RNCard hoverEffect={false} className="border border-navy-100 dark:border-navy-900 p-6 md:p-8 space-y-6">
              <AnimatePresence mode="wait">
                {selectorStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <h3 className="font-bold text-sm md:text-base text-navy-950 dark:text-white">Q1: How many co-founders are starting this business?</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button 
                        onClick={() => { setFounders("solo"); setSelectorStep(2); }}
                        className="p-4 rounded-xl border text-xs font-bold bg-white dark:bg-navy-950/40 hover:border-emerald-500 text-left transition-premium cursor-pointer"
                      >
                        Solo Founder (Just Me)
                      </button>
                      <button 
                        onClick={() => { setFounders("multiple"); setSelectorStep(2); }}
                        className="p-4 rounded-xl border text-xs font-bold bg-white dark:bg-navy-950/40 hover:border-emerald-500 text-left transition-premium cursor-pointer"
                      >
                        Multiple Partners (2+ People)
                      </button>
                    </div>
                  </motion.div>
                )}

                {selectorStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <h3 className="font-bold text-sm md:text-base text-navy-950 dark:text-white">Q2: What is your primary funding model?</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button 
                        onClick={() => { setFunding("vc"); setLiability("limited"); handleEvaluateStructure(); }}
                        className="p-4 rounded-xl border text-xs font-bold bg-white dark:bg-navy-950/40 hover:border-emerald-500 text-left transition-premium cursor-pointer"
                      >
                        Raise Venture Capital Equity
                      </button>
                      <button 
                        onClick={() => { setFunding("bootstrap"); setSelectorStep(3); }}
                        className="p-4 rounded-xl border text-xs font-bold bg-white dark:bg-navy-950/40 hover:border-emerald-500 text-left transition-premium cursor-pointer"
                      >
                        Bootstrap / Self-Funded
                      </button>
                    </div>
                  </motion.div>
                )}

                {selectorStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <h3 className="font-bold text-sm md:text-base text-navy-950 dark:text-white">Q3: Do you require personal liability protection?</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button 
                        onClick={() => { setLiability("limited"); handleEvaluateStructure(); }}
                        className="p-4 rounded-xl border text-xs font-bold bg-white dark:bg-navy-950/40 hover:border-emerald-500 text-left transition-premium cursor-pointer"
                      >
                        Yes, Limited Liability
                      </button>
                      <button 
                        onClick={() => { setLiability("unlimited"); handleEvaluateStructure(); }}
                        className="p-4 rounded-xl border text-xs font-bold bg-white dark:bg-navy-950/40 hover:border-emerald-500 text-left transition-premium cursor-pointer"
                      >
                        No, Keep Compliance Minimal
                      </button>
                    </div>
                  </motion.div>
                )}

                {selectorStep === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-6 text-center"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Result Recommendation</span>
                      <h4 className="text-lg md:text-xl font-black text-emerald-500 font-heading">
                        {structureResult?.split(" — ")[0]}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed max-w-md mx-auto mt-2">
                        {structureResult?.split(" — ")[1]}
                      </p>
                    </div>

                    <div className="text-[9px] text-slate-500 leading-relaxed max-w-sm mx-auto border-t border-slate-100 dark:border-navy-900 pt-4">
                      <strong>Disclaimer:</strong> This wizard is for information mapping purposes and does not constitute formal legal counsel. Coordinate setup with specialists at checkout.
                    </div>

                    <div className="flex gap-4 justify-center pt-2">
                      <button 
                        onClick={handleResetSelector}
                        className="rounded-xl border border-navy-200 px-4 py-2 text-xs font-bold text-slate-400 hover:bg-slate-50 transition-premium cursor-pointer"
                      >
                        Reset Quiz
                      </button>
                      <a href="#lead-gen">
                        <RNButton variant="emerald" className="text-xs">
                          Initialize Setup
                        </RNButton>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </RNCard>
          </RNContainer>
        </section>

        {/* 09 — Why RegistrationNetwork */}
        <section id="about" className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
          <RNContainer>
            <RNSectionTitle
              subtitle="Platform Integrity"
              title="Why RegistrationNetwork"
              description="A legal tech platform built like modern software, not a brochure."
              className="mb-16"
            />

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <RNCard className="md:col-span-2 p-6 flex flex-col justify-between min-h-[220px]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                  <Laptop className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-navy-950 dark:text-white font-heading">1. Digital Tracking Dashboard</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Check file progress real-time. No missing milestones. We map every registrar step onto a clean visual timeline.
                  </p>
                </div>
              </RNCard>

              <RNCard className="p-6 flex flex-col justify-between min-h-[220px]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-navy-950 dark:text-white font-heading">2. Assigned Case Officers</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Corporate registry specialists address department query logs directly on your behalf.
                  </p>
                </div>
              </RNCard>

              <RNCard className="p-6 flex flex-col justify-between min-h-[220px]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-navy-950 dark:text-white font-heading">3. Secure Document Vault</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Upload scanned identity credentials with secure database encryptions.
                  </p>
                </div>
              </RNCard>

              <RNCard className="md:col-span-2 p-6 flex flex-col justify-between min-h-[220px]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                  <ThumbsUp className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-navy-950 dark:text-white font-heading">4. Zero-Markup Transparent Processes</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Clear upfront pricing with no hidden charges. Ministry stamp duties are calculated dynamically at checkout based on actual state rates.
                  </p>
                </div>
              </RNCard>
            </div>
          </RNContainer>
        </section>

        {/* 10 — How It Works */}
        <section className="py-24 px-4 bg-white dark:bg-navy-950/20 border-y border-navy-100/30 dark:border-navy-900/20">
          <RNContainer>
            <RNSectionTitle
              subtitle="Step-by-step"
              title="How It Works"
              description="From idea to active incorporation in four simple digital steps."
              className="mb-16"
            />

            {/* Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {[
                { step: "01", title: "Tell us your requirement", desc: "Select services or complete the structure selector quiz." },
                { step: "02", title: "Speak with Expert", desc: "Schedule a brief onboarding call to finalize entity name options." },
                { step: "03", title: "Upload Documents", desc: "Drag and drop scanned identity proofs inside the Secure Vault." },
                { step: "04", title: "Registration Complete", desc: "Track live filings. Download verified certificates instantly." },
              ].map((item, idx) => (
                <div key={idx} className="relative space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-navy-950 font-black text-sm font-heading shadow-md shadow-emerald-500/10">
                      {item.step}
                    </span>
                    <span className="h-0.5 bg-navy-100 dark:bg-navy-900 flex-grow hidden md:block" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-navy-950 dark:text-white font-heading">{item.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2 font-sans">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </RNContainer>
        </section>

        {/* 11 — Founder / About Section */}
        <section className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
          <RNContainer className="max-w-3xl">
            <RNSectionTitle
              subtitle="About the Founder"
              title="Built by a Founder, For Founders"
              description="RegistrationNetwork was created to make Indian business registration accessible, transparent, and fast."
              className="mb-12"
            />

            <div className="rounded-2xl border border-slate-200 dark:border-navy-900 bg-white dark:bg-navy-950/40 p-8 flex flex-col md:flex-row items-center gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0 h-24 w-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-xl shadow-emerald-500/20">
                <span className="text-3xl font-black text-white font-heading">M</span>
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left space-y-3">
                <div>
                  <h3 className="text-xl font-black text-navy-950 dark:text-white font-heading">Mohammed Bilal Ahmed</h3>
                  <p className="text-sm font-semibold text-emerald-500 mt-0.5">Founder, RegistrationNetwork</p>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                  Passionate about making legal infrastructure accessible to every Indian entrepreneur. 
                  RegistrationNetwork was built to eliminate the confusion, delays and hidden costs of traditional business registration.
                </p>
                <a
                  href="https://www.linkedin.com/in/mohammed-bilal-ahmed-057bab37a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-navy-800 px-4 py-2 text-xs font-bold text-navy-950 dark:text-white hover:border-emerald-500 hover:text-emerald-500 transition-all"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </RNContainer>
        </section>

        {/* 12 — Latest Articles */}
        <section id="resources" className="py-24 px-4 bg-white dark:bg-navy-950/20 border-y border-navy-100/30 dark:border-navy-900/20">
          <RNContainer>
            <RNSectionTitle
              subtitle="Latest Publications"
              title="Resources & Guides"
              description="Stay updated with Ministry of Corporate Affairs norms and compliance requirements."
              className="mb-16"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "How to Incorporate a Private Limited in India", desc: "A comprehensive checklist of DIN, DSC, RUN approvals and SPICe+ instructions.", date: "July 2026", time: "6 Min Read" },
                { title: "LLP vs Pvt Ltd: The Complete 2026 Comparison", desc: "Analyze setup costs, tax implications, audit exemptions, and VC fundability.", date: "June 2026", time: "8 Min Read" },
              ].map((art, idx) => (
                <RNCard key={idx} className="p-6 flex flex-col justify-between h-full">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      <span>{art.date}</span>
                      <span>{art.time}</span>
                    </div>
                    <h3 className="text-base font-bold text-navy-950 dark:text-white font-heading hover:text-emerald-500 transition-premium">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{art.desc}</p>
                  </div>
                  <div className="border-t border-slate-50 dark:border-navy-900/50 pt-4 mt-6 flex justify-end">
                    <a href="#lead-gen" className="text-xs font-bold text-emerald-500 inline-flex items-center gap-1">
                      Read Article <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </RNCard>
              ))}
            </div>
          </RNContainer>
        </section>

        {/* 13 — FAQ Accordion */}
        <section id="faqs" className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
          <RNContainer className="max-w-2xl space-y-8">
            <RNSectionTitle
              subtitle="Direct Answers"
              title="Frequently Asked Questions"
              description="Search our database of Indian incorporation and compliance queries."
            />

            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Search help topics (e.g. GST, capital)..."
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                className="w-full rounded-xl border border-navy-200 bg-white pl-11 pr-4 py-3 text-xs md:text-sm text-navy-950 focus:border-emerald-500 focus:outline-none dark:border-navy-800 dark:bg-navy-950 dark:text-white"
              />
            </div>

            {filteredFAQs.length > 0 ? (
              <RNFAQ items={filteredFAQs} />
            ) : (
              <p className="text-center text-xs text-slate-400">No help articles match your search criteria.</p>
            )}
          </RNContainer>
        </section>

        {/* 14 — Lead Generation Form */}
        <section id="contact" className="py-24 px-4 bg-white dark:bg-navy-950/20 border-t border-navy-100/30 dark:border-navy-900/20">
          <RNContainer className="max-w-md">
            <div id="lead-gen" className="text-center mb-8">
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Instant Callback</span>
              <h2 className="text-2xl font-extrabold tracking-tight mt-1 text-navy-950 dark:text-white font-heading">
                Tell us what you&apos;re building
              </h2>
              <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto">
                Submit details below. A business setup executive will reach out to resolve your queries within 30 minutes.
              </p>
            </div>

            <RNCard hoverEffect={false} className="border border-navy-100 dark:border-navy-900 p-6 md:p-8">
              {leadSuccess ? (
                <div className="text-center py-10 space-y-4">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                    <Check className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy-950 dark:text-white font-heading">Thank You</h3>
                    <p className="text-xs text-slate-400 mt-1">Our specialist will call you shortly at {leadForm.phone}.</p>
                  </div>
                  <button 
                    onClick={() => { setLeadSuccess(false); setLeadForm({ name: "", phone: "", email: "", business: "", city: "", service: "", message: "" }); }}
                    className="text-xs font-semibold text-emerald-500 hover:underline"
                  >
                    Submit another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <RNInput
                    label="Founder Name"
                    required
                    placeholder="e.g. Merajuddin"
                    value={leadForm.name}
                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                  />
                  <RNInput
                    label="Mobile Number"
                    required
                    type="tel"
                    placeholder="e.g. +91 98765 01234"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                  />
                  <RNInput
                    label="Email Address"
                    required
                    type="email"
                    placeholder="e.g. founder@spacex.in"
                    value={leadForm.email}
                    onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                  />
                  <RNInput
                    label="Proposed Business/Brand Name"
                    placeholder="e.g. Acme Technologies Pvt Ltd"
                    value={leadForm.business}
                    onChange={(e) => setLeadForm({ ...leadForm, business: e.target.value })}
                  />
                  <RNInput
                    label="City location"
                    placeholder="e.g. Bengaluru, KA"
                    value={leadForm.city}
                    onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })}
                  />
                  <RNSelect
                    label="Target Service"
                    options={[
                      { value: "", label: "Choose service..." },
                      { value: "pvt-ltd", label: "Private Limited Setup" },
                      { value: "llp", label: "LLP Incorporation" },
                      { value: "gst", label: "GST Setup & filing" },
                      { value: "trademark", label: "Trademark Filing" },
                    ]}
                    value={leadForm.service}
                    onChange={(e) => setLeadForm({ ...leadForm, service: e.target.value })}
                  />
                  <div>
                    <label className="block text-xs font-semibold text-navy-800 dark:text-navy-200 mb-1.5">Your Message / Note</label>
                    <textarea
                      rows={3}
                      placeholder="Details about partners, authorized capital, etc."
                      value={leadForm.message}
                      onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })}
                      className="w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-xs md:text-sm text-navy-950 focus:border-emerald-500 focus:outline-none dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                    />
                  </div>
                  <RNButton type="submit" variant="emerald" className="w-full font-bold uppercase tracking-wider text-xs">
                    Get Expert Guidance
                  </RNButton>
                </form>
              )}
            </RNCard>
          </RNContainer>
        </section>

        {/* 15 — Final CTA */}
        <section id="pricing" className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
          <RNContainer>
            <RNCTA
              title="Your Business Deserves More Than Paperwork"
              description="Incorporate, register tax footprint, and automate compliance operations in under 10 days."
              actionLabel="Launch Entity Builder"
              actionLink="#selector"
              secondaryActionLabel="Explore Packages"
              secondaryActionLink="#services"
            />
          </RNContainer>
        </section>

        {/* 16 — Footer */}
        <RNFooter />
      </div>
    </>
  );
}
