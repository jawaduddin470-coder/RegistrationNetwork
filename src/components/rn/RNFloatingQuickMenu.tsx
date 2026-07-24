"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Phone,
  Mail,
  Calendar,
  Search,
  X,
  Sparkles,
  HelpCircle,
  Plus,
} from "lucide-react";

interface RNFloatingQuickMenuProps {
  onOpenSearch: () => void;
  onOpenConsultation: () => void;
}

export default function RNFloatingQuickMenu({
  onOpenSearch,
  onOpenConsultation,
}: RNFloatingQuickMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      id: "whatsapp",
      label: "WhatsApp Chat",
      icon: MessageSquare,
      color: "bg-emerald-500 hover:bg-emerald-400 text-navy-950",
      onClick: () => {
        setIsOpen(false);
        const text = encodeURIComponent(
          "Hello RegistrationNetwork! I need legal & business registration guidance."
        );
        window.open(`https://wa.me/919876501234?text=${text}`, "_blank");
      },
    },
    {
      id: "consultation",
      label: "Book Consultation",
      icon: Calendar,
      color: "bg-blue-600 hover:bg-blue-500 text-white",
      onClick: () => {
        setIsOpen(false);
        onOpenConsultation();
      },
    },
    {
      id: "call",
      label: "Call Now",
      icon: Phone,
      color: "bg-teal-600 hover:bg-teal-500 text-white",
      onClick: () => {
        setIsOpen(false);
        window.location.href = "tel:+919876501234";
      },
    },
    {
      id: "email",
      label: "Email Support",
      icon: Mail,
      color: "bg-indigo-600 hover:bg-indigo-500 text-white",
      onClick: () => {
        setIsOpen(false);
        window.location.href = "mailto:support@registrationnetwork.in";
      },
    },
    {
      id: "ai-search",
      label: "AI Search",
      icon: Search,
      color: "bg-purple-600 hover:bg-purple-500 text-white",
      onClick: () => {
        setIsOpen(false);
        onOpenSearch();
      },
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Expanded Quick Action Items */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="flex flex-col items-end gap-3 mb-3"
          >
            {actions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-2.5"
                >
                  <span className="rounded-xl bg-navy-950/90 border border-slate-800 px-3 py-1.5 text-xs font-bold text-white shadow-xl backdrop-blur-md">
                    {action.label}
                  </span>
                  <button
                    onClick={action.onClick}
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${action.color} shadow-xl transition-all hover:scale-110 cursor-pointer`}
                    aria-label={action.label}
                  >
                    <Icon className="h-5 w-5" />
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-navy-950 font-black shadow-2xl shadow-emerald-500/30 border border-emerald-400/40 cursor-pointer z-50"
        aria-label="Quick Actions"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-center justify-center"
            >
              <Sparkles className="h-6 w-6 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
