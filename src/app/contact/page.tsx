"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  Building2,
  ShieldCheck,
  HelpCircle,
  Navigation,
  Calendar,
} from "lucide-react";
import { submitLeadToFirestore } from "@/lib/firebaseServices";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNFloatingQuickMenu from "@/components/rn/RNFloatingQuickMenu";
import RNGlobalSearchModal from "@/components/rn/RNGlobalSearchModal";
import RNAccordion from "@/components/rn/RNAccordion";
import RNButton from "@/components/rn/RNButton";

export default function ContactPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Contact form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState("pvt-ltd");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitLeadToFirestore({
        name: fullName,
        phone: phone,
        email: email,
        service: serviceType,
        source: "Contact Page",
        notes: message
      });
    } catch (err) {
      console.warn("Firestore lead submission fallback:", err);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Open email notification send
      const emailSubject = encodeURIComponent(`[Contact Inquiry] ${fullName} - ${serviceType}`);
      const emailBody = encodeURIComponent(
        `NEW CONTACT FORM INQUIRY\n` +
        `=========================\n` +
        `• Name: ${fullName}\n` +
        `• Phone: ${phone}\n` +
        `• Email: ${email}\n` +
        `• Service: ${serviceType}\n` +
        `• Message: ${message}\n` +
        `=========================\n` +
        `RegistrationNetwork Contact Desk`
      );
      window.open(`https://wa.me/919010588450?text=${encodeURIComponent(`Hello RegistrationNetwork! New contact form message from ${fullName} (${phone}): ${message}`)}`, "_blank");
      window.location.href = `mailto:registrationnetwork@gmail.com?subject=${emailSubject}&body=${emailBody}`;
    }, 600);
  };

  const contactFAQs = [
    {
      question: "How quickly will an expert contact me after submitting the form?",
      answer: "Our team of Chartered Accountants and legal experts responds within 15–30 minutes during operating hours (10:00 AM to 9:00 PM IST, Monday – Sunday).",
    },
    {
      question: "Can I get a personalized quote for multiple business filings?",
      answer: "Yes! If you need a bundle (e.g. Pvt Ltd + GST + Trademark + MSME), mention it in your query or talk to us directly on WhatsApp (+91 9010588450) for discounted founder packages.",
    },
    {
      question: "Where is the official RegistrationNetwork headquarters?",
      answer: "Our headquarters is located at Beside NMDC – Vijaya Nagar Colony Road, NMDC Colony, Venkatadri Colony, Masab Tank, Hyderabad, Telangana – 500006.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
      <RNNavbar />

      <main className="flex-1 py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> Official Contact Hub
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight text-slate-900 leading-tight">
            Talk to Our Legal & <span className="text-emerald-600">Compliance Team</span>
          </h1>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
            Reach out directly to RegistrationNetwork — Founded by Mohammed Bilal Ahmed. We are here to support your startup incorporation and legal filings.
          </p>
        </div>

        {/* Primary Contact Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Visit Our Office */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-base font-black text-slate-900 font-heading">Visit Our Office</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                <strong className="text-slate-900">RegistrationNetwork</strong><br />
                Beside NMDC – Vijaya Nagar Colony Road, NMDC Colony, Venkatadri Colony, Masab Tank, Hyderabad, Telangana – 500006
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Vijaya+Nagar+Colony+Road+Masab+Tank+Hyderabad+Telangana+500006"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
            >
              <Navigation className="h-3.5 w-3.5 text-emerald-600" /> Get Directions
            </a>
          </div>

          {/* Call Us */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="text-base font-black text-slate-900 font-heading">Call Us</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Speak directly with an onboarding manager or corporate advocate.
              </p>
              <p className="text-sm font-extrabold text-slate-900 font-heading">
                +91 9010588450
              </p>
            </div>
            <a
              href="tel:+919010588450"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-blue-50 border border-blue-200 hover:bg-blue-100 text-xs font-bold text-blue-700 transition-colors"
            >
              <Phone className="h-3.5 w-3.5" /> Call Now
            </a>
          </div>

          {/* WhatsApp Support */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="text-base font-black text-slate-900 font-heading">WhatsApp Support</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Get instant quote estimates and document checklists on WhatsApp.
              </p>
              <p className="text-sm font-extrabold text-emerald-700 font-heading">
                +91 9010588450
              </p>
            </div>
            <a
              href="https://wa.me/919010588450"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-xs font-bold text-emerald-800 transition-colors"
            >
              <MessageSquare className="h-3.5 w-3.5 text-emerald-600" /> Open WhatsApp
            </a>
          </div>

          {/* Email & Working Hours */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-base font-black text-slate-900 font-heading">Official Email</h3>
              <p className="text-xs font-bold text-slate-900 truncate">
                registrationnetwork@gmail.com
              </p>
              <div className="pt-2 border-t border-slate-100 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-amber-600" /> Working Hours
                </div>
                <p className="text-[11px] text-slate-600">
                  Mon – Sun: 10:00 AM – 9:00 PM (IST)
                </p>
              </div>
            </div>
            <Link
              href="/book-consultation"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold uppercase tracking-wider transition-colors shadow-xs"
            >
              <Calendar className="h-3.5 w-3.5" /> Book Appointment
            </Link>
          </div>

        </div>

        {/* Contact Form & Embedded Google Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column — Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-10 shadow-sm space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 font-heading">
                  Send Us a Message
                </h3>
                <p className="text-xs text-slate-600 mt-1 font-sans">
                  Submit your query details below. A copy will be logged to registrationnetwork@gmail.com.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 mx-auto">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-900 font-heading">
                    Message Dispatched!
                  </h4>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-emerald-700">{fullName}</span>. Your message has been sent to registrationnetwork@gmail.com and our team will reply to <span className="font-bold text-slate-900">{phone}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Mohammed Bilal"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9010588450"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                        Business Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="founder@yourbusiness.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                        Service Required
                      </label>
                      <select
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-xs"
                      >
                        <option value="pvt-ltd">Private Limited Company</option>
                        <option value="llp">Limited Liability Partnership (LLP)</option>
                        <option value="gst">GST Registration & Filings</option>
                        <option value="trademark">Trademark & IP Registration</option>
                        <option value="fssai">FSSAI Food License</option>
                        <option value="iec">Import Export Code (IEC)</option>
                        <option value="roc">ROC Annual Statutory Compliance</option>
                        <option value="custom">Other Custom Legal Requirement</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                      Your Message / Query Details
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe your legal requirements or startup registration queries..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl bg-white border border-slate-200 p-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 resize-none shadow-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 shadow-md shadow-emerald-500/10"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="h-4 w-4" /> Send Inquiry to Desk
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column — Embedded Google Map & Office Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-black text-slate-900 font-heading">
                    Office Map Location
                  </h4>
                  <p className="text-xs text-slate-500">
                    Masab Tank, Hyderabad, Telangana
                  </p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full uppercase">
                  Headquarters
                </span>
              </div>

              {/* Embedded Google Map iframe */}
              <div className="w-full h-[280px] rounded-2xl overflow-hidden border border-slate-200 shadow-xs relative bg-slate-100">
                <iframe
                  title="RegistrationNetwork Office Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.135245876356!2d78.4485641!3d17.3995229!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97120612f0ad%3A0x6b3a0f7d5c9e420!2sVijaya%20Nagar%20Colony%20Rd%2C%20Masab%20Tank%2C%20Hyderabad%2C%20Telangana%20500006!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex gap-3">
                <a
                  href="https://maps.google.com/?q=Vijaya+Nagar+Colony+Road+Masab+Tank+Hyderabad+Telangana+500006"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <Navigation className="h-4 w-4 text-emerald-400" /> Get Directions
                </a>
                <Link href="/book-consultation" className="flex-1">
                  <button className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-xs">
                    <Calendar className="h-4 w-4" /> Book Call
                  </button>
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Contact FAQ Section */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-10 space-y-6 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <HelpCircle className="h-5 w-5 text-emerald-600" />
            <h3 className="text-xl font-extrabold text-slate-900 font-heading">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {contactFAQs.map((faq, idx) => (
              <RNAccordion key={idx} title={faq.question} defaultOpen={idx === 0}>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {faq.answer}
                </p>
              </RNAccordion>
            ))}
          </div>
        </div>
      </main>

      <RNFooter />

      {/* Floating Action FAB & Search Modal */}
      <RNFloatingQuickMenu
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenConsultation={() => {
          window.location.href = "/book-consultation";
        }}
      />

      <RNGlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
