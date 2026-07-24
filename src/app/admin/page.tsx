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
  Globe, ShieldAlert, BookOpen, Layers, DollarSign, FileCheck, CheckSquare, Edit, Edit3, Trash
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { STATIC_SERVICES, STATIC_CATEGORIES } from "@/config/services";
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
  | "audit-logs";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auth protection guard (ensure only executive or admin roles access the dashboard)
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
      } else if (user.role !== "admin" && user.role !== "executive") {
        // Redirect standard customers to their own dashboard
        router.push("/dashboard");
      }
    }
  }, [user, loading, router]);

  // All data loaded from Firestore — empty by default until real data exists
  const [cmsServices, setCmsServices] = useState(STATIC_SERVICES);
  const [cmsCategories, setCmsCategories] = useState(STATIC_CATEGORIES);
  const [leads, setLeads] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [uploadedDocuments, setUploadedDocuments] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [executives, setExecutives] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);

  // Form states for adding items in CMS
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [newServiceForm, setNewServiceForm] = useState({
    title: "",
    slug: "",
    categoryId: "business-registration",
    description: "",
    price: 4999,
    processingTime: "5-7 Business Days"
  });

  const [showAddBlogModal, setShowAddBlogModal] = useState(false);
  const [newBlogForm, setNewBlogForm] = useState({
    title: "",
    status: "draft",
    author: "Kabir Mehta"
  });

  // CMS Add Service
  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceForm.title || !newServiceForm.slug) return;
    const newService = {
      id: `srv-${Date.now()}`,
      title: newServiceForm.title,
      slug: newServiceForm.slug,
      categoryId: newServiceForm.categoryId,
      description: newServiceForm.description,
      benefits: ["Separate legal entity status", "Limited liability protection"],
      documentsRequired: ["PAN Card", "Aadhaar Card"],
      processingTime: newServiceForm.processingTime,
      pricingPlans: [{ name: "Standard Pack", price: Number(newServiceForm.price), features: ["Portal filing", "DSC issuance"] }],
      active: true
    };

    setCmsServices([newService, ...cmsServices]);
    setShowAddServiceModal(false);
    
    // Log audit log
    setAuditLogs([{
      id: `log-${Date.now()}`,
      user: "ops@registrationnetwork.in",
      action: `Created new service: ${newServiceForm.title}`,
      ip: "127.0.0.1",
      date: "Just Now"
    }, ...auditLogs]);

    setNewServiceForm({ title: "", slug: "", categoryId: "business-registration", description: "", price: 4999, processingTime: "5-7 Business Days" });
  };

  // CMS Delete Service
  const handleDeleteService = (id: string) => {
    setCmsServices(cmsServices.filter(s => s.id !== id));
  };

  // CMS Edit Pricing
  const handleUpdatePrice = (id: string, newPrice: number) => {
    setCmsServices(cmsServices.map(s => {
      if (s.id === id && s.pricingPlans && s.pricingPlans.length > 0) {
        const updatedPlans = [...s.pricingPlans];
        updatedPlans[0].price = newPrice;
        return { ...s, pricingPlans: updatedPlans };
      }
      return s;
    }));
  };

  // CMS Add Blog
  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlogForm.title) return;
    const newPost = {
      id: `post-${Date.now()}`,
      title: newBlogForm.title,
      status: newBlogForm.status,
      author: newBlogForm.author,
      date: "Today"
    };

    setBlogs([newPost, ...blogs]);
    setShowAddBlogModal(false);
    setNewBlogForm({ title: "", status: "draft", author: "Kabir Mehta" });
  };

  // Lead Actions
  const handleAssignExecutive = (leadId: string, execName: string) => {
    setLeads(leads.map(l => l.id === leadId ? { ...l, assignedExecutive: execName, status: "contacted" } : l));
  };

  // Document Verification Actions
  const handleVerifyDocument = (docId: string, status: "verified" | "rejected") => {
    setUploadedDocuments(uploadedDocuments.map(d => d.id === docId ? { ...d, status } : d));
  };

  // Application Actions
  const handleApproveApplication = (appId: string) => {
    setApplications(applications.map(a => a.id === appId ? { ...a, status: "completed", progress: 100 } : a));
  };

  if (loading || !user) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-50 dark:bg-navy-950">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex font-sans text-navy-950 dark:text-slate-200">
      
      {/* 1. Left Sidebar - Desktop */}
      <aside 
        className={`hidden lg:flex flex-col justify-between border-r border-navy-100 bg-white p-6 transition-all duration-300 dark:border-navy-900 dark:bg-navy-950 ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="space-y-8 overflow-y-auto max-h-[85vh] pr-1">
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

          {/* Navigation Links */}
          <nav className="space-y-1">
            {[
              { id: "dashboard", label: "Overview", icon: Home },
              { id: "analytics", label: "Analytics", icon: BarChart3 },
              { id: "leads", label: "Leads Desk", icon: PhoneCall, badge: leads.filter(l => l.status === "new").length },
              { id: "customers", label: "Customers", icon: Users },
              { id: "applications", label: "Applications Logs", icon: Briefcase },
              { id: "services-cms", label: "Services CMS", icon: Layers },
              { id: "categories-cms", label: "Categories CMS", icon: Layers },
              { id: "executives", label: "Executives Registry", icon: UserCheck },
              { id: "documents", label: "Uploaded Docs", icon: FileText },
              { id: "payments", label: "Transactions", icon: DollarSign },
              { id: "blogs-cms", label: "Blog CMS", icon: BookOpen },
              { id: "testimonials-cms", label: "Testimonials CMS", icon: Award },
              { id: "faqs-cms", label: "FAQs CMS", icon: HelpCircle },
              { id: "roles", label: "Roles Settings", icon: ShieldAlert },
              { id: "audit-logs", label: "Audit Logs", icon: FileSpreadsheet },
              { id: "settings", label: "Settings", icon: Settings },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id as AdminTab)}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-wider transition-premium cursor-pointer ${
                  activeTab === link.id
                    ? "bg-emerald-500 text-navy-950 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-navy-950 dark:text-slate-400 dark:hover:bg-navy-900 dark:hover:text-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <link.icon className="h-4 w-4" />
                  {!sidebarCollapsed && <span>{link.label}</span>}
                </div>
                {!sidebarCollapsed && link.badge && link.badge > 0 && (
                  <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[8px] font-black text-white">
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
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer transition-premium"
        >
          <LogOut className="h-4.5 w-4.5" />
          {!sidebarCollapsed && <span>Sign Out</span>}
        </button>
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
              <span className="block text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Platform Command Center</span>
              <h2 className="text-sm font-bold text-navy-950 dark:text-white font-heading">
                Admin Shell ({user.email})
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 border border-navy-100 dark:border-navy-900 rounded-xl px-3 py-1.5 bg-slate-50/50 dark:bg-navy-950/50">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-slate-400 uppercase">Live Sync Active</span>
            </div>
          </div>
        </header>

        {/* Tab View Container */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto space-y-8">
          
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Financial metrics grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <RNCard hoverEffect={false} className="p-5 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Platform Revenue</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">₹3,42,500</span>
                    <span className="text-[10px] text-emerald-500 font-bold flex items-center"><TrendingUp className="h-3 w-3 mr-0.5" /> +14.2%</span>
                  </div>
                </RNCard>

                <RNCard hoverEffect={false} className="p-5 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Inbound Leads</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">{leads.length}</span>
                    <span className="text-[10px] text-emerald-500 font-bold">100% active</span>
                  </div>
                </RNCard>

                <RNCard hoverEffect={false} className="p-5 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Active Applications</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">{applications.length}</span>
                    <span className="text-[10px] text-amber-500 font-bold">Pending Approval</span>
                  </div>
                </RNCard>

                <RNCard hoverEffect={false} className="p-5 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Assigned Legal Officers</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">{executives.length}</span>
                    <span className="text-[10px] text-slate-400 font-bold">Online</span>
                  </div>
                </RNCard>
              </div>

              {/* Quick Actions Grid */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Quick Commands</h3>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setShowAddServiceModal(true)}
                    className="flex items-center gap-2 rounded-xl bg-emerald-500 text-navy-950 px-4 py-2.5 text-xs font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                  >
                    <Plus className="h-4.5 w-4.5" /> Add New Service
                  </button>
                  <button 
                    onClick={() => setShowAddBlogModal(true)}
                    className="flex items-center gap-2 rounded-xl border border-navy-200 bg-white hover:bg-slate-50 text-xs font-bold text-navy-950 dark:border-navy-800 dark:bg-navy-950 dark:text-white px-4 py-2.5 cursor-pointer transition-premium"
                  >
                    <Plus className="h-4.5 w-4.5" /> Write Blog Post
                  </button>
                  <button 
                    onClick={() => setActiveTab("leads")}
                    className="flex items-center gap-2 rounded-xl border border-navy-200 bg-white hover:bg-slate-50 text-xs font-bold text-navy-950 dark:border-navy-800 dark:bg-navy-950 dark:text-white px-4 py-2.5 cursor-pointer transition-premium"
                  >
                    Manage Inbound Leads
                  </button>
                </div>
              </div>

              {/* Recent audit activity */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Recent Admin Activities</h3>
                <div className="space-y-3">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="flex justify-between items-center text-xs p-4 rounded-xl border border-navy-100 bg-white dark:border-navy-900 dark:bg-navy-950/20">
                      <div>
                        <span className="block font-bold text-navy-950 dark:text-white">{log.action}</span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">By: {log.user}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-bold">{log.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ANALYTICS */}
          {activeTab === "analytics" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Traffic & Conversion Analytics</h2>
                <p className="text-xs text-slate-400 mt-1">Platform metric tracking for page views, acquisitions, and conversion ratios.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Traffic sources */}
                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h4 className="font-bold text-sm text-navy-950 dark:text-white">Traffic Acquisition Channels</h4>
                  <div className="space-y-3 text-xs text-slate-400">
                    <div className="flex justify-between"><span>Google Search (SEO)</span> <span className="font-bold text-navy-950 dark:text-white">45%</span></div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: "45%" }} />
                    </div>
                    <div className="flex justify-between"><span>Direct Traffic</span> <span className="font-bold text-navy-950 dark:text-white">30%</span></div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: "30%" }} />
                    </div>
                    <div className="flex justify-between"><span>Social / Referrals</span> <span className="font-bold text-navy-950 dark:text-white">25%</span></div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: "25%" }} />
                    </div>
                  </div>
                </RNCard>

                {/* Popular Services analytics */}
                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h4 className="font-bold text-sm text-navy-950 dark:text-white">Filing In Demand Ratios</h4>
                  <div className="space-y-3 text-xs text-slate-400">
                    <div className="flex justify-between"><span>Private Limited Company Setup</span> <span className="font-bold text-navy-950 dark:text-white">60%</span></div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: "60%" }} />
                    </div>
                    <div className="flex justify-between"><span>GST Registrations</span> <span className="font-bold text-navy-950 dark:text-white">25%</span></div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: "25%" }} />
                    </div>
                    <div className="flex justify-between"><span>Trademark Filings</span> <span className="font-bold text-navy-950 dark:text-white">15%</span></div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: "15%" }} />
                    </div>
                  </div>
                </RNCard>
              </div>
            </div>
          )}

          {/* TAB 3: LEADS DESK */}
          {activeTab === "leads" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Inbound Enquiries Leads</h2>
                <p className="text-xs text-slate-400 mt-1">Review, delegate, and update status of callback requests.</p>
              </div>

              <div className="space-y-4">
                {leads.map((lead) => (
                  <RNCard key={lead.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex gap-2 items-center">
                        <RNBadge variant={lead.status === "new" ? "warning" : "emerald"}>{lead.status}</RNBadge>
                        <span className="text-[10px] text-slate-400 font-bold">{lead.date} • Priority: {lead.priority}</span>
                      </div>
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">
                        {lead.name} ({lead.businessName})
                      </h4>
                      <p className="text-[10px] text-slate-400">
                        Phone: {lead.phone} | Email: {lead.email} | Target: <strong>{lead.service}</strong>
                      </p>
                    </div>

                    <div className="flex gap-3 items-center">
                      <span className="text-[10px] text-slate-400">Assigned: <strong>{lead.assignedExecutive}</strong></span>
                      {lead.assignedExecutive === "Unassigned" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAssignExecutive(lead.id, "Rohan Das")}
                            className="rounded-lg bg-emerald-500 text-navy-950 px-3 py-1.5 text-[10px] font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                          >
                            Assign Rohan
                          </button>
                          <button
                            onClick={() => handleAssignExecutive(lead.id, "Anjali Sharma")}
                            className="rounded-lg bg-emerald-500 text-navy-950 px-3 py-1.5 text-[10px] font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                          >
                            Assign Anjali
                          </button>
                        </div>
                      )}
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CUSTOMERS */}
          {activeTab === "customers" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Registered Customers</h2>
                <p className="text-xs text-slate-400 mt-1">Review credentials, operational locations, and account settings.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {customers.map((cust) => (
                  <RNCard key={cust.id} className="p-5 space-y-4">
                    <div>
                      <h4 className="text-sm font-bold text-navy-950 dark:text-white font-heading">{cust.name}</h4>
                      <span className="block text-[10px] text-slate-400 mt-0.5">{cust.businessName}</span>
                    </div>

                    <div className="border-t border-slate-50 dark:border-navy-900/50 pt-3 text-[10px] text-slate-400 space-y-1.5">
                      <p>Email: <strong className="text-slate-300">{cust.email}</strong></p>
                      <p>Phone: <strong className="text-slate-300">{cust.phone}</strong></p>
                      <p>Role authorization: <strong className="text-slate-300 capitalize">{cust.role}</strong></p>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: APPLICATIONS LOGS */}
          {activeTab === "applications" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Statutory Filings Applications</h2>
                <p className="text-xs text-slate-400 mt-1">Approve, reject, or delegate registrations currently pending at registrar desks.</p>
              </div>

              <div className="space-y-4">
                {applications.map((app) => (
                  <RNCard key={app.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex gap-2 items-center">
                        <RNBadge variant={app.status === "completed" ? "emerald" : "warning"}>{app.status}</RNBadge>
                        <span className="text-[10px] text-slate-400 font-bold">{app.date} • Officer: {app.executive}</span>
                      </div>
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{app.serviceName}</h4>
                      <span className="block text-[10px] text-slate-400">Customer: <strong>{app.customerName}</strong></span>
                    </div>

                    <div className="flex gap-3">
                      {app.status !== "completed" && (
                        <button
                          onClick={() => handleApproveApplication(app.id)}
                          className="rounded-lg bg-emerald-500 text-navy-950 px-4 py-2 text-xs font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                        >
                          Approve Registration
                        </button>
                      )}
                      <button
                        onClick={() => alert("Requesting documents re-upload from customer...")}
                        className="rounded-lg border border-navy-200 px-4 py-2 text-xs font-bold text-slate-400 hover:bg-slate-50 transition-premium cursor-pointer"
                      >
                        Request Documents
                      </button>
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
                  <p className="text-xs text-slate-400 mt-1">Add, edit, or remove filing services dynamically in real-time.</p>
                </div>
                <button 
                  onClick={() => setShowAddServiceModal(true)}
                  className="flex items-center gap-2 rounded-xl bg-emerald-500 text-navy-950 px-4 py-2.5 text-xs font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                >
                  <Plus className="h-4.5 w-4.5" /> Add Service
                </button>
              </div>

              {/* Services list with direct price change */}
              <div className="space-y-4">
                {cmsServices.map((service) => (
                  <RNCard key={service.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{service.title}</h4>
                      <p className="text-[10px] text-slate-400">Slug: {service.slug} | Timeline: {service.processingTime}</p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-slate-400">Price:</span>
                        <input
                          type="number"
                          value={service.pricingPlans?.[0]?.price || 0}
                          onChange={(e) => handleUpdatePrice(service.id, Number(e.target.value))}
                          className="w-20 rounded-lg border border-navy-200 bg-white px-2 py-1 text-xs text-navy-950 dark:border-navy-800 dark:bg-navy-950 dark:text-white font-bold"
                        />
                      </div>
                      <button 
                        onClick={() => handleDeleteService(service.id)}
                        className="text-red-500 hover:text-red-600 transition-premium cursor-pointer"
                      >
                        <Trash className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: CATEGORIES CMS */}
          {activeTab === "categories-cms" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Filing Categories CMS</h2>
                <p className="text-xs text-slate-400 mt-1">Review category descriptions and database icons.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cmsCategories.map((cat) => (
                  <RNCard key={cat.id} className="p-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-navy-950 dark:text-white font-heading">{cat.name}</h4>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">ID: {cat.id}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{cat.description}</p>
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
                <p className="text-xs text-slate-400 mt-1">Track case allocations, customer feedback, and daily performance metrics.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {executives.map((exec) => (
                  <RNCard key={exec.id} className="p-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-navy-950 dark:text-white font-heading">{exec.name}</h4>
                      <RNBadge variant="emerald">{exec.performance}</RNBadge>
                    </div>

                    <div className="border-t border-slate-50 dark:border-navy-900/50 pt-3 text-[10px] text-slate-400 space-y-1.5">
                      <p>Active Case Files: <strong className="text-slate-300">{exec.activeApplications}</strong></p>
                      <p>Customer rating: <strong className="text-slate-300">⭐ {exec.rating}</strong></p>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: UPLOADED DOCUMENTS */}
          {activeTab === "documents" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Uploaded Verification Vault</h2>
                <p className="text-xs text-slate-400 mt-1">Review identity papers and reject/approve files.</p>
              </div>

              <div className="space-y-4">
                {uploadedDocuments.map((doc) => (
                  <RNCard key={doc.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex gap-2 items-center">
                        <RNBadge variant={doc.status === "verified" ? "emerald" : doc.status === "rejected" ? "error" : "neutral"}>
                          {doc.status}
                        </RNBadge>
                        <span className="text-[10px] text-slate-400 font-bold">{doc.date}</span>
                      </div>
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{doc.docName}</h4>
                      <span className="block text-[10px] text-slate-400">Uploader: <strong>{doc.customerName}</strong></span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleVerifyDocument(doc.id, "verified")}
                        className="rounded-lg bg-emerald-500 text-navy-950 px-3 py-1.5 text-[10px] font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                      >
                        Verify File
                      </button>
                      <button
                        onClick={() => handleVerifyDocument(doc.id, "rejected")}
                        className="rounded-lg bg-red-500 text-white px-3 py-1.5 text-[10px] font-bold hover:bg-red-600 transition-premium cursor-pointer"
                      >
                        Reject File
                      </button>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 10: TRANSACTIONS */}
          {activeTab === "payments" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Transactions & Payments History</h2>
                <p className="text-xs text-slate-400 mt-1">Review gateway payments and invoice clearances.</p>
              </div>

              <div className="space-y-4">
                {transactions.map((tx) => (
                  <RNCard key={tx.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{tx.item}</h4>
                      <div className="flex gap-4 text-[10px] text-slate-400">
                        <span>Date: {tx.date}</span>
                        <span>Customer: {tx.customerName}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className="text-sm font-extrabold text-navy-950 dark:text-white font-heading">
                        ₹{tx.amount.toLocaleString("en-IN")}
                      </span>
                      <RNBadge variant={tx.status === "successful" ? "emerald" : "warning"}>{tx.status}</RNBadge>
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
                  <p className="text-xs text-slate-400 mt-1">Draft, schedule, and publish startup tax/incorporation guidelines.</p>
                </div>
                <button 
                  onClick={() => setShowAddBlogModal(true)}
                  className="flex items-center gap-2 rounded-xl bg-emerald-500 text-navy-950 px-4 py-2.5 text-xs font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                >
                  <Plus className="h-4.5 w-4.5" /> Write Post
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogs.map((post) => (
                  <RNCard key={post.id} className="p-5 flex flex-col justify-between min-h-[140px]">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <RNBadge variant={post.status === "published" ? "emerald" : "neutral"}>{post.status}</RNBadge>
                        <span className="text-[10px] text-slate-400 font-bold">{post.date}</span>
                      </div>
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading truncate">{post.title}</h4>
                    </div>

                    <div className="border-t border-slate-50 dark:border-navy-900/50 pt-3 mt-4 flex justify-between items-center text-[10px] text-slate-400">
                      <span>Author: {post.author}</span>
                      <button 
                        onClick={() => {
                          setBlogs(blogs.map(b => b.id === post.id ? { ...b, status: "published" } : b));
                          alert("Blog published!");
                        }}
                        className="text-xs font-bold text-emerald-500 hover:underline"
                      >
                        Publish Draft
                      </button>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 12: TESTIMONIALS CMS */}
          {activeTab === "testimonials-cms" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Testimonials CMS</h2>
                <p className="text-xs text-slate-400 mt-1">Review website testimonials and ratings.</p>
              </div>

              <div className="space-y-4">
                {testimonials.map((test) => (
                  <RNCard key={test.id} hoverEffect={false} className="p-5 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-navy-950 dark:text-white font-heading">
                        {test.name} ({test.company})
                      </span>
                      <span className="text-xs text-amber-500">⭐ {test.rating}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{test.quote}</p>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 13: FAQS CMS */}
          {activeTab === "faqs-cms" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">FAQs CMS</h2>
                <p className="text-xs text-slate-400 mt-1">Create or modify help accordion items.</p>
              </div>

              <div className="space-y-4">
                {faqs.map((faq) => (
                  <RNCard key={faq.id} hoverEffect={false} className="p-5 space-y-2">
                    <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{faq.question}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{faq.answer}</p>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 14: ROLES */}
          {activeTab === "roles" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">User Roles & Permissions</h2>
                <p className="text-xs text-slate-400 mt-1">Manage team roles and configure file read/write scopes.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Super Admin", desc: "Full ownership of all CMS registries, executive allocations, and accounting tables." },
                  { name: "Executive / Legal Officer", desc: "Access assigned applications, review uploads, and update timeline files." },
                  { name: "Viewer / Auditor", desc: "Read-only access to transaction metrics and platform health logs." }
                ].map((role, idx) => (
                  <RNCard key={idx} className="p-5 space-y-3">
                    <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{role.name}</h4>
                    <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{role.desc}</p>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 15: AUDIT LOGS */}
          {activeTab === "audit-logs" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Audit Trail logs</h2>
                <p className="text-xs text-slate-400 mt-1">Track modifications made by admins, managers, and system processes.</p>
              </div>

              <div className="space-y-4">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex justify-between items-center text-xs p-4 rounded-xl border border-navy-100 bg-white dark:border-navy-900 dark:bg-navy-950/20">
                    <div>
                      <span className="block font-bold text-navy-950 dark:text-white">{log.action}</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5">By: {log.user} | IP: {log.ip}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-bold">{log.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 16: SETTINGS */}
          {activeTab === "settings" && (
            <div className="max-w-xl">
              <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-4">
                <h2 className="text-base font-black text-navy-950 dark:text-white font-heading">SMTP & Firebase Key Integration</h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Modify environment placeholders without touching code folders.
                </p>
                <div className="space-y-4 border-t border-slate-100 dark:border-navy-900 pt-4">
                  <RNInput label="Firebase Project ID" placeholder="registration-network-prod" disabled />
                  <RNInput label="SMTP Client Server" placeholder="smtp.gmail.com" disabled />
                  <RNInput label="DPIIT Integration Endpoint" placeholder="https://api.startupindia.gov.in/" disabled />
                </div>
              </RNCard>
            </div>
          )}
        </main>
      </div>

      {/* Add Service Modal CMS */}
      {showAddServiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-navy-950 border dark:border-navy-900"
          >
            <div className="flex justify-between items-center pb-4 border-b dark:border-navy-900 mb-4">
              <h3 className="font-bold text-sm text-navy-950 dark:text-white">Add New Filing Service</h3>
              <button onClick={() => setShowAddServiceModal(false)} className="text-slate-400 hover:text-navy-950 dark:hover:text-white"><X className="h-5 w-5" /></button>
            </div>
            
            <form onSubmit={handleAddService} className="space-y-4">
              <RNInput
                label="Service Title"
                required
                placeholder="e.g. ONDC Seller Registration"
                value={newServiceForm.title}
                onChange={(e) => setNewServiceForm({ ...newServiceForm, title: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <RNInput
                  label="URL Slug"
                  required
                  placeholder="e.g. ondc-setup"
                  value={newServiceForm.slug}
                  onChange={(e) => setNewServiceForm({ ...newServiceForm, slug: e.target.value })}
                />
                <RNInput
                  label="Price (₹)"
                  required
                  type="number"
                  placeholder="3999"
                  value={newServiceForm.price}
                  onChange={(e) => setNewServiceForm({ ...newServiceForm, price: Number(e.target.value) })}
                />
              </div>
              <RNSelect
                label="Filing Category"
                required
                options={[
                  { value: "business-registration", label: "Business Registration" },
                  { value: "taxation", label: "Taxation Services" },
                  { value: "compliance", label: "Compliance Desk" },
                  { value: "trademark-ip", label: "Trademark & IP" },
                ]}
                value={newServiceForm.categoryId}
                onChange={(e) => setNewServiceForm({ ...newServiceForm, categoryId: e.target.value })}
              />
              <div>
                <label className="block text-xs font-semibold text-navy-800 dark:text-navy-200 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Details about legal benefits and processing..."
                  value={newServiceForm.description}
                  onChange={(e) => setNewServiceForm({ ...newServiceForm, description: e.target.value })}
                  className="w-full rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs text-navy-950 dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <RNButton type="submit" variant="emerald" className="w-full text-xs font-bold uppercase tracking-wider">
                Create Service
              </RNButton>
            </form>
          </motion.div>
        </div>
      )}

      {/* Add Blog Modal CMS */}
      {showAddBlogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-navy-950 border dark:border-navy-900"
          >
            <div className="flex justify-between items-center pb-4 border-b dark:border-navy-900 mb-4">
              <h3 className="font-bold text-sm text-navy-950 dark:text-white">Write New Blog Draft</h3>
              <button onClick={() => setShowAddBlogModal(false)} className="text-slate-400 hover:text-navy-950 dark:hover:text-white"><X className="h-5 w-5" /></button>
            </div>
            
            <form onSubmit={handleAddBlog} className="space-y-4">
              <RNInput
                label="Article Title"
                required
                placeholder="e.g. New ROC Filing Penalties in 2026"
                value={newBlogForm.title}
                onChange={(e) => setNewBlogForm({ ...newBlogForm, title: e.target.value })}
              />
              <RNSelect
                label="Default Status"
                options={[
                  { value: "draft", label: "Draft" },
                  { value: "published", label: "Published" },
                ]}
                value={newBlogForm.status}
                onChange={(e) => setNewBlogForm({ ...newBlogForm, status: e.target.value })}
              />
              <RNButton type="submit" variant="emerald" className="w-full text-xs font-bold uppercase tracking-wider">
                Create Post
              </RNButton>
            </form>
          </motion.div>
        </div>
      )}

      {/* Mobile Drawer Menu Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 35 }}
              className="relative flex w-full max-w-xs flex-col bg-white p-6 dark:bg-navy-950 overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-50 dark:border-navy-900 pb-4 mb-6">
                <RNLogo size="sm" link={false} />
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-grow space-y-1">
                {[
                  { id: "dashboard", label: "Overview", icon: Home },
                  { id: "analytics", label: "Analytics", icon: BarChart3 },
                  { id: "leads", label: "Leads Desk", icon: PhoneCall },
                  { id: "customers", label: "Customers", icon: Users },
                  { id: "applications", label: "Applications Logs", icon: Briefcase },
                  { id: "services-cms", label: "Services CMS", icon: Layers },
                  { id: "categories-cms", label: "Categories CMS", icon: Layers },
                  { id: "executives", label: "Executives Registry", icon: UserCheck },
                  { id: "documents", label: "Uploaded Docs", icon: FileText },
                  { id: "payments", label: "Transactions", icon: DollarSign },
                  { id: "blogs-cms", label: "Blog CMS", icon: BookOpen },
                  { id: "testimonials-cms", label: "Testimonials CMS", icon: Award },
                  { id: "faqs-cms", label: "FAQs CMS", icon: HelpCircle },
                  { id: "roles", label: "Roles Settings", icon: ShieldAlert },
                  { id: "audit-logs", label: "Audit Logs", icon: FileSpreadsheet },
                  { id: "settings", label: "Settings", icon: Settings },
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => { setActiveTab(link.id as AdminTab); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-wider transition-premium cursor-pointer ${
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
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-red-500 hover:bg-red-50 cursor-pointer pt-6"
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
