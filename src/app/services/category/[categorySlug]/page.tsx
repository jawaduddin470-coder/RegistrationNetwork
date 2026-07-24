"use client";

import React, { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Building2, ArrowRight, Sparkles, MessageSquare } from "lucide-react";
import { STATIC_CATEGORIES, STATIC_SERVICES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNContainer from "@/components/rn/RNContainer";
import RNSectionTitle from "@/components/rn/RNSectionTitle";
import RNCard from "@/components/rn/RNCard";
import RNAccordion from "@/components/rn/RNAccordion";

interface CategoryPageProps {
  params: Promise<{ categorySlug: string }>;
}

export default function CategoryDetailPage({ params }: CategoryPageProps) {
  const resolvedParams = use(params);
  const categorySlug = resolvedParams.categorySlug;

  const category = STATIC_CATEGORIES.find((cat) => cat.slug === categorySlug);
  if (!category) {
    notFound();
  }

  const categoryServices = STATIC_SERVICES.filter((srv) => srv.categoryId === category.id);

  const handleWhatsApp = (serviceTitle: string) => {
    const text = encodeURIComponent(
      `Hello RegistrationNetwork! I need custom pricing and consultation for: ${serviceTitle}`
    );
    window.open(`https://wa.me/919876501234?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
      <RNNavbar />

      {/* Category Hero */}
      <section className="relative py-16 md:py-24 bg-white border-b border-slate-200 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[550px] rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
        
        <RNContainer className="text-center space-y-4 max-w-3xl relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> Category Overview
          </span>
          
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-slate-900 font-heading">
            {category.name}
          </h1>

          <p className="text-xs md:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            {category.description}
          </p>
        </RNContainer>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <RNContainer className="space-y-8">
          <div className="flex justify-between items-center border-b border-slate-200 pb-4">
            <h2 className="text-xl font-extrabold text-slate-900 font-heading">
              Available Services in {category.name} ({categoryServices.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryServices.map((service) => (
              <RNCard key={service.id} className="p-6 bg-white border border-slate-200 flex flex-col justify-between min-h-[220px]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                      <Building2 className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                      {service.processingTime}
                    </span>
                  </div>
                  
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 font-heading hover:text-emerald-600 transition-colors">
                      <Link href={`/services/${service.slug}`}>{service.title}</Link>
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3 font-sans">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 mt-6 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleWhatsApp(service.title)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[11px] font-bold text-emerald-800 transition-colors cursor-pointer"
                  >
                    <MessageSquare className="h-3 w-3 text-emerald-600" />
                    Request Pricing
                  </button>

                  <Link href={`/services/${service.slug}`} className="group text-xs font-bold text-slate-800 hover:text-emerald-600 flex items-center gap-1 transition-colors">
                    Explore <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </RNCard>
            ))}
          </div>
        </RNContainer>
      </section>

      <RNFooter />
    </div>
  );
}
