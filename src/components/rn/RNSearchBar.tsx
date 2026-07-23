"use client";

import React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/utils";

interface RNSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function RNSearchBar({
  value,
  onChange,
  placeholder = "Search directory...",
  className,
}: RNSearchBarProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <span className="absolute left-4 top-3.5 text-slate-400">
        <Search className="h-4 w-4" />
      </span>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-navy-200 bg-white pl-11 pr-10 py-3 text-xs md:text-sm text-navy-950 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-navy-800 dark:bg-navy-950 dark:text-white"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
