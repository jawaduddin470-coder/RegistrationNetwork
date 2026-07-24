"use client";

import React, { use, useState } from "react";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck, Check, ArrowRight, Lock, CreditCard, Sparkles, Building2, MessageSquare, Info
} from "lucide-react";
import { STATIC_SERVICES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";

interface CheckoutPageProps {
  params: Promise<{ serviceSlug: string }>;
}

export default function CheckoutPage({ params }: CheckoutPageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const serviceSlug = resolvedParams.serviceSlug;

  const service = STATIC_SERVICES.find((s) => s.slug === serviceSlug);
  if (!service) {
    notFound();
  }

  const handleWhatsAppQuote = () => {
    const text = encodeURIComponent(
      `Hello RegistrationNetwork! I want to confirm my application order & request official quote invoice for: ${service.title}`
    );
    window.open(`https://wa.me/919876501234?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
      <RNNavbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> Customized Application Desk
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 font-heading">
            Initiate {service.title} Application
          </h1>
          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            Our Chartered Accountant desk will review your business parameters and send your tailored quote statement directly on WhatsApp.
          </p>
        </div>

        <RNCard hoverEffect={false} className="p-8 bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 font-heading">{service.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">Est. Timeline: {service.processingTime}</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Custom Quote Desk
            </span>
          </div>

          <div className="space-y-3 text-xs text-slate-600">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Included Services & Features:</h4>
            <ul className="space-y-2">
              {service.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 space-y-3 text-center">
            <h4 className="text-sm font-extrabold text-slate-900 font-heading">
              Request Your Custom Quote Statement
            </h4>
            <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
              In accordance with our statutory policy, pricing is calculated transparently based on your entity type, state stamp duty, and DSC count.
            </p>
            <button
              onClick={handleWhatsAppQuote}
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-all"
            >
              <MessageSquare className="h-4 w-4" /> Request Quote Invoice on WhatsApp
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 pt-2 font-medium">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> 100% Confidential
            </span>
            <span className="flex items-center gap-1">
              <Lock className="h-4 w-4 text-emerald-600" /> Secure Legal Handling
            </span>
          </div>
        </RNCard>
      </main>

      <RNFooter />
    </div>
  );
}
