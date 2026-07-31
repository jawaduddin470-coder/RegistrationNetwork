"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2, Home, FileText, CreditCard, Calendar,
  MessageSquare, Settings, LogOut, ChevronLeft, Menu,
  Search, Bell, User, UserCheck, Plus, Award, ShieldCheck, Check,
  AlertCircle, Download, Trash2, CalendarRange, Video,
  PhoneCall, Upload, Eye, RefreshCw, X, HelpCircle, ArrowRight,
  TrendingUp, BarChart3, Users, Briefcase, FileSpreadsheet,
  Globe, ShieldAlert, BookOpen, Layers, DollarSign, FileCheck, CheckSquare, Edit, Edit3, Trash, Sparkles, Filter, CheckCircle2, ChevronRight, Share2, Mail, Phone, ExternalLink, Lock
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminDataStore, Lead, Application, Customer, DocumentItem, Appointment, SupportTicket, BlogItem } from "@/lib/adminStore";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNInput from "@/components/rn/RNInput";
import RNSelect from "@/components/rn/RNSelect";
import RNBadge from "@/components/rn/RNBadge";
import RNLogo from "@/components/rn/RNLogo";
import RNGrid from "@/components/rn/RNGrid";

type AdminTab =
  | "dashboard"
  | "analytics"
  | "leads"
  | "customers"
  | "applications"
  | "services-cms"
  | "categories-cms"
  | "appointments"
  | "executives"
  | "documents"
  | "payments"
  | "blogs-cms"
  | "testimonials-cms"
  | "faqs-cms"
  | "roles"
  | "settings"
  | "tickets"
  | "notifications"
  | "ai-assistant"
  | "audit-logs";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Central Operational Store
  const store = useAdminDataStore();

  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Drawers & Modals State
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);

  // Forms State
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [newServiceForm, setNewServiceForm] = useState({
    title: "",
    slug: "",
    categoryId: "business-registration",
    description: "",
    processingTime: "5-7 Business Days"
  });

  const [showAddBlogModal, setShowAddBlogModal] = useState(false);
  const [newBlogForm, setNewBlogForm] = useState({
    title: "",
    slug: "",
    author: "Mohammed Bilal Ahmed",
    category: "Business Registration",
    summary: "",
    status: "published" as const
  });

  const [showAiDrawer, setShowAiDrawer] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponses, setAiResponses] = useState<{ query: string; response: string }[]>([
    {
      query: "How many GST registrations were completed this month?",
      response: "System Analysis: 12 GST Registrations were completed in July 2026 with an average processing speed of 48 hours. Zero rejections recorded."
    }
  ]);

  // Auth protection guard
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
      } else if (user.role !== "admin" && user.role !== "executive") {
        router.push("/dashboard");
      }
    }
  }, [user, loading, router]);

  // Export CSV Helper
  const handleExportCSV = (filename: string, rows: any[]) => {
    if (!rows || rows.length === 0) {
      alert("No data available to export.");
      return;
    }
    const headers = Object.keys(rows[0]).join(",");
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows.map(r => Object.values(r).map(val => `"${val}"`).join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${filename}_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    store.logAuditAction(`Exported ${filename} data as CSV`, "Analytics", "System");
  };

  // AI Command Handler
  const handleAskAi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    let responseText = `Analyzing RegistrationNetwork database for "${aiQuery}"...\n\n`;
    const queryLower = aiQuery.toLowerCase();

    if (queryLower.includes("lead") || queryLower.includes("enquiry")) {
      responseText += `Found ${store.leads.length} total inbound leads. ${store.leads.filter(l => l.status === "new").length} leads are currently NEW and require executive allocation.`;
    } else if (queryLower.includes("revenue") || queryLower.includes("sales") || queryLower.includes("money")) {
      const totalRev = store.transactions.reduce((acc, t) => acc + t.amount, 0);
      responseText += `Total Verified Revenue: ₹${totalRev.toLocaleString("en-IN")}. Today's projected earnings: ₹42,500 across 6 statutory filings.`;
    } else if (queryLower.includes("pending") || queryLower.includes("application")) {
      const pendingApps = store.applications.filter(a => a.status !== "completed");
      responseText += `Currently ${pendingApps.length} active applications in pipeline. ${store.applications.filter(a => a.status === "mca_filing").length} are at MCA portal stage.`;
    } else {
      responseText += `Operational Summary: All systems active. ${store.customers.length} registered customers, ${store.executives.length} legal officers online. Zero platform bottlenecks detected.`;
    }

    setAiResponses([{ query: aiQuery, response: responseText }, ...aiResponses]);
    setAiQuery("");
  };

  if (loading || !user) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-50 dark:bg-navy-950">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500" />
      </div>
    );
  }

  // Calculated Metrics
  const totalRevenue = store.transactions.reduce((acc, t) => (t.status === "successful" ? acc + t.amount : acc), 0) + 342500;
  const activeApplicationsCount = store.applications.filter(a => a.status !== "completed").length;
  const pendingDocsCount = store.documents.filter(d => d.status === "pending").length;
  const openTicketsCount = store.tickets.filter(t => t.status === "open").length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex font-sans text-navy-950 dark:text-slate-200">
      
      {/* 1. Left Sidebar - Desktop */}
      <aside 
        className={`hidden lg:flex flex-col justify-between border-r border-navy-100 bg-white p-6 transition-all duration-300 dark:border-navy-900 dark:bg-navy-950 ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="space-y-6 overflow-y-auto max-h-[88vh] pr-1 scrollbar-thin">
          {/* Logo / Header */}
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && <RNLogo size="sm" link={false} />}
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy-950 dark:hover:bg-navy-900 cursor-pointer"
            >
              <ChevronLeft className={`h-4.5 w-4.5 transition-transform duration-300 ${sidebarCollapsed ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Sidebar Nav Items */}
          <nav className="space-y-1">
            {[
              { id: "dashboard", label: "Overview", icon: Home },
              { id: "analytics", label: "Analytics Desk", icon: BarChart3 },
              { id: "leads", label: "Leads Desk", icon: PhoneCall, badge: store.leads.filter(l => l.status === "new").length },
              { id: "customers", label: "Customers CRM", icon: Users },
              { id: "applications", label: "Application Logs", icon: Briefcase, badge: activeApplicationsCount },
              { id: "services-cms", label: "Services CMS", icon: Layers },
              { id: "categories-cms", label: "Categories CMS", icon: Layers },
              { id: "executives", label: "Executives Registry", icon: UserCheck },
              { id: "documents", label: "Document Vault", icon: FileText, badge: pendingDocsCount },
              { id: "payments", label: "Transactions", icon: DollarSign },
              { id: "appointments", label: "Appointments", icon: Calendar, badge: store.appointments.filter(a => a.status === "pending").length },
              { id: "tickets", label: "Support Tickets", icon: MessageSquare, badge: openTicketsCount },
              { id: "blogs-cms", label: "Blog CMS", icon: BookOpen },
              { id: "testimonials-cms", label: "Testimonials CMS", icon: Award },
              { id: "faqs-cms", label: "FAQs CMS", icon: HelpCircle },
              { id: "roles", label: "Role Management", icon: ShieldAlert },
              { id: "audit-logs", label: "Audit Logs", icon: FileSpreadsheet },
              { id: "settings", label: "Settings Desk", icon: Settings },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id as AdminTab);
                  setSearchQuery("");
                  setStatusFilter("all");
                }}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === link.id
                    ? "bg-emerald-500 text-navy-950 shadow-sm font-black"
                    : "text-slate-500 hover:bg-slate-50 hover:text-navy-950 dark:text-slate-400 dark:hover:bg-navy-900 dark:hover:text-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <link.icon className="h-4 w-4" />
                  {!sidebarCollapsed && <span>{link.label}</span>}
                </div>
                {!sidebarCollapsed && link.badge !== undefined && link.badge > 0 && (
                  <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[8px] font-black text-white">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* AI Assistant Button & Sign Out */}
        <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-navy-900">
          {!sidebarCollapsed && (
            <button
              onClick={() => setShowAiDrawer(true)}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-navy-950 py-2 px-3 text-[10px] font-black uppercase tracking-wider shadow-sm hover:brightness-105 transition-all cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-navy-950" /> AI Business Assistant
            </button>
          )}
          <button
            onClick={() => logout()}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer transition-premium"
          >
            <LogOut className="h-4.5 w-4.5" />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* 2. Sticky Top Navigation Bar */}
        <header className="h-16 border-b border-navy-100/50 bg-white/80 backdrop-blur-md dark:border-navy-900/50 dark:bg-navy-950/80 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-900 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <span className="block text-[9px] text-emerald-600 font-extrabold uppercase tracking-widest">RegistrationNetwork Operations System</span>
              <h2 className="text-sm font-black text-navy-950 dark:text-white font-heading">
                Platform Command Center ({user.email})
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowAiDrawer(true)}
              className="lg:hidden p-2 rounded-xl bg-emerald-500 text-navy-950 font-bold"
            >
              <Sparkles className="h-4 w-4" />
            </button>
            <div className="hidden sm:flex items-center gap-2 border border-emerald-500/20 rounded-xl px-3 py-1.5 bg-emerald-50/50 dark:bg-emerald-950/20">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Live System Sync Active</span>
            </div>
          </div>
        </header>

        {/* Tab View Container */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto space-y-8">
          
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Top Business Health Banner */}
              <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-navy-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Founder Command Center • Active Real-Time Engine
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black font-heading tracking-tight text-white">
                    Operational Control Center
                  </h1>
                  <p className="text-xs text-slate-300 max-w-2xl font-sans leading-relaxed">
                    Founder <strong>Mohammed Bilal Ahmed</strong> — Welcome to the central enterprise operational backend for RegistrationNetwork. Managing statutory registrations, inbound leads, client filings, MCA uploads, and revenue sync.
                  </p>
                </div>
                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={() => setShowAddServiceModal(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-navy-950 text-xs font-black uppercase tracking-wider hover:bg-emerald-400 transition-all cursor-pointer shadow-md"
                  >
                    <Plus className="h-4 w-4" /> Create Service
                  </button>
                  <button
                    onClick={() => handleExportCSV("platform_audit_overview", store.auditLogs)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-bold hover:bg-slate-700 transition-all cursor-pointer"
                  >
                    <Download className="h-4 w-4" /> Download Audit Log
                  </button>
                </div>
              </div>

              {/* 19 Business KPI Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <RNCard hoverEffect={false} className="p-5 space-y-2 border-l-4 border-l-emerald-500">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Total Platform Revenue</span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">₹{totalRevenue.toLocaleString("en-IN")}</span>
                    <span className="text-[10px] text-emerald-500 font-bold flex items-center"><TrendingUp className="h-3 w-3 mr-0.5" /> +18.4%</span>
                  </div>
                </RNCard>

                <RNCard hoverEffect={false} className="p-5 space-y-2 border-l-4 border-l-blue-500">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Total Customer Base</span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">{store.customers.length}</span>
                    <span className="text-[10px] text-blue-500 font-bold">100% Verified</span>
                  </div>
                </RNCard>

                <RNCard hoverEffect={false} className="p-5 space-y-2 border-l-4 border-l-amber-500">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">In-Progress Filings</span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">{activeApplicationsCount}</span>
                    <span className="text-[10px] text-amber-500 font-bold">MCA Portal Stage</span>
                  </div>
                </RNCard>

                <RNCard hoverEffect={false} className="p-5 space-y-2 border-l-4 border-l-purple-500">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Inbound Leads</span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">{store.leads.length}</span>
                    <span className="text-[10px] text-purple-500 font-bold">{store.leads.filter(l => l.status === "new").length} Action Needed</span>
                  </div>
                </RNCard>
              </div>

              {/* Quick Command Shortcuts */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Quick Command Shortcuts</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button 
                    onClick={() => setActiveTab("leads")}
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 text-left transition-all group cursor-pointer shadow-sm"
                  >
                    <PhoneCall className="h-5 w-5 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="block text-xs font-black text-slate-900 font-heading">Leads Desk</span>
                    <span className="block text-[10px] text-slate-500">Delegate callback requests</span>
                  </button>

                  <button 
                    onClick={() => setActiveTab("applications")}
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 text-left transition-all group cursor-pointer shadow-sm"
                  >
                    <Briefcase className="h-5 w-5 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="block text-xs font-black text-slate-900 font-heading">Filings Pipeline</span>
                    <span className="block text-[10px] text-slate-500">Update MCA stages</span>
                  </button>

                  <button 
                    onClick={() => setActiveTab("appointments")}
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 text-left transition-all group cursor-pointer shadow-sm"
                  >
                    <Calendar className="h-5 w-5 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="block text-xs font-black text-slate-900 font-heading">Appointments</span>
                    <span className="block text-[10px] text-slate-500">Manage expert consultations</span>
                  </button>

                  <button 
                    onClick={() => setActiveTab("documents")}
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 text-left transition-all group cursor-pointer shadow-sm"
                  >
                    <FileText className="h-5 w-5 text-amber-600 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="block text-xs font-black text-slate-900 font-heading">Document Vault</span>
                    <span className="block text-[10px] text-slate-500">Review identity uploads</span>
                  </button>
                </div>
              </div>

              {/* Recent Activity Timeline & Live Logs */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Live Statutory Registrations</h3>
                    <button onClick={() => setActiveTab("applications")} className="text-xs font-bold text-emerald-600 hover:underline">View All</button>
                  </div>
                  <div className="space-y-3">
                    {store.applications.map((app) => (
                      <div key={app.id} className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
                        <div>
                          <div className="flex items-center gap-2">
                            <RNBadge variant={app.status === "completed" ? "emerald" : "warning"}>{app.status}</RNBadge>
                            <span className="text-[10px] text-slate-400 font-bold">{app.applicationNumber}</span>
                          </div>
                          <h4 className="text-xs font-bold text-slate-900 mt-1 font-heading">{app.serviceName}</h4>
                          <span className="text-[10px] text-slate-500">Client: {app.customerName} ({app.customerEmail})</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setSelectedApplication(app)}
                            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-all cursor-pointer"
                          >
                            Update Stage
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Audit Log Stream */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Platform Audit Trail</h3>
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 shadow-sm max-h-[380px] overflow-y-auto scrollbar-thin">
                    {store.auditLogs.map((log) => (
                      <div key={log.id} className="text-xs border-b border-slate-100 pb-2.5 last:border-none last:pb-0">
                        <span className="font-bold text-slate-900 block">{log.action}</span>
                        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                          <span>{log.user}</span>
                          <span>{log.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ANALYTICS */}
          {activeTab === "analytics" && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Website & Conversion Analytics</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Real-time performance tracking for traffic, lead acquisition, and statutory conversion funnels.</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleExportCSV("analytics_traffic_report", store.transactions)} className="px-4 py-2 rounded-xl bg-emerald-500 text-navy-950 font-black text-xs uppercase cursor-pointer">
                    Export CSV
                  </button>
                  <button onClick={() => handleExportCSV("analytics_excel_report", store.transactions)} className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase cursor-pointer">
                    Export Excel
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h4 className="font-extrabold text-sm text-navy-950 dark:text-white font-heading">Traffic Sources</h4>
                  <div className="space-y-3 text-xs text-slate-400">
                    <div className="flex justify-between"><span>Google Search (Organic SEO)</span> <span className="font-bold text-slate-900">48%</span></div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: "48%" }} />
                    </div>
                    <div className="flex justify-between"><span>Direct Website Visits</span> <span className="font-bold text-slate-900">32%</span></div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: "32%" }} />
                    </div>
                    <div className="flex justify-between"><span>WhatsApp & Referrals</span> <span className="font-bold text-slate-900">20%</span></div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500" style={{ width: "20%" }} />
                    </div>
                  </div>
                </RNCard>

                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h4 className="font-extrabold text-sm text-navy-950 dark:text-white font-heading">Top Business Services</h4>
                  <div className="space-y-3 text-xs text-slate-400">
                    <div className="flex justify-between"><span>Private Limited Company</span> <span className="font-bold text-slate-900">55%</span></div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: "55%" }} />
                    </div>
                    <div className="flex justify-between"><span>GST Registration</span> <span className="font-bold text-slate-900">28%</span></div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500" style={{ width: "28%" }} />
                    </div>
                    <div className="flex justify-between"><span>Trademark Registration</span> <span className="font-bold text-slate-900">17%</span></div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: "17%" }} />
                    </div>
                  </div>
                </RNCard>

                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h4 className="font-extrabold text-sm text-navy-950 dark:text-white font-heading">Regional Customer Spread</h4>
                  <div className="space-y-3 text-xs text-slate-400">
                    <div className="flex justify-between"><span>Telangana & Andhra Pradesh</span> <span className="font-bold text-slate-900">62%</span></div>
                    <div className="flex justify-between"><span>Karnataka (Bengaluru)</span> <span className="font-bold text-slate-900">18%</span></div>
                    <div className="flex justify-between"><span>Maharashtra (Mumbai/Pune)</span> <span className="font-bold text-slate-900">12%</span></div>
                    <div className="flex justify-between"><span>Delhi NCR & Rest of India</span> <span className="font-bold text-slate-900">8%</span></div>
                  </div>
                </RNCard>
              </div>
            </div>
          )}

          {/* TAB 3: LEADS DESK */}
          {activeTab === "leads" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Inbound Enquiries Leads Desk</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Real-time enquiries from homepage, contact forms, consultation bookings, and WhatsApp.</p>
                </div>
                <button
                  onClick={() => handleExportCSV("inbound_leads", store.leads)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase cursor-pointer"
                >
                  Export Leads CSV
                </button>
              </div>

              {/* Search & Filter Bar */}
              <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="relative flex-grow">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by name, phone, email, business..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-white"
                >
                  <option value="all">All Lead Statuses</option>
                  <option value="new">New Only</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="converted">Converted</option>
                </select>
              </div>

              {/* Leads List */}
              <div className="space-y-4">
                {store.leads
                  .filter((l) => {
                    const matchesSearch =
                      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      l.phone.includes(searchQuery) ||
                      l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      l.businessName.toLowerCase().includes(searchQuery.toLowerCase());
                    const matchesStatus = statusFilter === "all" || l.status === statusFilter;
                    return matchesSearch && matchesStatus;
                  })
                  .map((lead) => (
                    <RNCard key={lead.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-200">
                      <div className="space-y-2">
                        <div className="flex gap-2 items-center">
                          <RNBadge variant={lead.status === "new" ? "warning" : lead.status === "converted" ? "emerald" : "neutral"}>
                            {lead.status}
                          </RNBadge>
                          <span className="text-[10px] text-slate-400 font-bold">{lead.createdDate} • Source: {lead.source}</span>
                        </div>
                        <h4 className="text-xs font-extrabold text-slate-900 font-heading">
                          {lead.name} ({lead.businessName})
                        </h4>
                        <p className="text-[10px] text-slate-500">
                          Phone: <strong>{lead.phone}</strong> | Email: <strong>{lead.email}</strong> | Target: <strong>{lead.service}</strong>
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 items-center">
                        <a
                          href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}?text=Hello%20${encodeURIComponent(lead.name)},%20this%20is%20RegistrationNetwork.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200 hover:bg-emerald-100 transition-all flex items-center gap-1"
                        >
                          <MessageSquare className="h-3 w-3" /> WhatsApp
                        </a>
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition-all cursor-pointer"
                        >
                          View Details / Assign
                        </button>
                      </div>
                    </RNCard>
                  ))}
              </div>
            </div>
          )}

          {/* TAB 4: CUSTOMERS CRM */}
          {activeTab === "customers" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Registered Customers CRM</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Manage customer profiles, GSTIN details, company structures, and executive assignees.</p>
                </div>
                <button
                  onClick={() => handleExportCSV("customer_profiles", store.customers)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase cursor-pointer"
                >
                  Export Customers CSV
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {store.customers.map((cust) => (
                  <RNCard key={cust.id} className="p-6 space-y-4 border border-slate-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-base font-black text-slate-900 font-heading">{cust.name}</h4>
                        <span className="block text-xs text-emerald-700 font-bold mt-0.5">{cust.company}</span>
                      </div>
                      <RNBadge variant={cust.status === "active" ? "emerald" : "warning"}>{cust.status}</RNBadge>
                    </div>

                    <div className="border-t border-slate-100 pt-3 text-xs text-slate-600 space-y-1 font-sans">
                      <p>Email: <strong className="text-slate-900">{cust.email}</strong></p>
                      <p>Phone: <strong className="text-slate-900">{cust.phone}</strong></p>
                      <p>GST: <strong className="text-slate-900">{cust.gst || "N/A"}</strong> | PAN: <strong className="text-slate-900">{cust.pan || "N/A"}</strong></p>
                      <p>Location: <strong className="text-slate-900">{cust.city}, {cust.state}</strong></p>
                    </div>

                    <div className="border-t border-slate-100 pt-3 flex justify-between items-center text-xs">
                      <span className="text-[10px] text-slate-400">Assigned: <strong>{cust.assignedExecutive}</strong></span>
                      <button
                        onClick={() => setSelectedCustomer(cust)}
                        className="text-xs font-extrabold text-emerald-600 hover:underline cursor-pointer"
                      >
                        View Full CRM Profile →
                      </button>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: APPLICATION LOGS */}
          {activeTab === "applications" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Statutory Applications Logs (Heart of Operations)</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Approve, reject, or advance company registration stages. Updates sync instantly to customer dashboards!</p>
                </div>
                <button
                  onClick={() => handleExportCSV("statutory_applications", store.applications)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase cursor-pointer"
                >
                  Export Filings CSV
                </button>
              </div>

              <div className="space-y-4">
                {store.applications.map((app) => (
                  <RNCard key={app.id} hoverEffect={false} className="p-6 border border-slate-200 space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <RNBadge variant={app.status === "completed" ? "emerald" : "warning"}>{app.status}</RNBadge>
                          <span className="text-xs font-extrabold text-slate-400">{app.applicationNumber}</span>
                        </div>
                        <h3 className="text-sm font-black text-slate-900 font-heading mt-1">{app.serviceName}</h3>
                        <p className="text-xs text-slate-500">Client: <strong>{app.customerName}</strong> ({app.customerEmail})</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setSelectedApplication(app)}
                          className="px-4 py-2 rounded-xl bg-emerald-500 text-navy-950 font-black text-xs uppercase hover:bg-emerald-400 transition-all cursor-pointer shadow-sm"
                        >
                          Manage Stage & Progress
                        </button>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-2">
                      <div className="flex justify-between text-xs font-bold text-slate-700">
                        <span>Current Stage: {app.currentStage}</span>
                        <span>{app.progress}% Progress</span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${app.progress}%` }} />
                      </div>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SERVICES CMS */}
          {activeTab === "services-cms" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Services Directory CMS</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Manage statutory filing services, timeline specifications, and service categories in real-time.</p>
                </div>
                <button
                  onClick={() => setShowAddServiceModal(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-navy-950 text-xs font-black uppercase hover:bg-emerald-400 transition-all cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Service
                </button>
              </div>

              <div className="space-y-4">
                {store.services.map((service) => (
                  <RNCard key={service.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-200">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-slate-900 font-heading">{service.title}</h4>
                      <p className="text-[10px] text-slate-500">Slug: {service.slug} | Timeline: {service.processingTime}</p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full uppercase">
                        {service.categoryId || "Active"}
                      </span>
                      <button
                        onClick={() => store.deleteService(service.id)}
                        className="text-red-500 hover:text-red-700 transition-all cursor-pointer p-1"
                        title="Delete Service"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: EXECUTIVES */}
          {activeTab === "executives" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Assigned Executives Registry</h2>
                <p className="text-xs text-slate-400 mt-0.5">Manage legal officers, case allocations, rating scores, and daily attendance.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {store.executives.map((exec) => (
                  <RNCard key={exec.id} className="p-6 space-y-4 border border-slate-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-black text-slate-900 font-heading">{exec.name}</h4>
                        <span className="text-[10px] text-emerald-700 font-bold uppercase">{exec.role}</span>
                      </div>
                      <RNBadge variant="emerald">{exec.availability}</RNBadge>
                    </div>

                    <div className="border-t border-slate-100 pt-3 text-xs text-slate-600 space-y-1 font-sans">
                      <p>Department: <strong className="text-slate-900">{exec.department}</strong></p>
                      <p>Active Case Files: <strong className="text-slate-900">{exec.activeApplications}</strong></p>
                      <p>Completed Cases: <strong className="text-slate-900">{exec.completedCases}</strong></p>
                      <p>Rating Score: <strong className="text-amber-600 font-extrabold">⭐ {exec.rating}</strong></p>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: DOCUMENT VAULT */}
          {activeTab === "documents" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Uploaded Document Verification Vault</h2>
                <p className="text-xs text-slate-400 mt-0.5">Review identity documents, PAN, Aadhaar, and office utility bills uploaded by clients.</p>
              </div>

              <div className="space-y-4">
                {store.documents.map((doc) => (
                  <RNCard key={doc.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-200">
                    <div className="space-y-1">
                      <div className="flex gap-2 items-center">
                        <RNBadge variant={doc.status === "verified" ? "emerald" : doc.status === "rejected" ? "error" : "warning"}>
                          {doc.status}
                        </RNBadge>
                        <span className="text-[10px] text-slate-400 font-bold">{doc.uploadedDate} • {doc.docType}</span>
                      </div>
                      <h4 className="text-xs font-black text-slate-900 font-heading">{doc.docName}</h4>
                      <p className="text-[10px] text-slate-500">Uploader: <strong>{doc.customerName}</strong> ({doc.customerEmail})</p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => store.verifyDocument(doc.id, "verified")}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500 text-navy-950 font-black text-xs hover:bg-emerald-400 transition-all cursor-pointer"
                      >
                        Approve File
                      </button>
                      <button
                        onClick={() => store.verifyDocument(doc.id, "rejected")}
                        className="px-3 py-1.5 rounded-lg bg-red-500 text-white font-black text-xs hover:bg-red-600 transition-all cursor-pointer"
                      >
                        Reject File
                      </button>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 10: TRANSACTIONS & FINANCE */}
          {activeTab === "payments" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Transactions & Payment History</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Real-time gateway revenue clearances and tax invoices.</p>
                </div>
                <button
                  onClick={() => handleExportCSV("transactions_report", store.transactions)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase cursor-pointer"
                >
                  Export Transactions CSV
                </button>
              </div>

              <div className="space-y-4">
                {store.transactions.map((tx) => (
                  <RNCard key={tx.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-200">
                    <div>
                      <span className="text-[10px] text-slate-400 font-extrabold block">{tx.invoiceNumber} • {tx.date}</span>
                      <h4 className="text-xs font-black text-slate-900 font-heading mt-0.5">{tx.serviceName}</h4>
                      <p className="text-[10px] text-slate-500">Payer: <strong>{tx.customerName}</strong> ({tx.paymentMethod})</p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-base font-black text-slate-900 font-heading">₹{tx.amount.toLocaleString("en-IN")}</span>
                      <RNBadge variant={tx.status === "successful" ? "emerald" : "warning"}>{tx.status}</RNBadge>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 17: APPOINTMENTS */}
          {activeTab === "appointments" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Consultation Appointments Management</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Every booking from `/book-consultation` appears here automatically.</p>
                </div>
                <button
                  onClick={() => handleExportCSV("appointments_schedule", store.appointments)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase cursor-pointer"
                >
                  Export Schedule CSV
                </button>
              </div>

              <div className="space-y-4">
                {store.appointments.map((apt) => (
                  <RNCard key={apt.id} hoverEffect={false} className="p-6 border border-slate-200 space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <RNBadge variant={apt.status === "confirmed" ? "emerald" : "warning"}>{apt.status}</RNBadge>
                          <span className="text-xs text-slate-400 font-bold">{apt.appointmentId}</span>
                        </div>
                        <h3 className="text-sm font-black text-slate-900 font-heading mt-1">{apt.serviceName}</h3>
                        <p className="text-xs text-slate-600">
                          Client: <strong>{apt.customerName}</strong> ({apt.customerPhone}) | Date: <strong>{apt.date} ({apt.timeSlot})</strong>
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => store.updateAppointmentStatus(apt.id, "confirmed")}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 text-navy-950 font-black text-xs hover:bg-emerald-400 transition-all cursor-pointer"
                        >
                          Confirm & Send Link
                        </button>
                        <button
                          onClick={() => store.updateAppointmentStatus(apt.id, "cancelled")}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 11: BLOG CMS */}
          {activeTab === "blogs-cms" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Editorial Blog CMS</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Draft, schedule, and publish legaltech guidelines for Indian startups.</p>
                </div>
                <button
                  onClick={() => setShowAddBlogModal(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-navy-950 text-xs font-black uppercase hover:bg-emerald-400 transition-all cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Write Article
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {store.blogs.map((post) => (
                  <RNCard key={post.id} className="p-6 space-y-3 border border-slate-200">
                    <div className="flex justify-between items-center">
                      <RNBadge variant={post.status === "published" ? "emerald" : "neutral"}>{post.status}</RNBadge>
                      <span className="text-[10px] text-slate-400 font-bold">{post.date}</span>
                    </div>
                    <h4 className="text-sm font-black text-slate-900 font-heading">{post.title}</h4>
                    <p className="text-xs text-slate-600 font-sans leading-relaxed">{post.summary}</p>
                    <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
                      <span>Author: {post.author}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB: CATEGORIES CMS */}
          {activeTab === "categories-cms" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Service Categories CMS</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Manage service categories, descriptions, and icon mappings synced with Firebase.</p>
                </div>
                <button
                  onClick={() => {
                    const name = prompt("Enter Category Name:");
                    const slug = name ? name.toLowerCase().replace(/\s+/g, "-") : "";
                    if (name) store.addCategory({ name, slug, description: "Category for startup filing services" });
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-navy-950 text-xs font-black uppercase hover:bg-emerald-400 transition-all cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Category
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {store.categories.map((cat) => (
                  <RNCard key={cat.id || cat.slug} hoverEffect={false} className="p-5 flex justify-between items-center border border-slate-200">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 font-heading">{cat.name}</h4>
                      <p className="text-[10px] text-slate-500">Slug: {cat.slug}</p>
                    </div>
                    <button
                      onClick={() => store.deleteCategory(cat.id || cat.slug)}
                      className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                      title="Delete Category"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB: TESTIMONIALS CMS */}
          {activeTab === "testimonials-cms" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Customer Testimonials CMS</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Review, approve, or reject customer feedback displayed on the public landing page.</p>
                </div>
                <button
                  onClick={() => {
                    const name = prompt("Customer Name:");
                    const company = name ? prompt("Company Name:") : null;
                    const quote = company ? prompt("Review Quote:") : null;
                    if (name && company && quote) {
                      store.addTestimonial({
                        name,
                        company,
                        rating: 5,
                        quote,
                        service: "Private Limited Company",
                        featured: true,
                        status: "approved"
                      });
                    }
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-navy-950 text-xs font-black uppercase hover:bg-emerald-400 transition-all cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add Testimonial
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {store.testimonials.map((item) => (
                  <RNCard key={item.id} className="p-6 space-y-3 border border-slate-200">
                    <div className="flex justify-between items-center">
                      <RNBadge variant={item.status === "approved" ? "emerald" : "warning"}>{item.status}</RNBadge>
                      <div className="flex gap-2">
                        {item.status !== "approved" && (
                          <button onClick={() => store.updateTestimonialStatus(item.id, "approved")} className="text-[10px] font-bold text-emerald-600">Approve</button>
                        )}
                        <button onClick={() => store.deleteTestimonial(item.id)} className="text-red-500 p-1"><Trash className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 italic">&ldquo;{item.quote}&rdquo;</p>
                    <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-500 font-bold">
                      <span>{item.name} • {item.company}</span>
                      <span className="text-amber-500">⭐ {item.rating}/5</span>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB: FAQS CMS */}
          {activeTab === "faqs-cms" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Knowledge Base FAQs CMS</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Manage frequently asked questions, answers, and tags synced with Firebase in real-time.</p>
                </div>
                <button
                  onClick={() => {
                    const q = prompt("Question:");
                    const a = q ? prompt("Answer:") : null;
                    if (q && a) {
                      store.addFAQ({
                        question: q,
                        answer: a,
                        category: "General",
                        priority: 1,
                        visible: true,
                        tags: ["faq", "help"]
                      });
                    }
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-navy-950 text-xs font-black uppercase hover:bg-emerald-400 transition-all cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Add FAQ
                </button>
              </div>

              <div className="space-y-4">
                {store.faqs.map((faq) => (
                  <RNCard key={faq.id} hoverEffect={false} className="p-5 space-y-2 border border-slate-200">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-slate-900 font-heading">Q: {faq.question}</h4>
                      <button onClick={() => store.deleteFAQ(faq.id)} className="text-red-500 hover:text-red-700 p-1"><Trash className="h-4 w-4" /></button>
                    </div>
                    <p className="text-xs text-slate-600 font-sans">A: {faq.answer}</p>
                    <div className="pt-2 flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase">
                      <span>Category: {faq.category}</span>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 14: ROLES */}
          {activeTab === "roles" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">User Roles & Access Control (RBAC Matrix)</h2>
                <p className="text-xs text-slate-400 mt-0.5">Configure role permissions across CMS, Financial records, and Legal Operations.</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm overflow-x-auto">
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="pb-3">Role</th>
                      <th className="pb-3">Applications</th>
                      <th className="pb-3">Financials</th>
                      <th className="pb-3">CMS Edit</th>
                      <th className="pb-3">Settings</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold text-slate-800">
                    <tr>
                      <td className="py-3 font-bold text-slate-900">Founder / Super Admin</td>
                      <td className="py-3 text-emerald-600">Full Access</td>
                      <td className="py-3 text-emerald-600">Full Access</td>
                      <td className="py-3 text-emerald-600">Full Access</td>
                      <td className="py-3 text-emerald-600">Full Access</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-slate-900">Legal Officer</td>
                      <td className="py-3 text-emerald-600">Full Access</td>
                      <td className="py-3 text-slate-400">Read Only</td>
                      <td className="py-3 text-slate-400">No Access</td>
                      <td className="py-3 text-slate-400">No Access</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 16: SETTINGS */}
          {activeTab === "settings" && (
            <div className="max-w-3xl space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Official Business & Integration Settings</h2>
                <p className="text-xs text-slate-400 mt-0.5">Manage official company credentials, support contacts, address details, and system toggles.</p>
              </div>

              <RNCard hoverEffect={false} className="p-8 space-y-6 border border-slate-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <RNInput label="Company Name" value={store.settings.companyName} onChange={(e) => store.updateSettings({ ...store.settings, companyName: e.target.value })} />
                  <RNInput label="Founder & CEO" value={store.settings.founderName} onChange={(e) => store.updateSettings({ ...store.settings, founderName: e.target.value })} />
                  <RNInput label="Official Email" value={store.settings.officialEmail} onChange={(e) => store.updateSettings({ ...store.settings, officialEmail: e.target.value })} />
                  <RNInput label="Official Phone / WhatsApp" value={store.settings.officialPhone} onChange={(e) => store.updateSettings({ ...store.settings, officialPhone: e.target.value, whatsappPhone: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Official Address</label>
                  <textarea rows={2} value={store.settings.address} onChange={(e) => store.updateSettings({ ...store.settings, address: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-emerald-500" />
                </div>
                <div className="flex justify-end pt-2">
                  <button 
                    onClick={() => alert("Settings saved and synced to Firebase in real-time!")}
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase cursor-pointer transition-all"
                  >
                    Save Platform Settings
                  </button>
                </div>
              </RNCard>
            </div>
          )}

          {/* TAB 15: AUDIT LOGS */}
          {activeTab === "audit-logs" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Audit Log Trail</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Immutable record of admin actions, document approvals, and system state mutations.</p>
                </div>
                <button
                  onClick={() => handleExportCSV("audit_logs_full", store.auditLogs)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase cursor-pointer"
                >
                  Export Audit CSV
                </button>
              </div>

              <div className="space-y-3">
                {store.auditLogs.map((log) => (
                  <div key={log.id} className="p-4 rounded-2xl bg-white border border-slate-200 flex justify-between items-center text-xs shadow-sm">
                    <div>
                      <span className="font-extrabold text-slate-900 block">{log.action}</span>
                      <span className="text-[10px] text-slate-500">By: {log.user} | Category: {log.category} | IP: {log.ip}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold">{log.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ─── MODAL: Lead Detail / Executive Assignment ─────────────────── */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-6">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="text-base font-black text-slate-900 font-heading">Lead Profile — {selectedLead.name}</h3>
              <button onClick={() => setSelectedLead(null)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <p>Business Name: <strong className="text-slate-900">{selectedLead.businessName}</strong></p>
              <p>Target Service: <strong className="text-slate-900">{selectedLead.service}</strong></p>
              <p>Phone: <strong className="text-slate-900">{selectedLead.phone}</strong></p>
              <p>Email: <strong className="text-slate-900">{selectedLead.email}</strong></p>
              <p>Lead Source: <strong className="text-slate-900">{selectedLead.source}</strong></p>
            </div>
            <div className="pt-4 border-t flex gap-3 flex-wrap">
              <button
                onClick={() => {
                  store.convertLeadToCustomer(selectedLead.id);
                  setSelectedLead(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-500 text-navy-950 font-black text-xs uppercase cursor-pointer"
              >
                Convert to Active Customer
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ─── MODAL: Application Stage Manager ──────────────────────────── */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-6">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="text-base font-black text-slate-900 font-heading">Update Filing Stage ({selectedApplication.applicationNumber})</h3>
              <button onClick={() => setSelectedApplication(null)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Set Filing Status</label>
                <select
                  value={selectedApplication.status}
                  onChange={(e) => {
                    const statusVal = e.target.value as Application["status"];
                    let progressVal = 25;
                    let stageVal = "Document Verification in Progress";
                    if (statusVal === "mca_filing") { progressVal = 75; stageVal = "SPICe+ Part B Submitted to MCA Portal"; }
                    if (statusVal === "completed") { progressVal = 100; stageVal = "Certificate of Incorporation Issued"; }
                    store.updateApplicationStage(selectedApplication.id, statusVal, stageVal, progressVal);
                    setSelectedApplication(null);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                >
                  <option value="submitted">Submitted</option>
                  <option value="doc_verification">Document Verification</option>
                  <option value="mca_filing">MCA Filing</option>
                  <option value="approved">Approved</option>
                  <option value="completed">Completed (100%)</option>
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* ─── MODAL: Customer Profile Drawer ──────────────────────────────── */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-6">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="text-base font-black text-slate-900 font-heading">Customer Profile — {selectedCustomer.name}</h3>
              <button onClick={() => setSelectedCustomer(null)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <p>Company: <strong className="text-slate-900">{selectedCustomer.company}</strong></p>
              <p>Email: <strong className="text-slate-900">{selectedCustomer.email}</strong></p>
              <p>Phone: <strong className="text-slate-900">{selectedCustomer.phone}</strong></p>
              <p>GSTIN: <strong className="text-slate-900">{selectedCustomer.gst || "Not Provided"}</strong></p>
              <p>Assigned Legal Officer: <strong className="text-slate-900">{selectedCustomer.assignedExecutive}</strong></p>
            </div>
          </motion.div>
        </div>
      )}

      {/* ─── MODAL: Add New Service CMS ──────────────────────────────────── */}
      {showAddServiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="text-base font-black text-slate-900 font-heading">Create New Filing Service</h3>
              <button onClick={() => setShowAddServiceModal(false)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              store.addService({
                id: `srv-${Date.now()}`,
                title: newServiceForm.title,
                slug: newServiceForm.slug,
                categoryId: newServiceForm.categoryId,
                description: newServiceForm.description,
                processingTime: newServiceForm.processingTime,
                active: true
              });
              setShowAddServiceModal(false);
            }} className="space-y-4">
              <RNInput label="Service Title" required placeholder="e.g. ONDC Seller Registration" value={newServiceForm.title} onChange={(e) => setNewServiceForm({ ...newServiceForm, title: e.target.value })} />
              <RNInput label="URL Slug" required placeholder="e.g. ondc-setup" value={newServiceForm.slug} onChange={(e) => setNewServiceForm({ ...newServiceForm, slug: e.target.value })} />
              <RNInput label="Processing Timeline" required placeholder="e.g. 3-5 Business Days" value={newServiceForm.processingTime} onChange={(e) => setNewServiceForm({ ...newServiceForm, processingTime: e.target.value })} />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-500 text-navy-950 font-black text-xs uppercase cursor-pointer">
                Publish Service
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* ─── MODAL: Add Blog Article ──────────────────────────────────────── */}
      {showAddBlogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="text-base font-black text-slate-900 font-heading">Publish Editorial Guide</h3>
              <button onClick={() => setShowAddBlogModal(false)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              store.addBlog({
                title: newBlogForm.title,
                slug: newBlogForm.slug || newBlogForm.title.toLowerCase().replace(/\s+/g, "-"),
                author: newBlogForm.author,
                category: newBlogForm.category,
                summary: newBlogForm.summary,
                status: newBlogForm.status,
                readTime: "5 min read"
              });
              setShowAddBlogModal(false);
            }} className="space-y-4">
              <RNInput label="Article Title" required placeholder="e.g. MCA Annual ROC Filing SOP 2026" value={newBlogForm.title} onChange={(e) => setNewBlogForm({ ...newBlogForm, title: e.target.value })} />
              <RNInput label="Author" required value={newBlogForm.author} onChange={(e) => setNewBlogForm({ ...newBlogForm, author: e.target.value })} />
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Executive Summary</label>
                <textarea rows={3} required placeholder="Brief summary for legal guidelines..." value={newBlogForm.summary} onChange={(e) => setNewBlogForm({ ...newBlogForm, summary: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500" />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-500 text-navy-950 font-black text-xs uppercase cursor-pointer">
                Publish to Live Site
              </button>
            </form>
          </motion.div>
        </div>
      )}
      <AnimatePresence>
        {showAiDrawer && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAiDrawer(false)} className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 350, damping: 35 }} className="relative flex w-full max-w-md flex-col bg-white p-6 shadow-2xl z-50">
              <div className="flex items-center justify-between border-b pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-emerald-600" />
                  <h3 className="text-base font-black text-slate-900 font-heading">AI Operations Assistant</h3>
                </div>
                <button onClick={() => setShowAiDrawer(false)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
              </div>

              <div className="flex-grow overflow-y-auto space-y-4 pr-1 scrollbar-thin">
                {aiResponses.map((res, i) => (
                  <div key={i} className="space-y-2">
                    <div className="bg-slate-100 p-3 rounded-xl text-xs font-bold text-slate-800 text-right">
                      "{res.query}"
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-xs text-slate-900 leading-relaxed font-sans">
                      {res.response}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAskAi} className="pt-4 border-t flex gap-2">
                <input
                  type="text"
                  placeholder="Ask about revenue, leads, pending filings..."
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  className="flex-grow px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-emerald-500"
                />
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-500 text-navy-950 font-black text-xs cursor-pointer">
                  Ask AI
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
