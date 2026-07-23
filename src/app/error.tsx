"use client";

import React, { useEffect } from "react";
import { AlertCircle, RefreshCw, Home } from "lucide-react";
import RNButton from "@/components/rn/RNButton";
import RNContainer from "@/components/rn/RNContainer";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundaryPage({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error to console or telemetry services
    console.error("Global Error Boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col justify-center items-center px-4 py-12">
      <RNContainer className="max-w-md text-center space-y-6">
        
        {/* Animated Error Shield Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-950/20">
          <AlertCircle className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest">Error 500</span>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading">
            Something Went Wrong
          </h1>
          <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm mx-auto">
            An unexpected error occurred while processing server-rendered modules. Try refreshing the workspace.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <RNButton onClick={() => reset()} variant="emerald" className="flex-grow gap-2 text-xs font-bold uppercase py-3">
            <RefreshCw className="h-4 w-4" /> Retry Workspace
          </RNButton>
          <a href="/" className="flex-grow">
            <RNButton variant="outline" className="w-full gap-2 text-xs font-bold uppercase py-3">
              Go Home
            </RNButton>
          </a>
        </div>

      </RNContainer>
    </div>
  );
}
