"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2 } from "lucide-react";

export default function RNPWASplash() {
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    // Check if user has visited in this session to prevent annoying loops
    const hasVisited = sessionStorage.getItem("regnet_splash_shown");
    if (!hasVisited) {
      setShowSplash(true);
      sessionStorage.setItem("regnet_splash_shown", "true");
      
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 2200); // 2 seconds + animation buffer
      
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {showSplash && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center text-navy-950 font-sans"
        >
          <div className="text-center space-y-6 max-w-sm px-6">
            
            {/* Logo Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
              className="flex justify-center"
            >
              <img 
                src="/logo.png" 
                alt="RegistrationNetwork.com" 
                className="h-20 w-auto object-contain"
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.5 } }}
              className="text-xs text-slate-400 font-medium font-sans tracking-wide"
            >
              The Digital Operating System for Indian Startups
            </motion.p>

            {/* Green Underline Animation Bar */}
            <div className="relative w-48 h-1 bg-slate-100 mx-auto rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%", transition: { duration: 1.6, ease: "easeInOut" } }}
                className="absolute top-0 bottom-0 left-0 bg-emerald-500 rounded-full"
              />
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
