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
    <div className={cn("inline-flex items-center justify-start", className)}>
      <img
        src="/logo.png"
        alt="RegistrationNetwork.com"
        className={cn(
          "object-contain w-auto",
          size === "sm" ? "h-6" : size === "md" ? "h-8" : "h-12"
        )}
      />
    </div>
  );

  if (link) {
    return (
      <Link href="/" className="hover:opacity-90 transition-opacity">
        {logoMarkup}
      </Link>
    );
  }

  return logoMarkup;
}
