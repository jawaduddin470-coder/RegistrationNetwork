"use client";

import React, { use, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Check, ShieldCheck, Download, Home, ArrowRight, Printer } from "lucide-react";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const service = searchParams.get("service") || "pvt-ltd";
  const txId = searchParams.get("tx") || "pay_MOCK123456";
  const amount = Number(searchParams.get("amount")) || 9999;
  
  const invoiceNum = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const dateString = "July 23, 2026";

  const handlePrintMockInvoice = () => {
    alert("Compiling PDF GST Invoice... File download started.");
  };

  return (
    <RNContainer className="max-w-2xl py-16 px-4">
      <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-8 bg-white border border-navy-100 dark:bg-navy-950/40 dark:border-navy-900 glass-effect">
        
        {/* Animated Success Badge */}
        <div className="text-center space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950/20">
            <Check className="h-8 w-8" />
          </div>
          <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest block">Transaction Cleared</span>
          <h1 className="text-2xl font-black text-navy-950 dark:text-white font-heading">
            Payment Successful
          </h1>
          <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
            Your payment signature has been verified. Check the statutory receipt details below.
          </p>
        </div>

        {/* Invoice breakdown details */}
        <div className="border-t border-b border-slate-100 dark:border-navy-900 py-6 grid grid-cols-2 gap-6 text-xs">
          <div>
            <span className="block text-[8px] text-slate-400 font-bold uppercase mb-0.5">Transaction ID</span>
            <strong className="text-navy-950 dark:text-white font-mono">{txId}</strong>
          </div>
          <div>
            <span className="block text-[8px] text-slate-400 font-bold uppercase mb-0.5">Invoice Number</span>
            <strong className="text-navy-950 dark:text-white font-mono">{invoiceNum}</strong>
          </div>
          <div>
            <span className="block text-[8px] text-slate-400 font-bold uppercase mb-0.5">Amount Verified</span>
            <strong className="text-navy-950 dark:text-white">₹{amount.toLocaleString("en-IN")}</strong>
          </div>
          <div>
            <span className="block text-[8px] text-slate-400 font-bold uppercase mb-0.5">Transaction Date</span>
            <strong className="text-navy-950 dark:text-white">{dateString}</strong>
          </div>
        </div>

        {/* Next Steps guidelines */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Next Action Checklist</h3>
          <div className="space-y-3">
            {[
              { title: "Open Document Vault", desc: "Upload founder PAN and Aadhaar identity records inside your dashboard." },
              { title: "Approve Name Reservation", desc: "Our case officers will schedule a call to finalize proposed name listings." }
            ].map((step, idx) => (
              <div key={idx} className="flex gap-3 items-start text-xs text-slate-400 leading-normal">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-emerald-50 text-emerald-500 font-bold text-[10px]">
                  0{idx + 1}
                </span>
                <div>
                  <h4 className="font-bold text-navy-950 dark:text-white">{step.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons Action bar */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <RNButton onClick={handlePrintMockInvoice} variant="emerald" className="flex-grow gap-2 text-xs font-bold uppercase py-3">
            <Download className="h-4.5 w-4.5" /> Download GST Invoice
          </RNButton>
          <Link href="/dashboard" className="flex-grow">
            <RNButton variant="outline" className="w-full gap-2 text-xs font-bold uppercase py-3">
              Go to Dashboard <ArrowRight className="h-4 w-4" />
            </RNButton>
          </Link>
        </div>

      </RNCard>
    </RNContainer>
  );
}

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <RNNavbar />
      <div className="flex-grow flex items-center justify-center">
        <Suspense fallback={<div className="animate-spin rounded-full h-8 w-8 border-t-2 border-emerald-500" />}>
          <SuccessContent />
        </Suspense>
      </div>
      <RNFooter />
    </div>
  );
}
