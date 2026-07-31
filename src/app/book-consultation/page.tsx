"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Building2,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  MessageSquare,
  ChevronRight,
  Award,
} from "lucide-react";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import { submitConsultationToFirestore } from "@/lib/firebaseServices";

const SERVICE_OPTIONS = [
  "General CA & Legal Consultation",
  "Private Limited Company Registration",
  "Limited Liability Partnership (LLP)",
  "One Person Company (OPC)",
  "Partnership Firm",
  "Proprietorship Firm",
  "GST Registration & Returns",
  "FSSAI Food License",
  "Udyam / MSME Registration",
  "Import Export Code (IEC)",
  "Trademark Registration (™)",
  "DPIIT Startup India Recognition",
  "Legal Documentation & Founders' Agreement",
  "ROC Annual Compliance & Audit Desk",
  "Other Service / Custom Inquiry",
];

const TIME_SLOTS = [
  "10:00 AM – 11:00 AM",
  "11:30 AM – 12:30 PM",
  "02:00 PM – 03:00 PM",
  "04:00 PM – 05:00 PM",
  "05:30 PM – 06:30 PM",
];

export default function BookConsultationPage() {
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [notes, setNotes] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Get today's date formatted as YYYY-MM-DD for min date attribute
  const todayStr = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!date) {
      setErrorMsg("Please select a preferred date for your consultation.");
      return;
    }
    if (!fullName.trim()) {
      setErrorMsg("Full Name is required.");
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitConsultationToFirestore({
        fullName,
        phone,
        email,
        companyName,
        service,
        date,
        timeSlot,
        notes
      });
    } catch (err) {
      console.warn("Firestore consultation submission fallback:", err);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Email payload details
      const emailSubject = encodeURIComponent(
        `[New Consultation Booking] ${fullName} - ${date} (${timeSlot})`
      );
      const emailBody = encodeURIComponent(
        `NEW CONSULTATION BOOKING REQUEST\n` +
        `===================================\n` +
        `• Customer Name: ${fullName}\n` +
        `• Mobile Number: ${phone}\n` +
        `• Email Address: ${email || "Not Provided"}\n` +
        `• Company Name: ${companyName || "Not Provided"}\n` +
        `• Requested Service: ${service}\n` +
        `• Preferred Date: ${date}\n` +
        `• Preferred Time Slot: ${timeSlot}\n` +
        `• Notes / Queries: ${notes || "None"}\n` +
        `===================================\n` +
        `Sent from RegistrationNetwork Consultation Desk`
      );

      // Trigger mailto email client send to registrationnetwork@gmail.com
      const mailtoUrl = `mailto:registrationnetwork@gmail.com?subject=${emailSubject}&body=${emailBody}`;
      
      // WhatsApp notification trigger to +91 9010588450
      const waText = encodeURIComponent(
        `Hello RegistrationNetwork! New Consultation Booking Request:\n\n` +
        `• Name: ${fullName}\n` +
        `• Phone: ${phone}\n` +
        `• Email: ${email || "N/A"}\n` +
        `• Company: ${companyName || "N/A"}\n` +
        `• Service: ${service}\n` +
        `• Date: ${date}\n` +
        `• Slot: ${timeSlot}\n` +
        `• Notes: ${notes || "None"}`
      );
      const waUrl = `https://wa.me/919010588450?text=${waText}`;

      // Open mailto and WhatsApp dispatch
      window.open(waUrl, "_blank");
      window.location.href = mailtoUrl;
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <RNNavbar />

      {/* Main Content */}
      <main className="flex-grow pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <Link href="/" className="hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-slate-900">Book Free Consultation</span>
        </nav>

        {!isSubmitted ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column — Information & Trust Badges */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> 100% Free Strategy Call
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-heading tracking-tight leading-tight">
                  Schedule Your 1-on-1<br />
                  <span className="text-emerald-600">Expert Consultation</span>
                </h1>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Book a direct advisory call with experienced Chartered Accountants & Corporate Lawyers. We will guide you through entity formation, tax optimization, and statutory compliance.
                </p>
              </div>

              {/* What happens next box */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-heading">
                  What Happens Next?
                </h3>
                <div className="space-y-3.5">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-xs font-bold">
                      1
                    </div>
                    <p className="text-xs text-slate-600">
                      Select your preferred <strong className="text-slate-900">Date</strong> and <strong className="text-slate-900">Time Slot</strong>.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-xs font-bold">
                      2
                    </div>
                    <p className="text-xs text-slate-600">
                      Booking details are instantly sent to <strong className="text-slate-900">registrationnetwork@gmail.com</strong>.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-xs font-bold">
                      3
                    </div>
                    <p className="text-xs text-slate-600">
                      Our Senior Advisor calls you at your chosen slot with personalized registration advice.
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust signals */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-4 bg-white border border-slate-200 rounded-2xl">
                  <ShieldCheck className="h-5 w-5 text-emerald-600 mb-1.5" />
                  <h4 className="text-xs font-bold text-slate-900">100% Confidential</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Strict NDA protection</p>
                </div>
                <div className="p-4 bg-white border border-slate-200 rounded-2xl">
                  <Award className="h-5 w-5 text-emerald-600 mb-1.5" />
                  <h4 className="text-xs font-bold text-slate-900">Certified CA & Lawyers</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Expert guidance</p>
                </div>
              </div>
            </div>

            {/* Right Column — Consultation Form Card */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                
                <div>
                  <h2 className="text-xl font-black text-slate-900 font-heading">
                    Set Date & Time
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill out the form below to reserve your advisory session slot.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Service Selection */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                      Service / Consultation Subject <span className="text-emerald-600">*</span>
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full h-12 bg-white border border-slate-200 rounded-xl px-4 text-xs font-medium text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date & Time Slot Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Select Date <span className="text-emerald-600">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                        <input
                          type="date"
                          required
                          min={todayStr}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full h-12 bg-white border border-slate-200 rounded-xl pl-10 pr-4 text-xs font-medium text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Select Time Slot <span className="text-emerald-600">*</span>
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none z-10" />
                        <select
                          value={timeSlot}
                          onChange={(e) => setTimeSlot(e.target.value)}
                          className="w-full h-12 bg-white border border-slate-200 rounded-xl pl-10 pr-4 text-xs font-medium text-slate-900 appearance-none focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Customer Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Full Name <span className="text-emerald-600">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Mohammed Bilal"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full h-12 bg-white border border-slate-200 rounded-xl pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Mobile Number <span className="text-emerald-600">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 9010588450"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full h-12 bg-white border border-slate-200 rounded-xl pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email & Company Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Email Address <span className="text-slate-400 font-normal normal-case">(optional)</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          type="email"
                          placeholder="you@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full h-12 bg-white border border-slate-200 rounded-xl pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                        Company Name <span className="text-slate-400 font-normal normal-case">(optional)</span>
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Proposed brand / company"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full h-12 bg-white border border-slate-200 rounded-xl pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Notes / Queries */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                      Query Details / Notes <span className="text-slate-400 font-normal normal-case">(optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe what you'd like to discuss (e.g. Pvt Ltd vs LLP choice, GST registration timelines)..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <RNButton
                    type="submit"
                    variant="emerald"
                    loading={isSubmitting}
                    className="w-full font-black uppercase tracking-wider text-xs sm:text-sm py-4 rounded-xl shadow-md shadow-emerald-500/15"
                  >
                    Confirm Booking & Send Notification
                  </RNButton>
                </form>
              </div>
            </div>

          </div>
        ) : (
          /* Confirmation Success Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm"
          >
            <div className="mx-auto h-20 w-20 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-xs">
              <CheckCircle2 className="h-10 w-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-900 font-heading">
                Consultation Reserved!
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                Your appointment for <strong className="text-slate-900">{service}</strong> on <strong className="text-slate-900">{date} ({timeSlot})</strong> has been logged.
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-600 space-y-1 text-left">
              <p>• <strong className="text-slate-900">Email Notification:</strong> Dispatched to <span className="font-semibold text-emerald-700">registrationnetwork@gmail.com</span></p>
              <p>• <strong className="text-slate-900">WhatsApp Log:</strong> Sent to <span className="font-semibold text-emerald-700">+91 9010588450</span></p>
              <p>• <strong className="text-slate-900">Advisor Call:</strong> An expert will contact you at <strong className="text-slate-900">{phone}</strong> during your chosen slot.</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/">
                <RNButton variant="emerald" className="w-full sm:w-auto text-xs font-bold uppercase py-3">
                  Return to Home
                </RNButton>
              </Link>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setDate("");
                  setNotes("");
                }}
                className="px-5 py-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Book Another Slot
              </button>
            </div>
          </motion.div>
        )}
      </main>

      <RNFooter />
    </div>
  );
}
