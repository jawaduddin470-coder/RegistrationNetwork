"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  business: string;
  city: string;
  initials: string;
  color: string;
  rating: number;
  review: string;
}

export default function RNTestimonialCarousel() {
  const testimonials: Testimonial[] = [
    {
      id: "1",
      name: "Rajesh Sharma",
      business: "FinTech Solutions Pvt Ltd",
      city: "Bengaluru",
      initials: "RS",
      color: "from-emerald-500 to-teal-600",
      rating: 5,
      review: "RegistrationNetwork incorporated our Private Limited company in just 6 days. The digital document vault and real-time WhatsApp updates made the MCA process completely stress-free!",
    },
    {
      id: "2",
      name: "Priya Varma",
      business: "Organic Eats Cafe",
      city: "Mumbai",
      initials: "PV",
      color: "from-blue-500 to-indigo-600",
      rating: 5,
      review: "Got both FSSAI state food license and GST registration done within 48 hours for our cloud kitchen chain. The dedicated account manager was super responsive.",
    },
    {
      id: "3",
      name: "Amitabh Sen",
      business: "Aura Brand & Design LLP",
      city: "Delhi NCR",
      initials: "AS",
      color: "from-purple-500 to-pink-600",
      rating: 5,
      review: "We registered our brand trademark (™) and drafted custom co-founder agreements. Highly transparent pricing and 100% professional CA guidance throughout.",
    },
    {
      id: "4",
      name: "Vikram Malhotra",
      business: "NexGen Logistics",
      city: "Hyderabad",
      initials: "VM",
      color: "from-amber-500 to-orange-600",
      rating: 5,
      review: "Obtained our Import Export Code (IEC) and Udyam MSME certificate effortlessly. Their AI service finder matched exactly what our business needed.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-16 md:py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> Founder Reviews
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-heading tracking-tight">
            Trusted by 5,000+ Indian Businesses
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative rounded-3xl bg-white border border-slate-200 p-8 md:p-12 shadow-lg overflow-hidden">
          <Quote className="absolute top-6 right-8 h-20 w-20 text-slate-100 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 relative z-10"
            >
              {/* Stars */}
              <div className="flex items-center gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base md:text-xl text-slate-700 leading-relaxed font-sans font-medium">
                &ldquo;{current.review}&rdquo;
              </p>

              {/* Reviewer Profile */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center font-black text-white text-base shadow-lg`}>
                    {current.initials}
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900 font-heading">
                      {current.name}
                    </h4>
                    <p className="text-xs text-slate-600 font-sans">
                      {current.business} • <span className="text-emerald-600">{current.city}</span>
                    </p>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-all cursor-pointer border border-slate-200"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-all cursor-pointer border border-slate-200"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 pt-6">
            {testimonials.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex ? "w-8 bg-emerald-500" : "w-2 bg-slate-200"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
