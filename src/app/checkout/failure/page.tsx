"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, RefreshCw, PhoneCall } from "lucide-react";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";

function FailureContent() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") || "pvt-ltd";
  const reason = searchParams.get("reason") || "Razorpay API payment verification timeout";

  return (
    <RNContainer className="max-w-md py-16 px-4">
      <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-6 text-center border-red-500/20">
        
        {/* Error icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500 dark:bg-red-950/20">
          <AlertTriangle className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest block">Payment Rejected</span>
          <h1 className="text-xl font-black text-navy-950 dark:text-white font-heading">
            Transaction Failed
          </h1>
          <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm mx-auto">
            Gateway verification reported: <strong>{reason}</strong>. No money was deducted from your account.
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <Link href={`/checkout/${service}`}>
            <RNButton variant="emerald" className="w-full gap-2 text-xs font-bold uppercase py-3">
              <RefreshCw className="h-4 w-4" /> Retry Payment
            </RNButton>
          </Link>
          <a href="tel:+919010588450">
            <RNButton variant="outline" className="w-full gap-2 text-xs font-bold uppercase py-3">
              <PhoneCall className="h-4 w-4" /> Contact Support Desk
            </RNButton>
          </a>
        </div>

      </RNCard>
    </RNContainer>
  );
}

export default function FailurePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <RNNavbar />
      <div className="flex-grow flex items-center justify-center">
        <Suspense fallback={<div className="animate-spin rounded-full h-8 w-8 border-t-2 border-emerald-500" />}>
          <FailureContent />
        </Suspense>
      </div>
      <RNFooter />
    </div>
  );
}
