"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  Zap,
  Award,
  Users,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Clock,
  Mail,
  Phone,
  Briefcase,
} from "lucide-react";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <RNNavbar />

      <main className="flex-grow pt-24 pb-16">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 md:py-16 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> About RegistrationNetwork
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight leading-tight">
              Simplifying Corporate Legalities,<br />
              <span className="text-emerald-600">Empowering Indian Entrepreneurs</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans max-w-2xl mx-auto">
              RegistrationNetwork is India&apos;s premier LegalTech platform, designed to simplify company incorporation, statutory licensing, trademark protection, and ROC filings for startups and growing enterprises.
            </p>
          </motion.div>
        </section>

        {/* Founder Introduction Section */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Founder Avatar / Card Badge */}
              <div className="lg:col-span-4 flex flex-col items-center text-center p-6 bg-slate-50 border border-slate-200 rounded-2xl">
                <div className="relative h-28 w-28 rounded-2xl overflow-hidden shadow-md mb-4 border-2 border-emerald-500 bg-slate-100 flex items-center justify-center">
                  <img
                    src="/founder.png"
                    alt="Mohammed Bilal Ahmed - Founder & CEO"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <h3 className="text-xl font-black text-slate-900 font-heading">
                  Mohammed Bilal Ahmed
                </h3>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider mt-1">
                  Founder & CEO
                </p>
                <div className="mt-4 pt-4 border-t border-slate-200 w-full flex justify-center">
                  <a
                    href="https://www.linkedin.com/in/mohammed-bilal-ahmed-057bab37a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 border border-blue-200 px-4 py-2 rounded-xl transition-all"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.8v8.37h2.8v-4.67c0-.25.02-.5.1-.68a1.14 1.14 0 0 1 1-.77c.76 0 1 .52 1 1.29v4.83h2.8M6.5 8.37a1.37 1.37 0 1 0 0-2.75 1.37 1.37 0 0 0 0 2.75M8 18.5V10.13H5V18.5h3z" />
                    </svg>
                    Connect on LinkedIn
                  </a>
                </div>
              </div>

              {/* Founder Statement */}
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Meet Our Leadership
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                  Driven by Innovation & Founder First Values
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  <strong>Mohammed Bilal Ahmed</strong> is the Founder of <strong>RegistrationNetwork</strong>, committed to simplifying legal, compliance, and business registration services for startups, entrepreneurs, and growing businesses through technology-driven solutions.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Under his leadership, RegistrationNetwork has developed a streamlined legal platform that replaces legacy bureaucracy with digital speed, transparency, and expert guidance.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>Technology-Driven Filings</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>Zero Hidden Fees Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>Certified Professionals Network</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>PAN India MCA & State Coverage</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Our Mission */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-4 shadow-sm">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900 font-heading">
                Our Mission
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To democratize business creation across India by providing instant, affordable, and expert-verified registration and compliance services through intuitive software.
              </p>
            </div>

            {/* Our Vision */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-4 shadow-sm">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900 font-heading">
                Our Vision
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To become India&apos;s most trusted legal technology ecosystem, powering 100,000+ startups from incorporation to IPO readiness.
              </p>
            </div>

          </div>
        </section>

        {/* What We Offer Section */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              What RegistrationNetwork Offers
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              End-to-end corporate services for every stage of your business journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-xs">
              <Building2 className="h-6 w-6 text-emerald-600" />
              <h4 className="text-base font-black text-slate-900 font-heading">Business Registration</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Private Limited, LLP, One Person Company, Partnership, and Sole Proprietorship incorporations with MCA & ROC clearance.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-xs">
              <ShieldCheck className="h-6 w-6 text-emerald-600" />
              <h4 className="text-base font-black text-slate-900 font-heading">Licenses & Tax Registrations</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                GST Setup & Monthly Returns, FSSAI Food Licenses, Udyam MSME Certificates, and Import Export Codes (IEC).
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-xs">
              <Briefcase className="h-6 w-6 text-emerald-600" />
              <h4 className="text-base font-black text-slate-900 font-heading">Legal & IP Protection</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trademark Registration (™), Founders&apos; Agreements, Shareholder Agreements, and Annual ROC Compliance.
              </p>
            </div>
          </div>
        </section>

        {/* Official Office Details Card */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 font-heading">
              Official Headquarters & Contact
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <MapPin className="h-4 w-4 text-emerald-600" /> Headquarters Address
                </div>
                <p className="leading-relaxed">
                  <strong>RegistrationNetwork</strong><br />
                  Beside NMDC – Vijaya Nagar Colony Road<br />
                  NMDC Colony, Venkatadri Colony, Masab Tank<br />
                  Hyderabad, Telangana – 500006
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Clock className="h-4 w-4 text-emerald-600" /> Office Timings
                </div>
                <p className="leading-relaxed">
                  Monday – Sunday<br />
                  10:00 AM – 9:00 PM (IST)
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Phone className="h-4 w-4 text-emerald-600" /> Direct Channels
                </div>
                <p className="leading-relaxed">
                  Phone / WhatsApp: <strong className="text-slate-900">+91 9010588450</strong><br />
                  Email: <strong className="text-slate-900">registrationnetwork@gmail.com</strong>
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4">
              <Link href="/book-consultation">
                <RNButton variant="emerald" size="sm" className="font-bold uppercase tracking-wider text-xs">
                  Book Free Consultation
                </RNButton>
              </Link>
              <Link href="/contact">
                <button className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                  Contact Support Desk
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <RNFooter />
    </div>
  );
}
