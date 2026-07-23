"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ShieldAlert, Smartphone, RotateCw, WifiOff, Wifi } from "lucide-react";
import RNButton from "@/components/rn/RNButton";

export default function RNPWARegister() {
  // Service Worker states
  const [swRegistration, setSwRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const [updateAvailable, setUpdateAvailable] = useState(false);

  // Install Prompt states
  const [installPromptEvent, setInstallPromptEvent] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  // Online/Offline states
  const [isOnline, setIsOnline] = useState(true);
  const [showConnectionToast, setShowConnectionToast] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Monitor network state transitions
    setIsOnline(navigator.onLine);
    const handleOnline = () => {
      setIsOnline(true);
      setShowConnectionToast(true);
      setTimeout(() => setShowConnectionToast(false), 3000);
    };
    const handleOffline = () => {
      setIsOnline(false);
      setShowConnectionToast(true);
    };
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // 2. Register Service Worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          setSwRegistration(reg);
          
          // Monitor updates
          reg.addEventListener("updatefound", () => {
            const newWorker = reg.installing;
            if (newWorker) {
              newWorker.addEventListener("statechange", () => {
                if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                  setUpdateAvailable(true);
                }
              });
            }
          });
        })
        .catch((err) => console.warn("PWA SW registration failed:", err));
    }

    // 3. Monitor PWA Install Prompt triggers
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      // Store event
      setInstallPromptEvent(e);
      
      // Show custom prompt if not dismissed previously
      const isDismissed = localStorage.getItem("regnet_install_prompt_dismissed");
      if (!isDismissed) {
        setShowInstallPrompt(true);
      }
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  // Handle Install Action
  const handleInstallApp = async () => {
    if (!installPromptEvent) return;
    
    installPromptEvent.prompt();
    const { outcome } = await installPromptEvent.userChoice;
    
    if (outcome === "accepted") {
      setShowInstallPrompt(false);
    }
  };

  // Dismiss Install Prompt
  const handleDismissPrompt = () => {
    setShowInstallPrompt(false);
    localStorage.setItem("regnet_install_prompt_dismissed", "true");
  };

  // Reload to update application version
  const handleAppUpdate = () => {
    if (swRegistration && swRegistration.waiting) {
      swRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
    }
    window.location.reload();
  };

  return (
    <>
      {/* 1. Custom Install Banner Toast */}
      <AnimatePresence>
        {showInstallPrompt && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-24 left-6 right-6 md:left-auto md:w-80 z-50 bg-navy-950 text-white border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4"
          >
            <div className="flex justify-between items-start">
              <div className="flex gap-2.5 items-center">
                <Smartphone className="h-4.5 w-4.5 text-emerald-500" />
                <h4 className="font-bold text-xs font-heading">Install RegistrationNetwork</h4>
              </div>
              <button 
                onClick={handleDismissPrompt} 
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
              Add RegNet to your home screen for quick offline access and direct compliance alert triggers.
            </p>

            <div className="flex gap-2">
              <RNButton onClick={handleInstallApp} variant="emerald" className="flex-grow text-[10px] font-bold uppercase py-2">
                Install App
              </RNButton>
              <button 
                onClick={handleDismissPrompt}
                className="rounded-lg border border-slate-800 px-3 text-[10px] font-bold text-slate-400 hover:bg-slate-900 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Version Updates Banner */}
      <AnimatePresence>
        {updateAvailable && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-20 inset-x-6 md:left-auto md:right-6 md:w-80 z-50 bg-emerald-500 text-navy-950 rounded-2xl p-4 shadow-xl flex items-center justify-between gap-4 border border-emerald-400"
          >
            <div className="space-y-1">
              <h4 className="font-bold text-xs font-heading flex items-center gap-1.5"><RotateCw className="h-4 w-4" /> Update Available</h4>
              <p className="text-[10px] text-navy-950/85">A new statutory config has been downloaded.</p>
            </div>
            <button
              onClick={handleAppUpdate}
              className="rounded-lg bg-navy-950 text-emerald-500 px-3 py-1.5 text-[10px] font-bold uppercase hover:bg-slate-900 cursor-pointer"
            >
              Update
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Online/Offline Connection Status Toast */}
      <AnimatePresence>
        {showConnectionToast && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className={`fixed bottom-6 left-6 z-50 flex items-center gap-2.5 rounded-xl px-4 py-2 text-[10px] font-bold uppercase tracking-wider shadow-lg border ${
              isOnline
                ? "bg-emerald-50 border-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:border-emerald-900/30 dark:text-emerald-400"
                : "bg-amber-50 border-amber-100 text-amber-600 dark:bg-amber-950/40 dark:border-amber-900/30 dark:text-amber-400"
            }`}
          >
            {isOnline ? (
              <>
                <Wifi className="h-4 w-4 animate-pulse" />
                <span>Internet Sync Reconnected</span>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4" />
                <span>Offline - Cache files loaded</span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
