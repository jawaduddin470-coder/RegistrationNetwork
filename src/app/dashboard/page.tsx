"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, Home, FileText, CreditCard, Calendar, 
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
  | "applications"
  | "documents"
  | "payments"
  | "appointments"
  | "compliance"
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
  const [applications, setApplications] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [complianceDates, setComplianceDates] = useState<any[]>([]);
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

    // Add success notification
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

  const handleSimulatePayment = (invoiceId: string, amount: number) => {
    // Update invoice status
    setInvoices(invoices.map(inv => inv.id === invoiceId ? { ...inv, status: "paid" } : inv));
    
    // Check if it resolves any application fees
    if (invoiceId === "inv-2") {
      setApplications(applications.map(app => app.id === "app-2" ? { ...app, status: "document_verification", feesPaid: true, progress: 30 } : app));
    }

    // Add success notification
    const newNotif = {
      id: `not-${Date.now()}`,
      type: "approval",
      title: "Payment Successful",
      msg: `Payment of ₹${amount.toLocaleString("en-IN")} received successfully. Receipt registered.`,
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
    // Profile settings completion (max 25)
    if (user?.profileCompleted) score += 25;
    
    // Verified Documents ratio (max 25)
    const verifiedDocs = documents.filter(d => d.status === "verified").length;
    const totalDocs = documents.length;
    if (totalDocs > 0) {
      score += Math.round((verifiedDocs / totalDocs) * 25);
    } else {
      score += 25;
    }

    // Paid Invoices ratio (max 25)
    const paidInvs = invoices.filter(i => i.status === "paid").length;
    const totalInvs = invoices.length;
    if (totalInvs > 0) {
      score += Math.round((paidInvs / totalInvs) * 25);
    } else {
      score += 25;
    }

    // Dynamic timeline checks (max 25)
    score += 25; // Default business stage active checks

    let rating = "Good";
    let color = "text-amber-500 border-amber-500";
    if (score >= 80) {
      rating = "Excellent";
      color = "text-emerald-500 border-emerald-500";
    } else if (score < 50) {
      rating = "Needs Attention";
      color = "text-red-500 border-red-500";
    }

    return { score, rating, color };
  };

  const health = getHealthScore();

  // Active Application Details Modal Panel
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const activeApp = applications.find(app => app.id === selectedAppId);

  if (loading || !user) {
    return (
      <div className="fixed inset-0 flex items-center justify-center" style={{ background: '#0a0f1d' }}>
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex font-sans text-slate-200" style={{ background: '#0a0f1d' }}>
      
      {/* 1. Left Sidebar - Desktop */}
      <aside
        className={`hidden lg:flex flex-col justify-between p-6 transition-all duration-300 ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
        style={{ background: '#0d1424', borderRight: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="space-y-8">
          {/* Logo / Header */}
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && <RNLogo size="sm" link={false} />}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="rounded-lg p-1.5 text-slate-500 hover:text-white cursor-pointer transition-colors"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              <ChevronLeft className={`h-4 w-4 transition-transform duration-300 ${sidebarCollapsed ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {[
              { id: "home", label: "Dashboard", icon: Home },
              { id: "my-business", label: "My Business", icon: Building2 },
              { id: "applications", label: "Applications", icon: ArrowRight },
              { id: "documents", label: "Documents Vault", icon: FileText },
              { id: "payments", label: "Payments", icon: CreditCard },
              { id: "appointments", label: "Appointments", icon: Video },
              { id: "compliance", label: "Compliance Desk", icon: CalendarRange },
              { id: "notifications", label: "Notifications", icon: Bell, badge: notifications.filter(n => !n.read).length },
              { id: "support", label: "Support Ticket", icon: MessageSquare },
              { id: "settings", label: "Settings", icon: Settings },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id as DashboardTab)}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeTab === link.id
                    ? "bg-emerald-500 text-[#0a0f1d] shadow-sm font-bold"
                    : "text-slate-500 hover:text-white"
                }`}
                style={activeTab !== link.id ? { background: 'transparent' } : {}}
                onMouseEnter={e => { if (activeTab !== link.id) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
                onMouseLeave={e => { if (activeTab !== link.id) e.currentTarget.style.background = 'transparent'; }}
              >
                <div className="flex items-center gap-3">
                  <link.icon className="h-4.5 w-4.5" />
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
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-red-400 cursor-pointer transition-all"
          style={{ background: 'transparent' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; e.currentTarget.style.color = '#f87171'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#f87171'; }}
        >
          <LogOut className="h-4.5 w-4.5" />
          {!sidebarCollapsed && <span>Sign Out</span>}
        </button>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* 2. Top Navigation Bar */}
        <header className="h-16 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8" style={{ background: 'rgba(10,15,29,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex items-center gap-4">
            {/* Mobile Hamburger menu */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-lg p-2 text-slate-400 hover:text-white cursor-pointer transition-colors" style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block">
              <span className="block text-xs text-slate-400 font-bold uppercase tracking-wider">Workspace Dashboard</span>
              <h2 className="text-sm font-bold text-white font-heading">
                Good Morning, {user.displayName}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Business health score badge */}
            <div className="flex items-center gap-2 border border-navy-100 dark:border-navy-900 rounded-xl px-3 py-1.5 bg-slate-50/50 dark:bg-navy-950/50">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Health score</span>
              <span className={`text-[10px] font-extrabold font-heading px-1.5 py-0.5 rounded-md ${
                health.score >= 80 ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40" : "bg-amber-50 text-amber-600 dark:bg-amber-950/40"
              }`}>
                {health.score}%
              </span>
            </div>

            {/* Quick action button */}
            <button 
              onClick={() => setActiveTab("documents")}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-navy-950 shadow-sm hover:bg-emerald-400 transition-premium cursor-pointer"
              aria-label="Upload document shortcut"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Tab View Container */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto space-y-8">
          
          {/* TAB 1: HOME */}
          {activeTab === "home" && (
            <div className="space-y-8">
              {/* Welcome Card & Health Score Banner Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Welcome Card */}
                <RNCard hoverEffect={false} className="md:col-span-8 p-6 md:p-8 bg-gradient-to-br from-navy-950 to-slate-900 text-white border border-slate-800 relative overflow-hidden">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[200px] w-[200px] rounded-full bg-emerald-500/5 blur-[50px] pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
                    <div>
                      <span className="block text-slate-400 text-xs mb-1">
                        Welcome, <strong className="text-white">{user.founderName || user.fullName || user.displayName || "Founder"}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-0.5 text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-2">
                        {user.businessStage || "Pre-Incorporation"} Stage
                      </span>
                      <h2 className="text-xl md:text-2xl font-black font-heading leading-tight">
                        {user.companyName || user.businessName || "Your Proposed Brand Name"}
                      </h2>
                      <p className="text-xs text-slate-400 mt-1 max-w-md">
                        Corporate Structure: <strong className="text-slate-300 uppercase">{user.businessType || "Pvt Ltd"}</strong>. All active MCA registry timelines are logged below.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button 
                        onClick={() => setActiveTab("applications")}
                        className="rounded-xl bg-emerald-500 text-navy-950 px-4 py-2 text-xs font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                      >
                        Continue Application
                      </button>
                      <button 
                        onClick={() => setActiveTab("documents")}
                        className="rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900 px-4 py-2 text-xs font-bold text-slate-200 transition-premium cursor-pointer"
                      >
                        Upload Document
                      </button>
                      <button 
                        onClick={() => setActiveTab("appointments")}
                        className="rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900 px-4 py-2 text-xs font-bold text-slate-200 transition-premium cursor-pointer"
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
                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" className="text-slate-100 dark:text-navy-900" fill="transparent" />
                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" className={health.rating === "Excellent" ? "text-emerald-500" : "text-amber-500"} fill="transparent"
                        strokeDasharray={251.2}
                        strokeDashoffset={251.2 - (251.2 * health.score) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-xl font-extrabold font-heading text-navy-950 dark:text-white">
                      {health.score}%
                    </span>
                  </div>

                  <span className="block mt-4 text-xs font-extrabold font-heading text-navy-950 dark:text-white">
                    Rating: {health.rating}
                  </span>
                  <span className="block text-[10px] text-slate-400 mt-1 max-w-[160px] leading-relaxed mx-auto">
                    Based on Document uploads and payment clearances.
                  </span>
                </RNCard>
              </div>

              {/* My Business Timeline (Clickable stages) */}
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
                      className={`p-3 rounded-xl border text-center relative overflow-hidden transition-premium ${
                        node.active 
                          ? node.done 
                            ? "border-emerald-500 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 font-bold" 
                            : "border-amber-500 bg-amber-500/5 text-amber-600 dark:text-amber-400 font-bold animate-pulse"
                          : "border-navy-100 dark:border-navy-900 text-slate-400"
                      }`}
                    >
                      <span className="block text-[9px] font-bold uppercase text-slate-400">Step {idx + 1}</span>
                      <span className="block text-xs mt-1 font-heading whitespace-nowrap">{node.title}</span>
                    </div>
                  ))}
                </div>
              </RNCard>

              {/* Applications Overview Grid */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Filings In-Progress</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {applications.length === 0 ? (
                    <div className="col-span-full py-12 px-4 text-center space-y-4 rounded-2xl" style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-emerald-400" style={{ background: 'rgba(16,185,129,0.10)', border: '1px solid rgba(16,185,129,0.20)' }}>
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-xs text-white font-heading">No Applications Yet</h4>
                        <p className="text-[10px] text-slate-400 max-w-xs mx-auto leading-relaxed">
                          You haven't initiated any corporate entity registrations. Choose a business structure to start.
                        </p>
                      </div>
                      <div className="pt-2">
                        <Link href="/services">
                          <RNButton variant="emerald" size="sm" className="font-bold uppercase tracking-wider text-[9px]">
                            Start Your First Registration
                          </RNButton>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    applications.map((app) => (
                      <RNCard key={app.id} className="p-6 flex flex-col justify-between min-h-[220px]">
                        <div className="space-y-4">
                          <div className="flex justify-between items-center gap-4">
                            <RNBadge variant={app.status === "completed" ? "emerald" : "warning"}>
                              {app.status === "document_verification" ? "Verification" : app.status === "pending_payment" ? "Fees Unpaid" : "In Progress"}
                            </RNBadge>
                            <span className="text-[10px] text-slate-400 font-bold">Est: {app.expectedDate}</span>
                          </div>
                          
                          <div>
                            <h4 className="text-base font-black text-navy-950 dark:text-white font-heading">{app.name}</h4>
                            <p className="text-xs text-slate-400 mt-1 line-clamp-2">{app.remarks}</p>
                          </div>
                        </div>

                        <div className="border-t border-slate-50 dark:border-navy-900/50 pt-4 mt-6 flex justify-between items-center">
                          <span className="text-[10px] text-slate-400 font-bold">Officer: {app.executiveName}</span>
                          <button
                            onClick={() => { setSelectedAppId(app.id); setActiveTab("applications"); }}
                            className="text-xs font-bold text-emerald-500 hover:text-emerald-600 flex items-center gap-1 cursor-pointer"
                          >
                            View Details <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </RNCard>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MY BUSINESS */}
          {activeTab === "my-business" && (
            <div className="space-y-6">
              <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-6">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Corporate Profile Registry</h2>
                  <p className="text-xs text-slate-400 mt-1">Review operational settings currently active at the Registrar desk.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-navy-900 pt-6">
                  <div className="space-y-4">
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Entity Legal Name</span>
                      <span className="block text-sm font-bold text-navy-950 dark:text-white mt-1">{user.businessName || "Not Configured"}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Business Structure</span>
                      <span className="block text-sm font-bold text-navy-950 dark:text-white mt-1 uppercase">{user.businessType || "Not Configured"}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Primary Industry</span>
                      <span className="block text-sm font-bold text-navy-950 dark:text-white mt-1 uppercase">{user.industry || "Not Configured"}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Operational Location</span>
                      <span className="block text-sm font-bold text-navy-950 dark:text-white mt-1">{user.city || "Not Configured"}, {user.state || ""}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">GST registration status</span>
                      <span className="block text-sm font-bold text-navy-950 dark:text-white mt-1 uppercase">{user.gstStatus || "Unregistered"}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Company Stage</span>
                      <span className="block text-sm font-bold text-navy-950 dark:text-white mt-1 uppercase">{user.businessStage || "Idea"}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-navy-900 flex justify-end">
                  <button 
                    onClick={() => setActiveTab("settings")}
                    className="rounded-xl border border-navy-200 px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 transition-premium cursor-pointer"
                  >
                    Edit Business Profile
                  </button>
                </div>
              </RNCard>
            </div>
          )}

          {/* TAB 3: APPLICATIONS DETAILS */}
          {activeTab === "applications" && (
            <div className="space-y-6">
              {applications.length === 0 ? (
                <div className="py-16 px-4 text-center space-y-4 rounded-2xl" style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-emerald-400" style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}>
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-navy-950 dark:text-white font-heading">No Applications Found</h4>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                      You haven't initiated any entity registration applications. Choose a structure to start.
                    </p>
                  </div>
                  <div className="pt-2">
                    <Link href="/services">
                      <RNButton variant="emerald" size="sm" className="font-bold uppercase tracking-wider text-[10px]">
                        Start Your First Registration
                      </RNButton>
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {/* Application Selector tab header */}
                  <div className="flex gap-4 border-b border-navy-100 dark:border-navy-900 pb-3">
                    {applications.map(app => (
                      <button
                        key={app.id}
                        onClick={() => setSelectedAppId(app.id === selectedAppId ? null : app.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          selectedAppId === app.id
                            ? "bg-emerald-500 text-[#0a0f1d]"
                            : "text-slate-400 hover:text-white"
                        }`}
                        style={selectedAppId !== app.id ? { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' } : {}}
                      >
                        {app.name.split(" ")[0]} details
                      </button>
                    ))}
                  </div>

                  {activeApp ? (
                    <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-8">
                      {/* Headline */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                        <div>
                          <RNBadge variant={activeApp.status === "completed" ? "emerald" : "warning"}>{activeApp.status}</RNBadge>
                          <h2 className="text-lg md:text-xl font-black text-white font-heading mt-2">{activeApp.name}</h2>
                        </div>
                        <div className="text-left sm:text-right">
                          <span className="block text-[10px] text-slate-400 font-bold uppercase">Expected Approval</span>
                          <span className="block text-sm font-bold text-white mt-0.5">{activeApp.expectedDate}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                        {/* Left Pane - Timeline & Officer */}
                        <div className="md:col-span-8 space-y-6">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Step Timeline Tracking</h4>
                          <div className="space-y-4 border-l border-navy-100 dark:border-navy-900 pl-4 ml-2">
                            {activeApp.history.map((step: any, idx: number) => (
                              <div key={idx} className="relative">
                                <span className={`absolute -left-[22px] top-1 h-3 w-3 rounded-full border-2 ${
                                  step.status === "completed" 
                                    ? "bg-emerald-500 border-emerald-500" 
                                    : "bg-slate-800 border-slate-700"
                                }`} />
                                <div>
                                  <span className="block text-xs font-bold text-white">{step.label}</span>
                                  <span className="block text-[10px] text-slate-400">{step.date}</span>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Pay invoice check */}
                          {!activeApp.feesPaid && (
                            <div className="rounded-xl border border-amber-200 bg-amber-50/10 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                              <div className="flex gap-2 items-start">
                                <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                                <div>
                                  <span className="block text-xs font-bold text-navy-950 dark:text-white">Payment Required</span>
                                  <p className="text-[10px] text-slate-400 mt-0.5">Please pay the pending government portal fee to file documents.</p>
                                </div>
                              </div>
                              <button
                                onClick={() => handleSimulatePayment("inv-2", 1999)}
                                className="rounded-lg bg-amber-500 text-navy-950 px-3.5 py-1.5 text-xs font-bold hover:bg-amber-400 transition-premium cursor-pointer"
                              >
                                Pay ₹1,999 Now
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Right Pane - Case Officer & Remarks */}
                        <div className="md:col-span-4 space-y-6">
                          <div className="p-4 rounded-xl border border-navy-100 dark:border-navy-900 bg-slate-50/50 dark:bg-navy-950/40">
                            <span className="block text-[10px] font-bold text-slate-400 uppercase">Assigned Executive</span>
                            <span className="block text-xs font-bold text-navy-950 dark:text-white mt-2">{activeApp.executiveName}</span>
                            <a href={`mailto:${activeApp.executiveEmail}`} className="block text-[10px] text-emerald-500 mt-0.5 hover:underline">
                              {activeApp.executiveEmail}
                            </a>
                          </div>

                          <div className="p-4 rounded-xl border border-navy-100 dark:border-navy-900 bg-slate-50/50 dark:bg-navy-950/40 space-y-2">
                            <span className="block text-[10px] font-bold text-slate-400 uppercase">MCA Registrar Remarks</span>
                            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{activeApp.remarks}</p>
                          </div>
                        </div>
                      </div>
                    </RNCard>
                  ) : (
                    <div className="text-center py-16 border border-dashed border-navy-100 rounded-xl">
                      <FileText className="h-8 w-8 text-slate-300 mx-auto mb-3" />
                      <p className="text-xs text-slate-400">Select an application tab above to inspect timeline tracking details.</p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* TAB 4: DOCUMENTS CENTER */}
          {activeTab === "documents" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Secure Vault</h2>
                  <p className="text-xs text-slate-400 mt-1">Upload scanned identity files required by MCA registrars.</p>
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
                  <div className="col-span-full py-12 px-4 text-center space-y-4 rounded-2xl" style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-emerald-400" style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}>
                      <Upload className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-navy-950 dark:text-white font-heading font-heading">No Documents Uploaded</h4>
                      <p className="text-[10px] text-slate-400 max-w-xs mx-auto leading-relaxed font-sans">
                        Upload identity records (PAN, Aadhaar) or business address deeds to initiate verification workflows.
                      </p>
                    </div>
                  </div>
                ) : (
                  documents.map((doc) => (
                    <RNCard key={doc.id} className="p-5 flex flex-col justify-between min-h-[140px]">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start gap-4">
                          <span className="inline-flex rounded-lg bg-slate-50 text-slate-400 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                            {doc.category}
                          </span>
                          <RNBadge variant={doc.status === "verified" ? "emerald" : doc.status === "rejected" ? "error" : "neutral"}>
                            {doc.status}
                          </RNBadge>
                        </div>
                        
                        <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading truncate">{doc.name}</h4>
                      </div>

                      <div className="border-t border-slate-50 dark:border-navy-900/50 pt-3 mt-4 flex justify-between items-center text-[10px] text-slate-400">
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

          {/* TAB 5: PAYMENTS */}
          {activeTab === "payments" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Filing Invoices</h2>
                <p className="text-xs text-slate-400 mt-1">Pay government fee duties and track setup invoices.</p>
              </div>

              {/* Invoices list */}
              <div className="space-y-4">
                {invoices.length === 0 ? (
                  <div className="py-12 px-4 text-center space-y-4 rounded-2xl" style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-emerald-400" style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}>
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-navy-950 dark:text-white font-heading font-heading">No Payments Outstanding</h4>
                      <p className="text-[10px] text-slate-400 max-w-xs mx-auto leading-relaxed font-sans">
                        All statutory fees and professional bills have been cleared. Outstanding invoices will show here.
                      </p>
                    </div>
                  </div>
                ) : (
                  invoices.map((inv) => (
                    <RNCard key={inv.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{inv.item}</h4>
                        <div className="flex gap-4 text-[10px] text-slate-400">
                          <span>Date: {inv.date}</span>
                          <span>ID: {inv.id}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <span className="text-sm font-extrabold text-navy-950 dark:text-white font-heading">
                          ₹{inv.amount.toLocaleString("en-IN")}
                        </span>
                        {inv.status === "paid" ? (
                          <RNBadge variant="emerald">Success</RNBadge>
                        ) : (
                          <button
                            onClick={() => handleSimulatePayment(inv.id, inv.amount)}
                            className="rounded-lg bg-emerald-500 text-navy-950 px-4 py-2 text-xs font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                          >
                            Pay Now
                          </button>
                        )}
                      </div>
                    </RNCard>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 6: APPOINTMENTS */}
          {activeTab === "appointments" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Upcoming / History */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Consultations</h2>
                  <p className="text-xs text-slate-400 mt-1">Upcoming calls and meeting links with legal specialists.</p>
                </div>

                <div className="space-y-4">
                  {appointments.length === 0 ? (
                    <div className="py-12 px-4 text-center space-y-4 rounded-2xl" style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-emerald-400" style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}>
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-xs text-navy-950 dark:text-white font-heading font-heading">No Meetings Scheduled</h4>
                        <p className="text-[10px] text-slate-400 max-w-xs mx-auto leading-relaxed font-sans">
                          You do not have any upcoming video or phone call consultations scheduled. Use the form to book one.
                        </p>
                      </div>
                    </div>
                  ) : (
                    appointments.map((apt) => (
                      <RNCard key={apt.id} hoverEffect={false} className="p-5 flex justify-between items-center">
                        <div className="space-y-2">
                          <div className="flex gap-2 items-center">
                            <RNBadge variant={apt.status === "upcoming" ? "emerald" : "neutral"}>{apt.status}</RNBadge>
                            <span className="text-[10px] text-slate-400 font-bold">{apt.date} at {apt.time}</span>
                          </div>
                          <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{apt.title}</h4>
                        </div>

                        {apt.status === "upcoming" && apt.link && (
                          <a href={apt.link} target="_blank" rel="noopener noreferrer">
                            <RNButton variant="outline" className="gap-1.5 text-xs border-emerald-500 text-emerald-500 hover:bg-emerald-50">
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
                  <h3 className="font-bold text-sm text-navy-950 dark:text-white font-heading">Book Expert Consultation</h3>
                  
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

          {/* TAB 7: COMPLIANCE CALENDAR */}
          {activeTab === "compliance" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Compliance Desk</h2>
                <p className="text-xs text-slate-400 mt-1">Calendar tracking of ROC, GSTR, and statutory filing tax dates.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {complianceDates.map((cmp) => (
                  <RNCard key={cmp.id} className="p-6 flex flex-col justify-between min-h-[160px]">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <RNBadge variant="warning">Filing deadline</RNBadge>
                        <span className="text-[10px] text-slate-400 font-bold">{cmp.date}</span>
                      </div>
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{cmp.title}</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{cmp.desc}</p>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="space-y-6 max-w-xl">
              <div className="flex items-center justify-between border-b border-navy-100 dark:border-navy-900 pb-3">
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Notifications</h2>
                <button 
                  onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))}
                  className="text-xs font-bold text-emerald-500 hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              </div>

              <div className="space-y-4">
                {notifications.length === 0 ? (
                  <div className="py-12 px-4 text-center space-y-4 rounded-2xl" style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-emerald-400" style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}>
                      <Bell className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-navy-950 dark:text-white font-heading">No Notifications Yet</h4>
                      <p className="text-[10px] text-slate-400 max-w-xs mx-auto leading-relaxed font-sans">
                        You're all caught up! Real-time alerts and activity logs will appear here when applications status changes.
                      </p>
                    </div>
                  </div>
                ) : (
                  notifications.map((not) => (
                    <div 
                      key={not.id}
                      className={`p-4 rounded-xl border flex gap-3 text-xs relative ${
                        not.read 
                          ? "border-navy-50 bg-white/50 dark:border-navy-900 dark:bg-navy-950/20" 
                          : "border-emerald-500/20 bg-emerald-500/5 text-navy-950 dark:text-white font-medium"
                      }`}
                    >
                      {!not.read && <span className="absolute top-4 right-4 h-2 w-2 rounded-full bg-emerald-500" />}
                      <div className="space-y-1">
                        <h4 className="font-bold text-navy-950 dark:text-white">{not.title}</h4>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{not.msg}</p>
                        <span className="block text-[9px] text-slate-500 font-semibold">{not.date}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 9: SUPPORT TICKETS */}
          {activeTab === "support" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Tickets list */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Support Desk</h2>
                  <p className="text-xs text-slate-400 mt-1">Review help queries and replies logged with managers.</p>
                </div>

                <div className="space-y-4">
                  {supportTickets.length === 0 ? (
                    <div className="py-12 px-4 text-center space-y-4 rounded-2xl" style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-emerald-400" style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}>
                        <MessageSquare className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-xs text-navy-950 dark:text-white font-heading font-heading">No Support Tickets</h4>
                        <p className="text-[10px] text-slate-400 max-w-xs mx-auto leading-relaxed font-sans">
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
                        <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{tkt.subject}</h4>
                        <p className="text-[10px] text-slate-400 bg-slate-50/50 dark:bg-navy-950/40 p-3 rounded-lg border border-navy-50 dark:border-navy-900 leading-relaxed font-sans">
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
                  <h3 className="font-bold text-sm text-navy-950 dark:text-white font-heading">Raise Support Query</h3>
                  
                  <form onSubmit={handleCreateTicket} className="space-y-4">
                    <RNInput
                      label="Subject"
                      name="subject"
                      required
                      placeholder="e.g. Document upload server error"
                    />
                    <div>
                      <label className="block text-xs font-semibold text-navy-800 dark:text-navy-200 mb-1.5">Problem Details</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Explain DSC/DIN name mismatches or tax registration query logs."
                        className="w-full rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none resize-none"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                      />
                    </div>
                    <RNButton type="submit" variant="emerald" className="w-full text-xs font-bold uppercase tracking-wider">
                      Raise Ticket
                    </RNButton>
                  </form>

                  <div className="border-t border-slate-100 dark:border-navy-900 pt-4 text-center">
                    <a 
                      href="https://wa.me/919876501234" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-500 hover:underline"
                    >
                      <PhoneCall className="h-4 w-4" /> Message on WhatsApp
                    </a>
                  </div>
                </RNCard>
              </div>
            </div>
          )}

          {/* TAB 10: SETTINGS */}
          {activeTab === "settings" && (
            <div className="max-w-2xl">
              <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-6">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Company Profile</h2>
                  <p className="text-xs text-slate-400 mt-1">Update your founder name, company name and contact details. Changes reflect immediately across your dashboard.</p>
                </div>

                {profileSaveState === "success" && (
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    Profile updated successfully! Your dashboard now reflects the new details.
                  </div>
                )}
                {profileSaveState === "error" && (
                  <div className="rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 px-4 py-3 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Failed to update profile. Please try again.
                  </div>
                )}

                <form onSubmit={handleUpdateProfile} className="space-y-4 border-t border-slate-100 dark:border-navy-900 pt-6">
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
              className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm"
            />
            {/* Drawer */}
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 35 }}
              className="relative flex w-full max-w-xs flex-col p-6"
              style={{ background: '#0d1424', borderRight: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div className="flex items-center justify-between pb-4 mb-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <RNLogo size="sm" link={false} />
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:text-white cursor-pointer transition-colors"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-grow space-y-1.5">
                {[
                  { id: "home", label: "Dashboard", icon: Home },
                  { id: "my-business", label: "My Business", icon: Building2 },
                  { id: "applications", label: "Applications", icon: ArrowRight },
                  { id: "documents", label: "Documents Vault", icon: FileText },
                  { id: "payments", label: "Payments", icon: CreditCard },
                  { id: "appointments", label: "Appointments", icon: Video },
                  { id: "compliance", label: "Compliance Desk", icon: CalendarRange },
                  { id: "notifications", label: "Notifications", icon: Bell },
                  { id: "support", label: "Support Ticket", icon: MessageSquare },
                  { id: "settings", label: "Settings", icon: Settings },
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => { setActiveTab(link.id as DashboardTab); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-premium cursor-pointer ${
                      activeTab === link.id
                        ? "bg-emerald-500 text-navy-950"
                        : "text-slate-500 hover:bg-slate-50 hover:text-navy-950 dark:text-slate-400 dark:hover:bg-navy-900"
                    }`}
                  >
                    <link.icon className="h-4.5 w-4.5" />
                    <span>{link.label}</span>
                  </button>
                ))}
              </nav>

              <button
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-red-500 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="h-4.5 w-4.5" />
                <span>Sign Out</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
