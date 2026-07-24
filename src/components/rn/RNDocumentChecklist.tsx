"use client";

import React from "react";
import { CheckCircle, FileText, ShieldCheck } from "lucide-react";

interface RNDocumentChecklistProps {
  documents: string[];
  title?: string;
  subtitle?: string;
}

export default function RNDocumentChecklist({
  documents,
  title = "Required Documents Checklist",
  subtitle = "Ensure you have soft copies ready (PDF/JPG) before initiating government filing.",
}: RNDocumentChecklistProps) {
  if (!documents || documents.length === 0) return null;

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 space-y-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900 font-heading flex items-center gap-2">
            <FileText className="h-5 w-5 text-emerald-600" />
            {title}
          </h3>
          <p className="text-xs text-slate-600 mt-1 font-sans">
            {subtitle}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700 w-fit">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> 100% Data Encryption
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {documents.map((doc, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-300 hover:bg-white transition-all group shadow-2xs"
          >
            <div className="flex-shrink-0 mt-0.5">
              <CheckCircle className="h-5 w-5 text-emerald-600 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {doc}
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5">
                Clear scanned copy (Self-attested)
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
