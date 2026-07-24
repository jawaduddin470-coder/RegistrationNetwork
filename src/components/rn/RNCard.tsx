"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils";

interface RNCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
}

export default function RNCard({
  children,
  hoverEffect = true,
  className,
  ...props
}: RNCardProps) {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -2, boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.08)" } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn("rounded-2xl p-6 transition-all duration-300 bg-white border border-slate-200 shadow-sm shadow-slate-100", className)}
      style={{
        ...(props.style || {}),
      }}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
}
