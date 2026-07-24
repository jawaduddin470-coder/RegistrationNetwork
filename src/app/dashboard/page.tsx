"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, Home, FileText, Calendar, 
  MessageSquare, Settings, LogOut, ChevronLeft, Menu, 
  Search, Bell, User, Plus, Award, ShieldCheck, Check, 
  AlertCircle, Download, Trash2, CalendarRange, Video, 
  PhoneCall, Upload, Eye, RefreshCw, X, HelpCircle, ArrowRight
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { UserProfile } from "@/types";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNInput from "@/components/rn/RNInput";
import RNSelect from "@/components/rn/RNSelect";
import RNBadge from "@/components/rn/RNBadge";
import RNLogo from "@/components/rn/RNLogo";
import RNGrid from "@/components/rn/RNGrid";

// Dashboard navigation views type
type DashboardTab = 
  | "home"
  | "my-business"
  | "documents"
  | "appointments"
  | "notifications"
  | "support"
  | "settings";

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, completeOnboarding, loading } = useAuth();
  
  const [activeTab, setActiveTab] = useState<DashboardTab>("home");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Protected route check
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
      } else if (!user.profileCompleted) {
        router.push("/onboarding");
      }
    }
  }, [user, loading, router]);

  // Stateful Mock Data to support live updates
  const [documents, setDocuments] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [supportTickets, setSupportTickets] = useState<any[]>([]);

  // Onboarding Settings States
  const [profileForm, setProfileForm] = useState({
    displayName: user?.displayName || "",
    email: user?.email || "",
    phone: user?.phone || user?.phoneNumber || "",
    businessName: user?.businessName || "",
    businessType: user?.businessType || "",
    city: user?.city || "",
    state: user?.state || "",
  });

  useEffect(() => {
    if (user) {
      setProfileForm({
        displayName: user.displayName || "",
        email: user.email || "",
        phone: user.phone || user.phoneNumber || "",
        businessName: user.businessName || "",
        businessType: user.businessType || "",
        city: user.city || "",
        state: user.state || "",
      });
    }
  }, [user]);

  // Onboarding profile update function
  const [profileSaveState, setProfileSaveState] = useState<"idle" | "saving" | "success" | "error">("idle");
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaveState("saving");
    try {
      await completeOnboarding({
        ...profileForm,
        founderName: profileForm.displayName,
        companyName: profileForm.businessName,
      });
      setProfileSaveState("success");
      setTimeout(() => setProfileSaveState("idle"), 3000);
    } catch (err) {
      console.error(err);
      setProfileSaveState("error");
      setTimeout(() => setProfileSaveState("idle"), 3000);
    }
  };

  // Live actions helper functions
  const handleSimulateDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>, category: string) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    const newDoc = {
      id: `doc-${Date.now()}`,
      name: file.name,
      category: category,
      status: "pending",
      date: "Today",
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
    };
    setDocuments([newDoc, ...documents]);

    const newNotif = {
      id: `not-${Date.now()}`,
      type: "document",
      title: "Document Uploaded",
      msg: `Document "${file.name}" uploaded successfully. Verification pending.`,
      date: "Today",
      read: false
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleBookMeeting = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const title = data.get("title") as string;
    const date = data.get("date") as string;
    const time = data.get("time") as string;

    const newApt = {
      id: `apt-${Date.now()}`,
      title,
      date,
      time,
      status: "upcoming",
      link: "https://meet.google.com/abc-defg-hij"
    };

    setAppointments([newApt, ...appointments]);
    alert("Consultation call booked. Google Meet link issued.");
    e.currentTarget.reset();
  };

  const handleCreateTicket = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = data.get("subject") as string;

    const newTicket = {
      id: `tkt-${Date.now()}`,
      subject,
      status: "open",
      reply: "Ticket created. An onboarding manager will respond shortly."
    };

    setSupportTickets([newTicket, ...supportTickets]);
    alert("Support ticket raised. Team is investigating.");
    e.currentTarget.reset();
  };

  const handleDeleteDocument = (docId: string) => {
    setDocuments(documents.filter(doc => doc.id !== docId));
  };

  // Dynamic Business Health Score Calculator
  const getHealthScore = () => {
    let score = 0;
    if (user?.profileCompleted) score += 25;
    
    const verifiedDocs = documents.filter(d => d.status === "verified").length;
    const totalDocs = documents.length;
    if (totalDocs > 0) {
      score += Math.round((verifiedDocs / totalDocs) * 25);
    } else {
      score += 25;
    }

    score += 25; // Paid invoices placeholder
    score += 25; // Business stage active checks

    let rating = "Good";
    if (score >= 80) {
      rating = "Excellent";
    } else if (score < 50) {
      rating = "Needs Attention";
    }

    return { score, rating };
  };

  const health = getHealthScore();

  const NAV_LINKS = [
    { id: "home", label: "Dashboard", icon: Home },
    { id: "my-business", label: "My Business", icon: Building2 },
    { id: "documents", label: "Documents Vault", icon: FileText },
    { id: "appointments", label: "Appointments", icon: Video },
    { id: "notifications", label: "Notifications", icon: Bell, badge: notifications.filter(n => !n.read).length },
    { id: "support", label: "Support Desk", icon: MessageSquare },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  if (loading || !user) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex font-sans text-slate-800 bg-slate-50">
      
      {/* 1. Left Sidebar - Desktop */}
      <aside
        className={`hidden lg:flex flex-col justify-between p-6 transition-all duration-300 bg-white border-r border-slate-200 ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="space-y-8">
          {/* Logo / Header */}
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && <RNLogo size="sm" link={false} />}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="rounded-lg p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer transition-colors bg-slate-100"
            >
              <ChevronLeft className={`h-4 w-4 transition-transform duration-300 ${sidebarCollapsed ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id as DashboardTab)}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeTab === link.id
                    ? "bg-slate-900 text-white shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <link.icon className="h-4 w-4" />
                  {!sidebarCollapsed && <span>{link.label}</span>}
                </div>
                {!sidebarCollapsed && link.badge && link.badge > 0 && (
                  <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[9px] font-black text-white">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={() => logout()}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-red-600 hover:bg-red-50 cursor-pointer transition-all"
        >
          <LogOut className="h-4 w-4" />
          {!sidebarCollapsed && <span>Sign Out</span>}
        </button>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* 2. Top Navigation Bar */}
        <header className="h-16 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-white/90 backdrop-blur-md border-b border-slate-200">
          <div className="flex items-center gap-4">
            {/* Mobile Hamburger menu */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-lg p-2 text-slate-600 hover:text-slate-900 cursor-pointer transition-colors bg-slate-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block">
              <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider">Workspace Dashboard</span>
              <h2 className="text-sm font-bold text-slate-900 font-heading">
                Good Morning, {user.displayName}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Business health score badge */}
            <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-1.5 bg-slate-50">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Health score</span>
              <span className={`text-[10px] font-extrabold font-heading px-1.5 py-0.5 rounded-md ${
                health.score >= 80 ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"
              }`}>
                {health.score}%
              </span>
            </div>

            {/* Quick action button */}
            <button 
              onClick={() => setActiveTab("documents")}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 shadow-xs hover:bg-emerald-400 transition-all cursor-pointer"
              aria-label="Upload document shortcut"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Tab View Container */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto space-y-8">
          
          {/* TAB: HOME */}
          {activeTab === "home" && (
            <div className="space-y-8">
              {/* Welcome Card & Health Score Banner Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Welcome Card */}
                <RNCard hoverEffect={false} className="md:col-span-8 p-6 md:p-8 bg-white border border-slate-200 relative overflow-hidden shadow-xs">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[200px] w-[200px] rounded-full bg-emerald-500/5 blur-[50px] pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
                    <div>
                      <span className="block text-slate-500 text-xs mb-1">
                        Welcome, <strong className="text-slate-900">{user.founderName || user.fullName || user.displayName || "Founder"}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-2">
                        {user.businessStage || "Pre-Incorporation"} Stage
                      </span>
                      <h2 className="text-xl md:text-2xl font-black font-heading leading-tight text-slate-900">
                        {user.companyName || user.businessName || "Your Proposed Brand Name"}
                      </h2>
                      <p className="text-xs text-slate-600 mt-1 max-w-md">
                        Corporate Structure: <strong className="text-slate-900 uppercase">{user.businessType || "Pvt Ltd"}</strong>. All active MCA registry timelines are logged below.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link href="/services">
                        <button className="rounded-xl bg-emerald-500 text-slate-950 px-4 py-2 text-xs font-bold hover:bg-emerald-400 transition-all cursor-pointer shadow-xs">
                          Browse Services
                        </button>
                      </Link>
                      <button 
                        onClick={() => setActiveTab("documents")}
                        className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 transition-all cursor-pointer"
                      >
                        Upload Document
                      </button>
                      <button 
                        onClick={() => setActiveTab("appointments")}
                        className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 transition-all cursor-pointer"
                      >
                        Book Call
                      </button>
                    </div>
                  </div>
                </RNCard>

                {/* Circular Health Score Card */}
                <RNCard hoverEffect={false} className="md:col-span-4 p-6 flex flex-col items-center justify-center text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Business Health Score</span>
                  
                  {/* Gauge indicator */}
                  <div className="relative flex items-center justify-center">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" className="text-slate-100" fill="transparent" />
                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" className={health.rating === "Excellent" ? "text-emerald-500" : "text-amber-500"} fill="transparent"
                        strokeDasharray={251.2}
                        strokeDashoffset={251.2 - (251.2 * health.score) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-xl font-extrabold font-heading text-slate-900">
                      {health.score}%
                    </span>
                  </div>

                  <span className="block mt-4 text-xs font-extrabold font-heading text-slate-900">
                    Rating: {health.rating}
                  </span>
                  <span className="block text-[10px] text-slate-500 mt-1 max-w-[160px] leading-relaxed mx-auto">
                    Based on Document uploads and profile completion.
                  </span>
                </RNCard>
              </div>

              {/* Business Milestones */}
              <RNCard hoverEffect={false} className="p-6">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Business Milestones Lifecycle</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
                  {[
                    { title: "Idea Stage", active: true, done: true },
                    { title: "Incorporate", active: true, done: false },
                    { title: "GST Setup", done: false },
                    { title: "Trademark", done: false },
                    { title: "Filing Logs", done: false },
                    { title: "Audit Desk", done: false },
                    { title: "Grow Capital", done: false },
                  ].map((node, idx) => (
                    <div 
                      key={idx}
                      className={`p-3 rounded-xl border text-center relative overflow-hidden transition-all ${
                        node.active 
                          ? node.done 
                            ? "border-emerald-300 bg-emerald-50 text-emerald-700 font-bold" 
                            : "border-amber-300 bg-amber-50 text-amber-700 font-bold animate-pulse"
                          : "border-slate-200 text-slate-400"
                      }`}
                    >
                      <span className="block text-[9px] font-bold uppercase text-slate-400">Step {idx + 1}</span>
                      <span className="block text-xs mt-1 font-heading whitespace-nowrap">{node.title}</span>
                    </div>
                  ))}
                </div>
              </RNCard>

              {/* Quick Actions Grid */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <RNCard className="p-6 text-center space-y-3 cursor-pointer" onClick={() => setActiveTab("documents")}>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                      <Upload className="h-5 w-5" />
                    </div>
                    <h4 className="font-bold text-xs text-slate-900 font-heading">Upload Documents</h4>
                    <p className="text-[10px] text-slate-500">Upload identity or business documents for verification.</p>
                  </RNCard>

                  <RNCard className="p-6 text-center space-y-3 cursor-pointer" onClick={() => setActiveTab("appointments")}>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <h4 className="font-bold text-xs text-slate-900 font-heading">Book Consultation</h4>
                    <p className="text-[10px] text-slate-500">Schedule a call with a legal expert.</p>
                  </RNCard>

                  <RNCard className="p-6 text-center space-y-3 cursor-pointer" onClick={() => setActiveTab("support")}>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <h4 className="font-bold text-xs text-slate-900 font-heading">Raise Support Ticket</h4>
                    <p className="text-[10px] text-slate-500">Get help from our onboarding team.</p>
                  </RNCard>
                </div>
              </div>
            </div>
          )}

          {/* TAB: MY BUSINESS */}
          {activeTab === "my-business" && (
            <div className="space-y-6">
              <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-6">
                <div>
                  <h2 className="text-lg font-black text-slate-900 font-heading">Corporate Profile Registry</h2>
                  <p className="text-xs text-slate-500 mt-1">Review operational settings currently active at the Registrar desk.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-200 pt-6">
                  <div className="space-y-4">
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Entity Legal Name</span>
                      <span className="block text-sm font-bold text-slate-900 mt-1">{user.businessName || "Not Configured"}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Business Structure</span>
                      <span className="block text-sm font-bold text-slate-900 mt-1 uppercase">{user.businessType || "Not Configured"}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Primary Industry</span>
                      <span className="block text-sm font-bold text-slate-900 mt-1 uppercase">{user.industry || "Not Configured"}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Operational Location</span>
                      <span className="block text-sm font-bold text-slate-900 mt-1">{user.city || "Not Configured"}, {user.state || ""}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">GST Registration Status</span>
                      <span className="block text-sm font-bold text-slate-900 mt-1 uppercase">{user.gstStatus || "Unregistered"}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Company Stage</span>
                      <span className="block text-sm font-bold text-slate-900 mt-1 uppercase">{user.businessStage || "Idea"}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 flex justify-end">
                  <button 
                    onClick={() => setActiveTab("settings")}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    Edit Business Profile
                  </button>
                </div>
              </RNCard>
            </div>
          )}

          {/* TAB: DOCUMENTS CENTER */}
          {activeTab === "documents" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-black text-slate-900 font-heading">Secure Vault</h2>
                  <p className="text-xs text-slate-500 mt-1">Upload scanned identity files required by MCA registrars.</p>
                </div>

                {/* Upload document selector */}
                <div className="relative">
                  <input
                    type="file"
                    id="doc-upload-file"
                    onChange={(e) => handleSimulateDocumentUpload(e, "Certificates")}
                    className="absolute inset-0 opacity-0 cursor-pointer w-[140px]"
                  />
                  <RNButton variant="emerald" className="gap-2 text-xs">
                    <Upload className="h-4 w-4" /> Upload Document
                  </RNButton>
                </div>
              </div>

              {/* Grid of documents */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {documents.length === 0 ? (
                  <div className="col-span-full py-12 px-4 text-center space-y-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                      <Upload className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-slate-900 font-heading">No Documents Uploaded</h4>
                      <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-relaxed font-sans">
                        Upload identity records (PAN, Aadhaar) or business address deeds to initiate verification workflows.
                      </p>
                    </div>
                  </div>
                ) : (
                  documents.map((doc) => (
                    <RNCard key={doc.id} className="p-5 flex flex-col justify-between min-h-[140px]">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start gap-4">
                          <span className="inline-flex rounded-lg bg-slate-100 text-slate-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                            {doc.category}
                          </span>
                          <RNBadge variant={doc.status === "verified" ? "emerald" : doc.status === "rejected" ? "error" : "neutral"}>
                            {doc.status}
                          </RNBadge>
                        </div>
                        
                        <h4 className="text-xs font-bold text-slate-900 font-heading truncate">{doc.name}</h4>
                      </div>

                      <div className="border-t border-slate-100 pt-3 mt-4 flex justify-between items-center text-[10px] text-slate-400">
                        <span>{doc.size}</span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => alert(`Downloading document: ${doc.name}`)}
                            className="hover:text-emerald-500 cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteDocument(doc.id)}
                            className="hover:text-red-500 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </RNCard>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB: APPOINTMENTS */}
          {activeTab === "appointments" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Upcoming / History */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-lg font-black text-slate-900 font-heading">Consultations</h2>
                  <p className="text-xs text-slate-500 mt-1">Upcoming calls and meeting links with legal specialists.</p>
                </div>

                <div className="space-y-4">
                  {appointments.length === 0 ? (
                    <div className="py-12 px-4 text-center space-y-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-xs text-slate-900 font-heading">No Meetings Scheduled</h4>
                        <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-relaxed font-sans">
                          You do not have any upcoming consultations scheduled. Use the form to book one.
                        </p>
                      </div>
                    </div>
                  ) : (
                    appointments.map((apt) => (
                      <RNCard key={apt.id} hoverEffect={false} className="p-5 flex justify-between items-center">
                        <div className="space-y-2">
                          <div className="flex gap-2 items-center">
                            <RNBadge variant={apt.status === "upcoming" ? "emerald" : "neutral"}>{apt.status}</RNBadge>
                            <span className="text-[10px] text-slate-500 font-bold">{apt.date} at {apt.time}</span>
                          </div>
                          <h4 className="text-xs font-bold text-slate-900 font-heading">{apt.title}</h4>
                        </div>

                        {apt.status === "upcoming" && apt.link && (
                          <a href={apt.link} target="_blank" rel="noopener noreferrer">
                            <RNButton variant="outline" className="gap-1.5 text-xs border-emerald-500 text-emerald-600 hover:bg-emerald-50">
                              <Video className="h-4 w-4" /> Google Meet
                            </RNButton>
                          </a>
                        )}
                      </RNCard>
                    ))
                  )}
                </div>
              </div>

              {/* Book Call Form */}
              <div className="lg:col-span-5">
                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 font-heading">Book Expert Consultation</h3>
                  
                  <form onSubmit={handleBookMeeting} className="space-y-4">
                    <RNInput
                      label="Session Topic"
                      name="title"
                      required
                      placeholder="e.g. GST Address Proof Query"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <RNInput
                        label="Date"
                        name="date"
                        required
                        type="date"
                      />
                      <RNInput
                        label="Time Slot"
                        name="time"
                        required
                        type="time"
                      />
                    </div>
                    <RNButton type="submit" variant="emerald" className="w-full text-xs font-bold uppercase tracking-wider">
                      Schedule Consultation
                    </RNButton>
                  </form>
                </RNCard>
              </div>
            </div>
          )}

          {/* TAB: NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="space-y-6 max-w-xl">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="text-lg font-black text-slate-900 font-heading">Notifications</h2>
                <button 
                  onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))}
                  className="text-xs font-bold text-emerald-600 hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              </div>

              <div className="space-y-4">
                {notifications.length === 0 ? (
                  <div className="py-12 px-4 text-center space-y-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                      <Bell className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-slate-900 font-heading">No Notifications Yet</h4>
                      <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-relaxed font-sans">
                        You&apos;re all caught up! Real-time alerts will appear here when activity status changes.
                      </p>
                    </div>
                  </div>
                ) : (
                  notifications.map((not) => (
                    <div 
                      key={not.id}
                      className={`p-4 rounded-xl border flex gap-3 text-xs relative ${
                        not.read 
                          ? "border-slate-200 bg-white" 
                          : "border-emerald-200 bg-emerald-50 text-slate-900 font-medium"
                      }`}
                    >
                      {!not.read && <span className="absolute top-4 right-4 h-2 w-2 rounded-full bg-emerald-500" />}
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-900">{not.title}</h4>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-sans">{not.msg}</p>
                        <span className="block text-[9px] text-slate-400 font-semibold">{not.date}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB: SUPPORT TICKETS */}
          {activeTab === "support" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Tickets list */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-lg font-black text-slate-900 font-heading">Support Desk</h2>
                  <p className="text-xs text-slate-500 mt-1">Review help queries and replies logged with managers.</p>
                </div>

                <div className="space-y-4">
                  {supportTickets.length === 0 ? (
                    <div className="py-12 px-4 text-center space-y-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                        <MessageSquare className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-xs text-slate-900 font-heading">No Support Tickets</h4>
                        <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-relaxed font-sans">
                          You do not have any open support tickets. Raise a query if you need operational assistance.
                        </p>
                      </div>
                    </div>
                  ) : (
                    supportTickets.map((tkt) => (
                      <RNCard key={tkt.id} hoverEffect={false} className="p-5 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-slate-400 font-semibold uppercase">Ticket ID: {tkt.id}</span>
                          <RNBadge variant="emerald">{tkt.status}</RNBadge>
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 font-heading">{tkt.subject}</h4>
                        <p className="text-[10px] text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-200 leading-relaxed font-sans">
                          <strong>Reply:</strong> {tkt.reply}
                        </p>
                      </RNCard>
                    ))
                  )}
                </div>
              </div>

              {/* Raise Ticket form */}
              <div className="lg:col-span-5">
                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 font-heading">Raise Support Query</h3>
                  
                  <form onSubmit={handleCreateTicket} className="space-y-4">
                    <RNInput
                      label="Subject"
                      name="subject"
                      required
                      placeholder="e.g. Document upload server error"
                    />
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Problem Details</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Explain DSC/DIN name mismatches or tax registration query logs."
                        className="w-full rounded-xl px-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 resize-none bg-white border border-slate-200"
                      />
                    </div>
                    <RNButton type="submit" variant="emerald" className="w-full text-xs font-bold uppercase tracking-wider">
                      Raise Ticket
                    </RNButton>
                  </form>

                  <div className="border-t border-slate-200 pt-4 text-center">
                    <a 
                      href="https://wa.me/919010588450" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline"
                    >
                      <PhoneCall className="h-4 w-4" /> Message on WhatsApp
                    </a>
                  </div>
                </RNCard>
              </div>
            </div>
          )}

          {/* TAB: SETTINGS */}
          {activeTab === "settings" && (
            <div className="max-w-2xl">
              <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-6">
                <div>
                  <h2 className="text-lg font-black text-slate-900 font-heading">Company Profile</h2>
                  <p className="text-xs text-slate-500 mt-1">Update your founder name, company name and contact details. Changes reflect immediately across your dashboard.</p>
                </div>

                {profileSaveState === "success" && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-700 flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    Profile updated successfully! Your dashboard now reflects the new details.
                  </div>
                )}
                {profileSaveState === "error" && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-600 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Failed to update profile. Please try again.
                  </div>
                )}

                <form onSubmit={handleUpdateProfile} className="space-y-4 border-t border-slate-200 pt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <RNInput
                      label="Founder Name"
                      required
                      placeholder="Your full name"
                      value={profileForm.displayName}
                      onChange={(e) => setProfileForm({ ...profileForm, displayName: e.target.value })}
                    />
                    <RNInput
                      label="Mobile Contact"
                      required
                      placeholder="10-digit mobile number"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    />
                  </div>

                  <RNInput
                    label="Company / Business Legal Name"
                    required
                    placeholder="e.g. Acme Technologies Private Limited"
                    value={profileForm.businessName}
                    onChange={(e) => setProfileForm({ ...profileForm, businessName: e.target.value })}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <RNSelect
                      label="State"
                      required
                      options={[
                        { value: "", label: "Choose state..." },
                        { value: "karnataka", label: "Karnataka" },
                        { value: "maharashtra", label: "Maharashtra" },
                        { value: "delhi", label: "Delhi" },
                        { value: "telangana", label: "Telangana" },
                        { value: "andhra_pradesh", label: "Andhra Pradesh" },
                        { value: "tamil_nadu", label: "Tamil Nadu" },
                        { value: "uttar_pradesh", label: "Uttar Pradesh" },
                        { value: "rajasthan", label: "Rajasthan" },
                        { value: "gujarat", label: "Gujarat" },
                        { value: "madhya_pradesh", label: "Madhya Pradesh" },
                        { value: "west_bengal", label: "West Bengal" },
                      ]}
                      value={profileForm.state}
                      onChange={(e) => setProfileForm({ ...profileForm, state: e.target.value })}
                    />

                    <RNInput
                      label="City"
                      required
                      placeholder="e.g. Bengaluru"
                      value={profileForm.city}
                      onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                    />
                  </div>

                  <div className="flex justify-end pt-4">
                    <RNButton 
                      type="submit" 
                      variant="emerald" 
                      loading={profileSaveState === "saving"}
                      className="font-bold uppercase tracking-wider text-xs md:text-sm"
                    >
                      {profileSaveState === "saving" ? "Saving…" : profileSaveState === "success" ? "Saved ✓" : "Save Changes"}
                    </RNButton>
                  </div>
                </form>
              </RNCard>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Drawer Menu Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm"
            />
            {/* Drawer */}
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 35 }}
              className="relative flex w-full max-w-xs flex-col p-6 bg-white border-r border-slate-200"
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
                <RNLogo size="sm" link={false} />
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer transition-colors bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-grow space-y-1.5">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => { setActiveTab(link.id as DashboardTab); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      activeTab === link.id
                        ? "bg-emerald-500 text-slate-950"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <link.icon className="h-4 w-4" />
                    <span>{link.label}</span>
                  </button>
                ))}
              </nav>

              <button
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
