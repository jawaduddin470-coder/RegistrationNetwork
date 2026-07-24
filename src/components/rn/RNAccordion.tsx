"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/utils";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

export function AccordionItem({ title, children, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all">
      <button
        onClick={onToggle}
        type="button"
        className="flex w-full items-center justify-between px-5 py-4 text-left font-bold text-slate-900 hover:text-emerald-600 cursor-pointer transition-colors"
      >
        <span className="text-xs md:text-sm font-heading">{title}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="text-slate-400"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-xs md:text-sm text-slate-600 leading-relaxed font-sans">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface RNAccordionProps {
  items?: {
    title: string;
    content: React.ReactNode;
  }[];
  title?: string;
  children?: React.ReactNode;
  defaultOpen?: boolean;
  allowMultiple?: boolean;
  className?: string;
}

export default function RNAccordion({
  items,
  title,
  children,
  defaultOpen = false,
  allowMultiple = false,
  className,
}: RNAccordionProps) {
  const [singleOpen, setSingleOpen] = useState(defaultOpen);
  const [openIndexes, setOpenIndexes] = useState<number[]>(defaultOpen ? [0] : []);

  // Single accordion usage mode
  if (title && children) {
    return (
      <div className={className}>
        <AccordionItem
          title={title}
          isOpen={singleOpen}
          onToggle={() => setSingleOpen(!singleOpen)}
        >
          {children}
        </AccordionItem>
      </div>
    );
  }

  // List accordion usage mode
  const handleToggle = (index: number) => {
    if (allowMultiple) {
      if (openIndexes.includes(index)) {
        setOpenIndexes(openIndexes.filter((i) => i !== index));
      } else {
        setOpenIndexes([...openIndexes, index]);
      }
    } else {
      setOpenIndexes(openIndexes.includes(index) ? [] : [index]);
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      {items?.map((item, idx) => (
        <AccordionItem
          key={idx}
          title={item.title}
          isOpen={openIndexes.includes(idx)}
          onToggle={() => handleToggle(idx)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
}
