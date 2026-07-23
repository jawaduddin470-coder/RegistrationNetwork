"use client";

import React from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Home, PhoneCall } from "lucide-react";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col justify-center items-center px-4 py-12">
      <RNContainer className="max-w-md text-center space-y-6">
        
        {/* Animated Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 dark:bg-amber-950/20">
          <AlertCircle className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Error 404</span>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading">
            Page Not Found
          </h1>
          <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm mx-auto">
            The path you are trying to access does not exist or has been relocated under a different filing category.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link href="/" className="flex-grow">
            <RNButton variant="emerald" className="w-full gap-2 text-xs font-bold uppercase py-3">
              <Home className="h-4 w-4" /> Go Home
            </RNButton>
          </Link>
          <a href="tel:+919876501234" className="flex-grow">
            <RNButton variant="outline" className="w-full gap-2 text-xs font-bold uppercase py-3">
              <PhoneCall className="h-4 w-4" /> Support Desk
            </RNButton>
          </a>
        </div>

      </RNContainer>
    </div>
  );
}
