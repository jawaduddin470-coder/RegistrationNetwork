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
      whileHover={hoverEffect ? { y: -2, scale: 1.005 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn("rounded-2xl p-6 transition-all duration-300", className)}
      style={{
        background: "rgba(15, 23, 42, 0.85)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
        ...(props.style || {}),
      }}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
}
