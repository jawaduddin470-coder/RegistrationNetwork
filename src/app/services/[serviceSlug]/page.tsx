"use client";

import React, { use, useState, useEffect } from "react";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, Check, X, ShieldCheck, AlertCircle, 
  HelpCircle, ArrowRight, UserCheck, Timer, FileText, 
  Target, Info, Star, ChevronDown, CheckCircle2, PhoneCall
} from "lucide-react";
import { STATIC_SERVICES, STATIC_CATEGORIES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";
import RNSectionTitle from "@/components/rn/RNSectionTitle";
import RNAccordion from "@/components/rn/RNAccordion";
import RNBreadcrumb from "@/components/rn/RNBreadcrumb";
import RNInput from "@/components/rn/RNInput";

interface ServicePageProps {
  params: Promise<{ serviceSlug: string }>;
}

export default function ServiceTemplatePage({ params }: ServicePageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const serviceSlug = resolvedParams.serviceSlug;

  const service = STATIC_SERVICES.find((srv) => srv.slug === serviceSlug);
  if (!service) {
    notFound();
  }

  // Get matching category
  const category = STATIC_CATEGORIES.find((cat) => cat.id === service.categoryId);

  // Dynamic details generator based on service properties to avoid hardcoding
  const getServiceMetadata = () => {
    const isInc = service.categoryId === "business-registration";
    const isTax = service.categoryId === "taxation" || service.categoryId === "accounting-services";
    const isIp = service.categoryId === "trademark-ip";

    if (isInc) {
      return {
        eligibility: [
          "Minimum 2 Directors (For LLP/Pvt Ltd, 1 for OPC)",
          "No minimum capital requirement to initiate",
          "At least one Director/Partner must be an Indian Resident",
          "A unique proposed business name that doesn't conflict with active trademarks",
        ],
        processSteps: [
          { title: "Consultation Call", desc: "Speak with assigned case officers to review name options and DIN counts." },
          { title: "DSC & DIN Issuance", desc: "Obtain Digital Signatures and Director Identification numbers." },
          { title: "Name Reservation", desc: "Reserve name via RUN / SPICe+ MCA portals." },
          { title: "MOA & AOA Drafting", desc: "Prepare constitutional charter documents." },
          { title: "Registrar Approval", desc: "File SPICe+ incorporation forms to get certificate of incorporation." },
        ],
        whatsIncluded: [
          "Name Approval Search checks",
          "DSC (Digital Signature) tokens",
          "DIN allocation filing fees",
          "MOA & AOA charter drafts",
          "Corporate PAN & TAN allocations",
        ],
        whatsNotIncluded: [
          "Government stamp duties (calculated dynamically based on state capital)",
          "GST registration portal fees",
          "Corporate bank account minimum deposits",
        ],
        faqs: [
          { question: "What is the timeline for name approval?", answer: "Name approval typically takes 2-3 business days through the MCA Portal." },
          { question: "Can I register a company at a home address?", answer: "Yes, you can register using a residential address as long as you provide a utility bill and an NOC from the owner." }
        ]
      };
    }

    if (isTax) {
      return {
        eligibility: [
          "Annual service turnover exceeds ₹20 Lakhs (₹40 Lakhs for goods)",
          "E-Commerce sellers trading across state lines",
          "Voluntary registration for businesses seeking Input Tax Credits",
        ],
        processSteps: [
          { title: "Form Checklist", desc: "Upload PAN, Aadhaar, and address utility proofs inside Secure Vault." },
          { title: "Application Preparation", desc: "Format geographical codes and HSN mappings." },
          { title: "Officer Queries", desc: "Handle registrar queries or clarifying checks." },
          { title: "GSTIN Generation", desc: "Download verified GSTIN certificate logs." },
        ],
        whatsIncluded: [
          "GSTIN portal file preparation",
          "HSN/SAC catalog mappings",
          "Officer query logs follow-ups",
          "GSTIN certificate download links",
        ],
        whatsNotIncluded: [
          "Late filing fee penalties of prior tax cycles",
          "Physical ledger audits",
        ],
        faqs: [
          { question: "How long does GST registration take?", answer: "Usually 3-5 business days depending on officer checks." },
          { question: "Is GST mandatory for online sellers?", answer: "Yes, any merchant selling on marketplaces like Amazon or Swiggy requires a GSTIN." }
        ]
      };
    }

    if (isIp) {
      return {
        eligibility: [
          "Unique brand logo artwork or name slogan",
          "Individuals, Startups, or corporate entity owners",
          "Proof of prior brand usage affidavit (if applicable)",
        ],
        processSteps: [
          { title: "Availability Search", desc: "Search existing trademark database classes." },
          { title: "Class Selection", desc: "Map business sectors to trademark classes." },
          { title: "TM-48 Authorization", desc: "Sign legal proxy authorization to file." },
          { title: "Application Filing", desc: "Submit class registrations to the IP portal." },
        ],
        whatsIncluded: [
          "Trademark availability index search",
          "Legal TM-48 proxy authorization drafts",
          "IP portal submission filings",
          "Right to use ™ symbol instantly",
        ],
        whatsNotIncluded: [
          "Opposition hearing representation fees",
          "Trademark registry log renewals",
        ],
        faqs: [
          { question: "When can I use the ™ symbol?", answer: "Immediately upon receiving the filing application receipt (typically 24 hours)." },
          { question: "How long does full registration take?", answer: "Filing takes 2 days, but final registration (® symbol) takes 6-12 months." }
        ]
      };
    }

    // Default metadata fallback
    return {
      eligibility: [
        "Active company or partnership incorporation footprint",
        "Scanned identity records of owners",
      ],
      processSteps: [
        { title: "Requirement Intake", desc: "Select options and upload records." },
        { title: "Specialist Review", desc: "Verification of documents by assigned legal officer." },
        { title: "Govt Submission", desc: "File logs with portal desks." },
        { title: "Completion", desc: "Download credentials." },
      ],
      whatsIncluded: [
        "Filing fee inclusions",
        "Expert assistance advisory",
        "Portal filing verification checks",
      ],
      whatsNotIncluded: [
        "Late fee penal logs",
        "Secondary government taxes",
      ],
      faqs: [
        { question: "What is the standard turnaround time?", answer: "Most basic registrations take 3-5 business days." },
        { question: "Are there any hidden costs?", answer: "No, all government and professional fees are calculated upfront." }
      ]
    };
  };

  const meta = getServiceMetadata();

  // Selected pricing plan index
  const [activePlanIdx, setActivePlanIdx] = useState(0);
  const activePlan = service.pricingPlans[activePlanIdx] || service.pricingPlans[0];

  // Lead Form States
  const [leadForm, setLeadForm] = useState({ name: "", phone: "", email: "", msg: "" });
  const [leadSuccess, setLeadSuccess] = useState(false);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone || !leadForm.email) return;
    setLeadSuccess(true);
  };

  // Dynamic Related Recommendations
  const relatedServices = STATIC_SERVICES.filter(
    (srv) => srv.categoryId === service.categoryId && srv.id !== service.id
  ).slice(0, 3);

  // Monitor scroll for mobile sticky CTA visibility
  const [showStickyCta, setShowStickyCta] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyCta(true);
      } else {
        setShowStickyCta(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col relative pb-16 lg:pb-0">
      <RNNavbar />

      {/* Breadcrumbs */}
      <div className="bg-white dark:bg-navy-950/20 py-4 px-4 border-b border-navy-100/30 dark:border-navy-900/30">
        <RNContainer>
          <RNBreadcrumb 
            items={[
              { label: "Services", href: "/services" },
              { label: category?.name || "Category", href: `/services/category/${category?.slug}` },
              { label: service.title }
            ]}
          />
        </RNContainer>
      </div>

      {/* Service Hero */}
      <section className="py-16 md:py-24 bg-white dark:bg-navy-950/20 px-4 border-b border-navy-100/50 dark:border-navy-900/30">
        <RNContainer className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/30 px-4 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {service.processingTime}
            </span>
            
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-navy-950 dark:text-white font-heading leading-tight">
              {service.title}
            </h1>
            
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans max-w-xl">
              {service.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a href="#pricing">
                <RNButton variant="emerald" className="w-full sm:w-auto font-bold uppercase tracking-wider text-xs">
                  Apply Now
                </RNButton>
              </a>
              <a href="#lead-gen">
                <RNButton variant="outline" className="w-full sm:w-auto font-bold uppercase tracking-wider text-xs">
                  Talk to an Expert
                </RNButton>
              </a>
            </div>
          </div>

          {/* Sizing & pricing preview */}
          <div className="lg:col-span-5">
            <RNCard hoverEffect={false} className="p-6 border border-navy-100 dark:border-navy-900 bg-white/70 dark:bg-navy-950/40 glass-effect">
              <div className="flex justify-between items-center border-b border-navy-50 dark:border-navy-900 pb-3 mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Starting Price</span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </div>
              
              <div className="space-y-4">
                <div>
                  <span className="text-3xl font-black text-navy-950 dark:text-white font-heading">
                    ₹{activePlan.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-slate-400"> / one-time</span>
                </div>

                <div className="flex gap-2">
                  {service.pricingPlans.map((plan, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePlanIdx(idx)}
                      className={`flex-grow rounded-lg py-1.5 text-[10px] font-bold uppercase tracking-wider border transition-premium cursor-pointer ${
                        activePlanIdx === idx 
                          ? "bg-emerald-500 border-emerald-500 text-navy-950"
                          : "bg-white border-navy-100 text-slate-400 hover:border-emerald-500/20"
                      }`}
                    >
                      {plan.name.split(" ")[0]}
                    </button>
                  ))}
                </div>

                <ul className="space-y-2 pt-2 text-[11px] text-slate-400">
                  {activePlan.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RNCard>
          </div>
        </RNContainer>
      </section>

      {/* Benefits section */}
      <section className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
        <RNContainer>
          <RNSectionTitle
            subtitle="Core Advantages"
            title="Benefits of filing"
            description="Protect liabilities and build company credentials smoothly."
            className="mb-16 text-center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.benefits.map((benefit, idx) => (
              <RNCard key={idx} className="p-5 flex gap-4 items-start">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                  <CheckCircle2 className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">Advantage {idx + 1}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed font-sans">{benefit}</p>
                </div>
              </RNCard>
            ))}
          </div>
        </RNContainer>
      </section>

      {/* Eligibility and Required Documents Checklist */}
      <section className="py-24 px-4 bg-white dark:bg-navy-950/20 border-y border-navy-100/50 dark:border-navy-900/30">
        <RNContainer className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Eligibility Checklist */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-lg font-bold text-navy-950 dark:text-white font-heading uppercase tracking-widest">Eligibility Rules</h3>
            <ul className="space-y-4">
              {meta.eligibility.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs text-slate-400 leading-relaxed font-sans">
                  <Info className="h-4.5 w-4.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Required Documents Checklist */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-lg font-bold text-navy-950 dark:text-white font-heading uppercase tracking-widest">Required Documents</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.documentsRequired.map((doc, idx) => (
                <RNCard key={idx} hoverEffect={false} className="p-4 flex items-center gap-3">
                  <FileText className="h-5 w-5 text-slate-300 flex-shrink-0" />
                  <span className="text-[11px] text-slate-400 font-medium leading-tight">{doc}</span>
                </RNCard>
              ))}
            </div>
          </div>
        </RNContainer>
      </section>

      {/* Process Timeline flowchart */}
      <section className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
        <RNContainer>
          <RNSectionTitle
            subtitle="Processing Pipeline"
            title="Interactive Process Flow"
            description="Our structured dynamic process mapping from document compilation to approval certificate."
            className="mb-16 text-center"
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {meta.processSteps.map((step, idx) => (
              <div key={idx} className="relative space-y-3 text-center md:text-left">
                <span className="mx-auto md:mx-0 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-navy-950 font-black text-xs font-heading">
                  0{idx + 1}
                </span>
                <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{step.title}</h4>
                <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{step.desc}</p>
              </div>
            ))}
          </div>
        </RNContainer>
      </section>

      {/* Pricing comparison details */}
      <section id="pricing" className="py-24 px-4 bg-white dark:bg-navy-950/20 border-b border-navy-100/50 dark:border-navy-900/30">
        <RNContainer className="max-w-4xl">
          <RNSectionTitle
            subtitle="Transparent Fees"
            title="Government vs Professional Fee Structure"
            description="A side-by-side break of the specific package details. Zero hidden costs."
            className="mb-16 text-center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* What's included */}
            <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-500">What is Included</h3>
              <ul className="space-y-3 text-xs text-slate-400">
                {meta.whatsIncluded.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-emerald-500 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </RNCard>

            {/* What's NOT included */}
            <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-red-500">What is NOT Included</h3>
              <ul className="space-y-3 text-xs text-slate-400">
                {meta.whatsNotIncluded.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <X className="h-4 w-4 text-red-500 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </RNCard>
          </div>
        </RNContainer>
      </section>

      {/* Related services suggestion */}
      {relatedServices.length > 0 && (
        <section className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
          <RNContainer>
            <div className="mb-12">
              <h2 className="text-lg font-bold text-navy-950 dark:text-white font-heading uppercase tracking-widest">Related Filing Services</h2>
              <p className="text-xs text-slate-400 mt-1">Founders filing for {service.title} also require these setup stages.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <RNCard key={rel.id} className="p-5 flex flex-col justify-between min-h-[160px]">
                  <div className="space-y-2">
                    <span className="block text-[8px] text-slate-400 font-bold uppercase">timeline: {rel.processingTime}</span>
                    <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading hover:text-emerald-500 transition-premium">
                      <Link href={`/services/${rel.slug}`}>{rel.title}</Link>
                    </h4>
                  </div>
                  <div className="border-t border-slate-50 dark:border-navy-900/50 pt-3 mt-4 flex justify-end">
                    <Link href={`/services/${rel.slug}`} className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                      View Service <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </RNCard>
              ))}
            </div>
          </RNContainer>
        </section>
      )}

      {/* Dynamic FAQs Accordion */}
      <section className="py-24 px-4 bg-white dark:bg-navy-950/20 border-t border-navy-100/50 dark:border-navy-900/30">
        <RNContainer className="max-w-2xl space-y-8">
          <RNSectionTitle
            subtitle="FAQ"
            title="Service FAQs"
            description="Answers to common queries about this registration process."
          />

          <RNAccordion items={meta.faqs.map(f => ({ title: f.question, content: f.answer }))} />
        </RNContainer>
      </section>

      {/* Lead Generation Form */}
      <section id="lead-gen" className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
        <RNContainer className="max-w-md">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Instant Callback</span>
            <h2 className="text-2xl font-extrabold tracking-tight mt-1 text-navy-950 dark:text-white font-heading">
              Configure your setup
            </h2>
            <p className="text-xs text-slate-400 mt-2">
              Submit details below to schedule onboarding calls for <strong>{service.title}</strong>.
            </p>
          </div>

          <RNCard hoverEffect={false} className="border border-navy-100 dark:border-navy-900 p-6 md:p-8">
            {leadSuccess ? (
              <div className="text-center py-8 space-y-4">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold text-navy-950 dark:text-white font-heading">Enquiry Registered</h3>
                  <p className="text-xs text-slate-400 mt-1">An executive will call you at {leadForm.phone} shortly.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <RNInput
                  label="Full Name"
                  required
                  placeholder="e.g. Merajuddin"
                  value={leadForm.name}
                  onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                />
                <RNInput
                  label="Phone Number"
                  required
                  type="tel"
                  placeholder="e.g. 9876501234"
                  value={leadForm.phone}
                  onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                />
                <RNInput
                  label="Email Address"
                  required
                  type="email"
                  placeholder="e.g. founder@spacex-india.co"
                  value={leadForm.email}
                  onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                />
                <div>
                  <label className="block text-xs font-semibold text-navy-800 dark:text-navy-200 mb-1.5">Your Message (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Specific questions about filing timeline or pricing..."
                    value={leadForm.msg}
                    onChange={(e) => setLeadForm({ ...leadForm, msg: e.target.value })}
                    className="w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-xs text-navy-950 focus:border-emerald-500 focus:outline-none dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                  />
                </div>
                <RNButton type="submit" variant="emerald" className="w-full font-bold uppercase tracking-wider text-xs md:text-sm">
                  Apply & Talk to Expert
                </RNButton>
              </form>
            )}
          </RNCard>
        </RNContainer>
      </section>

      {/* Mobile Sticky CTA Bar */}
      <AnimatePresence>
        {showStickyCta && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="fixed bottom-0 inset-x-0 z-40 bg-white dark:bg-navy-950 border-t border-navy-100 dark:border-navy-900 p-3 flex gap-3 lg:hidden shadow-lg shadow-navy-950/20"
          >
            <a href="#lead-gen" className="flex-grow">
              <RNButton variant="emerald" className="w-full font-bold uppercase tracking-wider text-xs py-3">
                Apply & Onboard
              </RNButton>
            </a>
            <a href="tel:+919876501234">
              <button className="rounded-xl border border-navy-200 p-3 text-slate-500 dark:border-navy-800 hover:bg-slate-50 cursor-pointer">
                <PhoneCall className="h-4.5 w-4.5" />
              </button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <RNFooter />
    </div>
  );
}
