"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/utils";

interface RNLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  link?: boolean;
}

export default function RNLogo({
  size = "md",
  className,
  link = true,
}: RNLogoProps) {
  const logoMarkup = (
    <div className={cn("inline-flex items-center justify-start gap-2.5", className)}>
      <img
        src="/logo.png"
        alt="RegistrationNetwork Logo"
        className={cn(
          "object-contain w-auto transition-all",
          size === "sm" ? "h-8 sm:h-9" : size === "md" ? "h-10 sm:h-11" : "h-14 sm:h-16"
        )}
      />
    </div>
  );

  if (link) {
    return (
      <Link href="/" className="hover:opacity-95 transition-all flex items-center">
        {logoMarkup}
      </Link>
    );
  }

  return logoMarkup;
}
