import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface RNBreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function RNBreadcrumb({ items, className }: RNBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center text-[10px] md:text-xs text-slate-400 gap-1.5", className)}>
      <Link href="/" className="hover:text-emerald-500 transition-premium flex items-center gap-1">
        <Home className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Home</span>
      </Link>
      
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <ChevronRight className="h-3.5 w-3.5 text-slate-500 flex-shrink-0" />
            {isLast || !item.href ? (
              <span className="font-semibold text-navy-950 dark:text-slate-200 truncate max-w-[150px]">
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-emerald-500 transition-premium truncate max-w-[120px]">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
