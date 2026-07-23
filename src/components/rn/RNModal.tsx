"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/utils";

interface RNModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export default function RNModal({
  isOpen,
  onClose,
  title,
  description,
  children,
  className,
}: RNModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
          <Dialog.Portal forceMount>
            {/* Backdrop overlay */}
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-navy-950/40 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            {/* Modal Content */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <Dialog.Content asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className={cn(
                    "relative w-full max-w-lg rounded-2xl border border-navy-100 bg-white p-6 shadow-2xl dark:border-navy-800 dark:bg-navy-950/95 glass-effect text-navy-950 dark:text-white",
                    className
                  )}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      {title && (
                        <Dialog.Title className="text-lg font-bold font-heading">
                          {title}
                        </Dialog.Title>
                      )}
                      {description && (
                        <Dialog.Description className="mt-1 text-xs text-slate-400">
                          {description}
                        </Dialog.Description>
                      )}
                    </div>
                    <Dialog.Close asChild>
                      <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-slate-400 transition-premium hover:bg-slate-100 hover:text-navy-950 dark:hover:bg-navy-900 dark:hover:text-white cursor-pointer"
                        aria-label="Close dialog"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </Dialog.Close>
                  </div>

                  {children}
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </AnimatePresence>
  );
}
