"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  User,
  MapPin,
  Phone,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  AlertCircle,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import RNButton from "@/components/rn/RNButton";
import RNInput from "@/components/rn/RNInput";
import RNSelect from "@/components/rn/RNSelect";

const STEPS = [
  {
    id: 1,
    title: "Tell us about yourself",
    subtitle: "Your personal identity on RegistrationNetwork",
    icon: User,
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: 2,
    title: "Your company details",
    subtitle: "Help us personalise your dashboard",
    icon: Building2,
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: 3,
    title: "Location & address",
    subtitle: "So we can match you with the right state rules",
    icon: MapPin,
    color: "from-violet-500 to-purple-600",
  },
  {
    id: 4,
    title: "Services required",
    subtitle: "Tell us what you need help with",
    icon: Briefcase,
    color: "from-amber-500 to-orange-600",
  },
];

const INDIAN_STATES = [
  { value: "", label: "Select your state..." },
  { value: "andhra_pradesh", label: "Andhra Pradesh" },
  { value: "arunachal_pradesh", label: "Arunachal Pradesh" },
  { value: "assam", label: "Assam" },
  { value: "bihar", label: "Bihar" },
  { value: "chhattisgarh", label: "Chhattisgarh" },
  { value: "goa", label: "Goa" },
  { value: "gujarat", label: "Gujarat" },
  { value: "haryana", label: "Haryana" },
  { value: "himachal_pradesh", label: "Himachal Pradesh" },
  { value: "jharkhand", label: "Jharkhand" },
  { value: "karnataka", label: "Karnataka" },
  { value: "kerala", label: "Kerala" },
  { value: "madhya_pradesh", label: "Madhya Pradesh" },
  { value: "maharashtra", label: "Maharashtra" },
  { value: "manipur", label: "Manipur" },
  { value: "meghalaya", label: "Meghalaya" },
  { value: "mizoram", label: "Mizoram" },
  { value: "nagaland", label: "Nagaland" },
  { value: "odisha", label: "Odisha" },
  { value: "punjab", label: "Punjab" },
  { value: "rajasthan", label: "Rajasthan" },
  { value: "sikkim", label: "Sikkim" },
  { value: "tamil_nadu", label: "Tamil Nadu" },
  { value: "telangana", label: "Telangana" },
  { value: "tripura", label: "Tripura" },
  { value: "uttar_pradesh", label: "Uttar Pradesh" },
  { value: "uttarakhand", label: "Uttarakhand" },
  { value: "west_bengal", label: "West Bengal" },
  { value: "delhi", label: "Delhi (NCT)" },
  { value: "chandigarh", label: "Chandigarh" },
  { value: "jammu_kashmir", label: "Jammu & Kashmir" },
  { value: "ladakh", label: "Ladakh" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { user, completeOnboarding, loading } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Form data — Step 1
  const [founderName, setFounderName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");

  // Form data — Step 2
  const [companyName, setCompanyName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [industry, setIndustry] = useState("");

  // Form data — Step 3
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");

  // Form data — Step 4
  const [servicesInterested, setServicesInterested] = useState<string[]>([]);

  const SERVICE_OPTIONS = [
    "Private Limited Company",
    "Limited Liability Partnership (LLP)",
    "GST Registration",
    "Trademark Filing",
    "MSME / Udyam Registration",
    "FSSAI License",
    "ROC Annual Compliance",
    "Income Tax Filing",
    "One Person Company (OPC)",
    "Import Export Code (IEC)",
  ];

  const INDUSTRY_OPTIONS = [
    { value: "", label: "Select industry..." },
    { value: "technology", label: "Technology / SaaS" },
    { value: "ecommerce", label: "E-Commerce / D2C" },
    { value: "fintech", label: "FinTech / Payments" },
    { value: "healthcare", label: "Healthcare / MedTech" },
    { value: "education", label: "Education / EdTech" },
    { value: "manufacturing", label: "Manufacturing" },
    { value: "retail", label: "Retail / FMCG" },
    { value: "food", label: "Food & Beverage" },
    { value: "real_estate", label: "Real Estate" },
    { value: "consulting", label: "Consulting / Services" },
    { value: "logistics", label: "Logistics / Supply Chain" },
    { value: "media", label: "Media / Content" },
    { value: "agriculture", label: "Agriculture / AgriTech" },
    { value: "other", label: "Other" },
  ];

  const toggleService = (svc: string) => {
    setServicesInterested((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  // Pre-populate from auth user
  useEffect(() => {
    if (user) {
      setFounderName(user.displayName || user.founderName || "");
      setPhone(user.phone || user.phoneNumber || "");
      setBusinessEmail(user.email || "");
      setCompanyName(user.companyName || user.businessName || "");
      setBusinessType(user.businessType || "");
      setIndustry(user.industry || "");
      setState(user.state || "");
      setCity(user.city || "");
      setAddress(user.address || "");
      setPincode(user.pincode || "");
      setServicesInterested(user.servicesInterested || []);

      // If onboarding already completed, go to dashboard
      if (user.profileCompleted) {
        router.push("/dashboard");
      }
    }
  }, [user, router]);

  // Protect route
  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [user, loading, router]);

  const validateStep = (): boolean => {
    setErrorMsg("");
    if (currentStep === 1) {
      if (!founderName.trim()) {
        setErrorMsg("Please enter your full name.");
        return false;
      }
      if (!phone.trim()) {
        setErrorMsg("Mobile number is required.");
        return false;
      }
      if (!businessEmail.trim() || !/\S+@\S+\.\S+/.test(businessEmail)) {
        setErrorMsg("Please enter a valid business email address.");
        return false;
      }
    }
    if (currentStep === 2) {
      if (!companyName.trim()) {
        setErrorMsg("Company / Business name is required.");
        return false;
      }
      if (!businessType) {
        setErrorMsg("Please select a business type.");
        return false;
      }
    }
    if (currentStep === 3) {
      if (!state) {
        setErrorMsg("Please select your state.");
        return false;
      }
      if (!city.trim()) {
        setErrorMsg("City is required.");
        return false;
      }
    }
    // Step 4 (services) is optional — no required validation
    return true;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (currentStep < STEPS.length) {
      setCurrentStep((s) => s + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setIsSubmitting(true);
    try {
      await completeOnboarding({
        displayName: founderName,
        founderName: founderName,
        fullName: founderName,
        phone,
        phoneNumber: phone,
        email: businessEmail || user?.email,
        companyName,
        businessName: companyName,
        businessType,
        industry,
        state,
        city,
        address,
        pincode,
        servicesInterested,
        profileCompleted: true,
        updatedAt: Date.now(),
      });
      setCompleted(true);
      // Short delay for celebration screen, then redirect
      setTimeout(() => router.push("/dashboard"), 2000);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to save your details. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-full border-2 border-emerald-500/30 border-t-emerald-500 animate-spin" />
          <p className="text-xs text-slate-500 tracking-wider uppercase">Loading…</p>
        </div>
      </div>
    );
  }

  // Celebration screen
  if (completed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="text-center space-y-5 px-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mx-auto h-20 w-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center"
          >
            <CheckCircle2 className="h-10 w-10 text-emerald-400" />
          </motion.div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-white font-heading">
              Welcome, {founderName.split(" ")[0]}! 🎉
            </h2>
            <p className="text-sm text-slate-400">
              {companyName} is now set up. Taking you to your dashboard…
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  const stepInfo = STEPS[currentStep - 1];
  const StepIcon = stepInfo.icon;
  const progress = (currentStep / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-[420px] flex-shrink-0 relative overflow-hidden bg-navy-950 border-r border-slate-800/60 flex-col justify-between p-10">
        {/* Ambient glows */}
        <div className="absolute top-0 left-0 right-0 h-[300px] bg-gradient-to-b from-emerald-500/8 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-emerald-500/5 to-transparent pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Building2 className="h-5 w-5 text-navy-950" />
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight text-white font-heading">
                Registration<span className="text-emerald-400">Network</span>
              </span>
              <p className="text-[10px] text-slate-500 tracking-widest uppercase mt-0.5">Legal-Tech Platform</p>
            </div>
          </div>
        </div>

        {/* Progress steps list */}
        <div className="relative z-10 space-y-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Setup Progress</p>
          <div className="space-y-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isDone = currentStep > step.id;
              const isActive = currentStep === step.id;
              return (
                <div key={step.id} className="flex items-start gap-4">
                  <div
                    className={`flex-shrink-0 h-8 w-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      isDone
                        ? "bg-emerald-500/20 text-emerald-400"
                        : isActive
                        ? `bg-gradient-to-br ${step.color} text-white shadow-lg`
                        : "bg-slate-800 text-slate-600"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <p
                      className={`text-sm font-semibold transition-colors ${
                        isActive ? "text-white" : isDone ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{step.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom trust signals */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Your data is encrypted and never shared</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            <span>Takes less than 60 seconds to complete</span>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12">
        <div className="w-full max-w-md space-y-8">

          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-xl bg-emerald-500 flex items-center justify-center">
              <Building2 className="h-4 w-4 text-navy-950" />
            </div>
            <span className="text-sm font-extrabold tracking-tight text-white font-heading">
              Registration<span className="text-emerald-400">Network</span>
            </span>
          </div>

          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-[11px] text-slate-500 font-medium">
              <span className="uppercase tracking-widest">Step {currentStep} of {STEPS.length}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                initial={{ width: `${((currentStep - 1) / STEPS.length) * 100}%` }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Step header */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`header-${currentStep}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <div
                className={`inline-flex h-12 w-12 rounded-2xl bg-gradient-to-br ${stepInfo.color} items-center justify-center shadow-xl`}
              >
                <StepIcon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-white font-heading tracking-tight">
                  {stepInfo.title}
                </h1>
                <p className="text-sm text-slate-400 mt-1">{stepInfo.subtitle}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Error message */}
          <AnimatePresence>
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3"
              >
                <AlertCircle className="h-4 w-4 flex-shrink-0 text-red-400 mt-0.5" />
                <p className="text-sm text-red-300">{errorMsg}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Step form fields */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`form-${currentStep}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {currentStep === 1 && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      Your Full Name <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input
                        type="text"
                        placeholder="e.g. Merajuddin Khan"
                        value={founderName}
                        onChange={(e) => setFounderName(e.target.value)}
                        className="w-full h-12 bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                      />
                    </div>
                    <p className="text-[11px] text-slate-600">This will appear as your founder name in the dashboard</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      Mobile Number <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input
                        type="tel"
                        placeholder="e.g. 9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-12 bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                      />
                    </div>
                  </div>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      Company / Business Name <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input
                        type="text"
                        placeholder="e.g. Acme Technologies Private Limited"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full h-12 bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                      />
                    </div>
                    <p className="text-[11px] text-slate-600">Enter the legal name as per MCA / ROC records</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      Business Type <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none z-10" />
                      <select
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className="w-full h-12 bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 text-sm text-white appearance-none focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                      >
                        <option value="">Select business type…</option>
                        <option value="private_limited">Private Limited Company</option>
                        <option value="llp">Limited Liability Partnership (LLP)</option>
                        <option value="one_person">One Person Company (OPC)</option>
                        <option value="partnership">Partnership Firm</option>
                        <option value="sole_proprietorship">Sole Proprietorship</option>
                        <option value="public_limited">Public Limited Company</option>
                        <option value="ngo">NGO / Section 8 Company</option>
                        <option value="startup">Startup (DPIIT Recognised)</option>
                      </select>
                      <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none rotate-90" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      Industry <span className="text-slate-500 font-normal normal-case">(optional)</span>
                    </label>
                    <div className="relative">
                      <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none z-10" />
                      <select
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="w-full h-12 bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 text-sm text-white appearance-none focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                      >
                        {INDUSTRY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                      <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none rotate-90" />
                    </div>
                  </div>
                </>
              )}

              {currentStep === 3 && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      State <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none z-10" />
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full h-12 bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 text-sm text-white appearance-none focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                      >
                        {INDIAN_STATES.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                      <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none rotate-90" />
                    </div>
                    <p className="text-[11px] text-slate-600">Used to identify applicable state taxes and regulations</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      City <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input
                        type="text"
                        placeholder="e.g. Bengaluru"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full h-12 bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      Address <span className="text-slate-500">(optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Office / Registered address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full h-12 bg-slate-900 border border-slate-700 rounded-xl px-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      Pincode <span className="text-slate-500">(optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 560001"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                      className="w-full h-12 bg-slate-900 border border-slate-700 rounded-xl px-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                    />
                  </div>
                </>
              )}

              {currentStep === 4 && (
                <>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Select all services you are interested in. We&apos;ll use this to personalise your dashboard and service recommendations.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SERVICE_OPTIONS.map((svc) => {
                      const isSelected = servicesInterested.includes(svc);
                      return (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => toggleService(svc)}
                          className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium text-left border transition-all cursor-pointer ${
                            isSelected
                              ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                              : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600"
                          }`}
                        >
                          <div
                            className={`flex-shrink-0 h-4 w-4 rounded border flex items-center justify-center transition-all ${
                              isSelected ? "border-emerald-500 bg-emerald-500" : "border-slate-600"
                            }`}
                          >
                            {isSelected && (
                              <svg className="h-2.5 w-2.5 text-navy-950" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            )}
                          </div>
                          {svc}
                        </button>
                      );
                    })}
                  </div>
                  {servicesInterested.length > 0 && (
                    <p className="text-[11px] text-emerald-400">
                      ✓ {servicesInterested.length} service{servicesInterested.length > 1 ? "s" : ""} selected
                    </p>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className="flex items-center gap-3 pt-2">
            {currentStep > 1 && (
              <button
                onClick={() => { setErrorMsg(""); setCurrentStep((s) => s - 1); }}
                className="h-12 px-5 rounded-xl border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-800 transition-colors"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={isSubmitting}
              className="flex-1 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-navy-950 font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 rounded-full border-2 border-navy-950/30 border-t-navy-950 animate-spin" />
                  Saving…
                </>
              ) : currentStep < STEPS.length ? (
                <>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  Launch Dashboard
                  <Sparkles className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          {/* Skip link — only shown on last step */}
          {currentStep === STEPS.length && (
            <p className="text-center text-[11px] text-slate-600">
              You can update these details anytime from your{" "}
              <button
                onClick={() => router.push("/dashboard")}
                className="text-emerald-500 hover:text-emerald-400 underline underline-offset-2 transition-colors"
              >
                Profile Settings
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
