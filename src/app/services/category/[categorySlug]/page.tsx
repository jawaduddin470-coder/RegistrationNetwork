"use client";

import React, { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, ArrowRight, ShieldCheck, Check, Sparkles, AlertCircle } from "lucide-react";
import { STATIC_SERVICES, STATIC_CATEGORIES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";
import RNSectionTitle from "@/components/rn/RNSectionTitle";
import RNAccordion from "@/components/rn/RNAccordion";

interface CategoryPageProps {
  params: Promise<{ categorySlug: string }>;
}

export default function CategoryPage({ params }: CategoryPageProps) {
  // Unwrap parameters asynchronously (Next.js 16 standards)
  const resolvedParams = use(params);
  const categorySlug = resolvedParams.categorySlug;

  const category = STATIC_CATEGORIES.find((cat) => cat.slug === categorySlug);
  if (!category) {
    notFound();
  }

  // Filter services in this category
  const services = STATIC_SERVICES.filter((srv) => srv.categoryId === category.id);

  // Category specific mock FAQs
  const faqItems = [
    {
      title: `What is the standard processing time for ${category.name}?`,
      content: `The timeline varies depending on the specific filing selected. Typically, basic registrations take 3-5 business days, while corporate incorporation processes range from 7-10 days. Exact timelines are displayed under each service card.`
    },
    {
      title: "What documents are required to initiate work?",
      content: "Generally, basic identity proof (PAN card and Aadhaar card) alongside proof of registered address (electricity bill or utility bill with property NOC) are sufficient to initiate filings."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <RNNavbar />

      {/* Category Hero */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50 dark:from-navy-950 dark:to-navy-950/60 px-4 border-b border-navy-100/50 dark:border-navy-900/30">
        <RNContainer className="text-center space-y-6 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/30 px-4 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Category Hub
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-navy-950 dark:text-white font-heading">
            {category.name}
          </h1>
          <p className="text-xs md:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
            {category.description} Explore our dedicated business setups below.
          </p>
        </RNContainer>
      </section>

      {/* Available Services in Category */}
      <section className="py-16 px-4">
        <RNContainer>
          <div className="mb-12">
            <h2 className="text-lg font-bold text-navy-950 dark:text-white font-heading uppercase tracking-widest">Available Services</h2>
            <p className="text-xs text-slate-400 mt-1">Select a specific module to review eligibility, timelines, and fees.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <RNCard key={service.id} className="p-6 flex flex-col justify-between min-h-[220px]">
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
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-3">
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
        </RNContainer>
      </section>

      {/* Category FAQs Accordion */}
      <section className="py-20 bg-white dark:bg-navy-950/20 border-t border-navy-100/50 dark:border-navy-900/30 px-4">
        <RNContainer className="max-w-2xl space-y-8">
          <RNSectionTitle
            subtitle="Support Queries"
            title="Category Help & FAQ"
            description="Answers to common questions about filings under this category."
          />

          <RNAccordion items={faqItems} />
        </RNContainer>
      </section>

      {/* Book Call CTA */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-navy-950">
        <RNContainer>
          <RNCard hoverEffect={false} className="p-8 bg-navy-950 text-white border border-slate-800 text-center space-y-6">
            <h3 className="text-xl font-bold font-heading">Ready to initiate filing?</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
              Connect with an assigned case officer. Review name options and document files prior to MCA submissions.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/auth/login">
                <RNButton variant="emerald" className="text-xs font-bold uppercase tracking-wider">
                  Book Call Consultation
                </RNButton>
              </Link>
            </div>
          </RNCard>
        </RNContainer>
      </section>

      <RNFooter />
    </div>
  );
}
