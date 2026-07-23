"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, Home, FileText, CreditCard, Calendar, 
  MessageSquare, Settings, LogOut, ChevronLeft, Menu, 
  Search, Bell, User, Plus, Award, ShieldCheck, Check, 
  AlertCircle, Download, Trash2, CalendarRange, Video, 
  PhoneCall, Upload, Eye, RefreshCw, X, HelpCircle, ArrowRight,
  TrendingUp, BarChart3, Users, Briefcase, FileSpreadsheet,
  Globe, ShieldAlert, BookOpen, Layers, DollarSign, FileCheck, CheckSquare, Edit, Edit3, Trash
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNInput from "@/components/rn/RNInput";
import RNSelect from "@/components/rn/RNSelect";
import RNBadge from "@/components/rn/RNBadge";
import RNLogo from "@/components/rn/RNLogo";
import RNGrid from "@/components/rn/RNGrid";

type ExecutiveTab = 
  | "dashboard"
  | "applications"
  | "customers"
  | "documents"
  | "tasks"
  | "appointments"
  | "messages"
  | "notifications"
  | "performance"
  | "knowledge-base"
  | "settings";

export default function ExecutiveDashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  
  const [activeTab, setActiveTab] = useState<ExecutiveTab>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auth protection guard (ensure only executive or admin roles access the dashboard)
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
      } else if (user.role !== "executive" && user.role !== "admin") {
        router.push("/dashboard");
      }
    }
  }, [user, loading, router]);

  // STATEFUL DATA FOR WORKSPACE OPERATIONS
  const [assignedApps, setAssignedApps] = useState<any[]>([]);
  const [assignedCustomers, setAssignedCustomers] = useState<any[]>([]);
  const [documentsQueue, setDocumentsQueue] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [meetings, setMeetings] = useState<any[]>([]);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [kbArticles, setKbArticles] = useState<any[]>([]);

  const [kbQuery, setKbQuery] = useState("");

  const filteredKb = kbArticles.filter(
    (art) =>
      art.title.toLowerCase().includes(kbQuery.toLowerCase()) ||
      art.content.toLowerCase().includes(kbQuery.toLowerCase())
  );

  const [chatReplyText, setChatReplyText] = useState("");
  const [activeChatSender, setActiveChatSender] = useState<string>("");

  const handleSendChatReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatReplyText) return;
    
    alert(`Message dispatched to ${activeChatSender}!`);
    setChatReplyText("");
  };

  // State handlers
  const handleToggleTaskCompleted = (taskId: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  const handleVerifyDocument = (docId: string, status: "verified" | "rejected") => {
    setDocumentsQueue(documentsQueue.map(d => d.id === docId ? { ...d, status } : d));
  };

  const handleUpdateAppStatus = (appId: string, newStatus: string) => {
    setAssignedApps(assignedApps.map(a => a.id === appId ? { ...a, status: newStatus } : a));
  };

  const handleSaveNotes = (custId: string, newNotes: string) => {
    setAssignedCustomers(assignedCustomers.map(c => c.id === custId ? { ...c, notes: newNotes } : c));
    alert("Internal notes updated successfully.");
  };

  const [customerNotes, setCustomerNotes] = useState("");
  const [selectedCustId, setSelectedCustId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCustId) {
      const cust = assignedCustomers.find(c => c.id === selectedCustId);
      if (cust) setCustomerNotes(cust.notes);
    }
  }, [selectedCustId, assignedCustomers]);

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
              { id: "dashboard", label: "My Workspace", icon: Home },
              { id: "applications", label: "My Applications", icon: Briefcase },
              { id: "customers", label: "Assigned Clients", icon: Users },
              { id: "documents", label: "Documents Desk", icon: FileText, badge: documentsQueue.filter(d => d.status === "pending").length },
              { id: "tasks", label: "Work Board", icon: CheckSquare, badge: tasks.filter(t => !t.completed).length },
              { id: "appointments", label: "Meetings Calendar", icon: CalendarRange },
              { id: "messages", label: "Communications", icon: MessageSquare, badge: chatMessages.filter(m => m.unread).length },
              { id: "performance", label: "My Performance", icon: Award },
              { id: "knowledge-base", label: "Knowledge Base", icon: BookOpen },
              { id: "settings", label: "Settings", icon: Settings },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id as ExecutiveTab)}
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
        
        {/* 2. Top Navigation Bar */}
        <header className="h-16 border-b border-navy-100/50 bg-white/80 backdrop-blur-md dark:border-navy-900/50 dark:bg-navy-950/80 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-900 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <span className="block text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Onboarding & Operations Officer</span>
              <h2 className="text-sm font-bold text-navy-950 dark:text-white font-heading">
                Legal Desk ({user.displayName})
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 border border-navy-100 dark:border-navy-900 rounded-xl px-3 py-1.5 bg-slate-50/50 dark:bg-navy-950/50">
              <span className="text-[10px] font-bold text-slate-400 uppercase">CS score</span>
              <span className="text-[10px] font-extrabold font-heading px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40">
                4.9★
              </span>
            </div>
          </div>
        </header>

        {/* Tab View Container */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto space-y-8">
          
          {/* TAB 1: WORKSPACE SUMMARY */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Daily metrics overview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <RNCard hoverEffect={false} className="p-5 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Pending Document Checks</span>
                  <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
                    {documentsQueue.filter(d => d.status === "pending").length}
                  </span>
                </RNCard>

                <RNCard hoverEffect={false} className="p-5 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">My Active Filings</span>
                  <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
                    {assignedApps.length}
                  </span>
                </RNCard>

                <RNCard hoverEffect={false} className="p-5 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Work Board Tasks</span>
                  <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
                    {tasks.filter(t => !t.completed).length}
                  </span>
                </RNCard>

                <RNCard hoverEffect={false} className="p-5 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Meetings Today</span>
                  <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
                    {meetings.filter(m => m.date === "Today").length}
                  </span>
                </RNCard>
              </div>

              {/* Tasks Board Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Daily checklist */}
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Task Board Priority List</h3>
                  <div className="space-y-3">
                    {tasks.map((task) => (
                      <div key={task.id} className="flex justify-between items-center p-4 rounded-xl border border-navy-100 bg-white dark:border-navy-900 dark:bg-navy-950/20">
                        <label className="flex items-center gap-3 text-xs font-bold text-navy-950 dark:text-white cursor-pointer">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleToggleTaskCompleted(task.id)}
                            className="h-4 w-4 rounded border-navy-200 text-emerald-500 focus:ring-emerald-500/20 cursor-pointer"
                          />
                          <span className={task.completed ? "line-through text-slate-400" : ""}>{task.title}</span>
                        </label>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{task.deadline}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Internal announcements */}
                <div className="lg:col-span-4 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Department Updates</h3>
                  <div className="space-y-4">
                    {announcements.map((ann, idx) => (
                      <RNCard key={idx} hoverEffect={false} className="p-4 space-y-2">
                        <span className="text-[9px] text-slate-400 font-bold block">{ann.date}</span>
                        <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading leading-tight">{ann.title}</h4>
                        <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{ann.desc}</p>
                      </RNCard>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MY APPLICATIONS */}
          {activeTab === "applications" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">My Assigned Applications</h2>
                <p className="text-xs text-slate-400 mt-1">Review active MCA / GST registries in your cohort.</p>
              </div>

              <div className="space-y-4">
                {assignedApps.map((app) => (
                  <RNCard key={app.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex gap-2 items-center">
                        <RNBadge variant={app.status === "completed" ? "emerald" : "warning"}>{app.status}</RNBadge>
                        <span className="text-[10px] text-slate-400 font-bold">Stage: {app.stage} | Deadline: {app.deadline}</span>
                      </div>
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{app.service}</h4>
                      <p className="text-[10px] text-slate-400">
                        Client: <strong>{app.customerName}</strong> | Remarks: {app.remarks}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUpdateAppStatus(app.id, "filed")}
                        className="rounded-lg bg-emerald-500 text-navy-950 px-3.5 py-1.5 text-xs font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                      >
                        Mark Filed
                      </button>
                      <button
                        onClick={() => handleUpdateAppStatus(app.id, "completed")}
                        className="rounded-lg bg-emerald-500 text-navy-950 px-3.5 py-1.5 text-xs font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                      >
                        Mark Approved
                      </button>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ASSIGNED CLIENTS */}
          {activeTab === "customers" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Clients List */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Assigned Customer Profiles</h2>
                  <p className="text-xs text-slate-400 mt-1">Direct communication portal and profile notes editor.</p>
                </div>

                <div className="space-y-4">
                  {assignedCustomers.map((cust) => (
                    <RNCard 
                      key={cust.id} 
                      onClick={() => setSelectedCustId(cust.id)}
                      className={`p-5 space-y-3 cursor-pointer border ${
                        selectedCustId === cust.id ? "border-emerald-500" : ""
                      }`}
                    >
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{cust.name} ({cust.company})</h4>
                      <p className="text-[10px] text-slate-400">
                        Email: {cust.email} | Phone: {cust.phone}
                      </p>
                      <p className="text-[10px] text-slate-400 italic">Notes: {cust.notes}</p>
                    </RNCard>
                  ))}
                </div>
              </div>

              {/* Edit Notes Pane */}
              <div className="lg:col-span-5">
                {selectedCustId ? (
                  <RNCard hoverEffect={false} className="p-6 space-y-4">
                    <h3 className="font-bold text-sm text-navy-950 dark:text-white font-heading">Internal Customer Notes</h3>
                    <textarea
                      rows={5}
                      className="w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-xs text-navy-950 focus:border-emerald-500 focus:outline-none dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                      value={customerNotes}
                      onChange={(e) => setCustomerNotes(e.target.value)}
                    />
                    <RNButton 
                      onClick={() => handleSaveNotes(selectedCustId, customerNotes)}
                      variant="emerald" 
                      className="w-full text-xs font-bold uppercase"
                    >
                      Save Notes
                    </RNButton>
                  </RNCard>
                ) : (
                  <div className="text-center py-16 border border-dashed border-navy-100 rounded-xl">
                    <Users className="h-8 w-8 text-slate-300 mx-auto mb-3" />
                    <p className="text-xs text-slate-400">Select a customer card on the left to edit client-specific onboarding notes.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: DOCUMENTS VERIFICATION DESK */}
          {activeTab === "documents" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Verification Document Queue</h2>
                <p className="text-xs text-slate-400 mt-1">Verify or request re-upload with remarks for customer identity copies.</p>
              </div>

              <div className="space-y-4">
                {documentsQueue.map((doc) => (
                  <RNCard key={doc.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex gap-2 items-center">
                        <RNBadge variant={doc.status === "verified" ? "emerald" : doc.status === "rejected" ? "error" : "neutral"}>
                          {doc.status}
                        </RNBadge>
                        <span className="text-[10px] text-slate-400 font-bold">{doc.date}</span>
                      </div>
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{doc.name}</h4>
                      <p className="text-[10px] text-slate-400">Uploader: <strong>{doc.customerName}</strong> | Class: {doc.type}</p>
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

          {/* TAB 5: WORK BOARD TASKS */}
          {activeTab === "tasks" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">My Work Board</h2>
                <p className="text-xs text-slate-400 mt-1">Review, execute, and check off assigned checklist items.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Today's Tasks */}
                <div className="space-y-4">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Today</span>
                  <div className="space-y-3">
                    {tasks.filter(t => t.deadline === "Today").map((task) => (
                      <RNCard key={task.id} hoverEffect={false} className="p-4 space-y-3">
                        <label className="flex items-center gap-2.5 text-xs font-bold text-navy-950 dark:text-white cursor-pointer">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleToggleTaskCompleted(task.id)}
                            className="h-4 w-4 rounded border-navy-200 text-emerald-500 focus:ring-emerald-500/20 cursor-pointer"
                          />
                          <span className={task.completed ? "line-through text-slate-400" : ""}>{task.title}</span>
                        </label>
                        <div className="border-t border-slate-50 dark:border-navy-900 pt-3">
                          <span className="block text-[9px] text-slate-400 font-bold uppercase">Checklist:</span>
                          <ul className="list-disc pl-3 text-[10px] text-slate-400 mt-1 space-y-1">
                            {task.checklist?.map((c: any, i: number) => <li key={i}>{c}</li>)}
                          </ul>
                        </div>
                      </RNCard>
                    ))}
                  </div>
                </div>

                {/* Upcoming */}
                <div className="space-y-4">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Upcoming</span>
                  <div className="space-y-3">
                    {tasks.filter(t => t.deadline === "Tomorrow").map((task) => (
                      <RNCard key={task.id} hoverEffect={false} className="p-4 space-y-3">
                        <label className="flex items-center gap-2.5 text-xs font-bold text-navy-950 dark:text-white cursor-pointer">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleToggleTaskCompleted(task.id)}
                            className="h-4 w-4 rounded border-navy-200 text-emerald-500 focus:ring-emerald-500/20 cursor-pointer"
                          />
                          <span className={task.completed ? "line-through text-slate-400" : ""}>{task.title}</span>
                        </label>
                        <div className="border-t border-slate-50 dark:border-navy-900 pt-3">
                          <span className="block text-[9px] text-slate-400 font-bold uppercase">Checklist:</span>
                          <ul className="list-disc pl-3 text-[10px] text-slate-400 mt-1 space-y-1">
                            {task.checklist?.map((c: any, i: number) => <li key={i}>{c}</li>)}
                          </ul>
                        </div>
                      </RNCard>
                    ))}
                  </div>
                </div>

                {/* Completed */}
                <div className="space-y-4">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Completed</span>
                  <div className="space-y-3">
                    {tasks.filter(t => t.completed).map((task) => (
                      <RNCard key={task.id} hoverEffect={false} className="p-4 opacity-60">
                        <label className="flex items-center gap-2.5 text-xs font-bold text-navy-950 dark:text-white cursor-pointer">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleToggleTaskCompleted(task.id)}
                            className="h-4 w-4 rounded border-navy-200 text-emerald-500 focus:ring-emerald-500/20 cursor-pointer"
                          />
                          <span className="line-through text-slate-400">{task.title}</span>
                        </label>
                      </RNCard>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: MEETINGS CALENDAR */}
          {activeTab === "appointments" && (
            <div className="space-y-6 max-w-xl">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Consultation Calls Calendar</h2>
                <p className="text-xs text-slate-400 mt-1">Review schedule slots and consult topics.</p>
              </div>

              <div className="space-y-4">
                {meetings.map((mtg) => (
                  <RNCard key={mtg.id} hoverEffect={false} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex gap-2 items-center">
                        <RNBadge variant="emerald">Google Meet</RNBadge>
                        <span className="text-[10px] text-slate-400 font-bold">{mtg.date} at {mtg.time}</span>
                      </div>
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{mtg.title}</h4>
                      <p className="text-[10px] text-slate-400">
                        Client: <strong>{mtg.clientName}</strong> | Notes: {mtg.notes}
                      </p>
                    </div>

                    {mtg.link && (
                      <a href={mtg.link} target="_blank" rel="noopener noreferrer">
                        <RNButton variant="outline" className="gap-2 text-xs border-emerald-500 text-emerald-500 hover:bg-emerald-50">
                          <Video className="h-4 w-4" /> Start Meet
                        </RNButton>
                      </a>
                    )}
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: CHAT MESSAGING COMMUNICATIONS */}
          {activeTab === "messages" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Inbox Threads */}
              <div className="lg:col-span-5 space-y-4">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Inbox Threads</span>
                <div className="space-y-3">
                  {chatMessages.map((msg) => (
                    <RNCard 
                      key={msg.id} 
                      onClick={() => setActiveChatSender(msg.sender)}
                      className={`p-4 cursor-pointer relative ${
                        activeChatSender === msg.sender ? "border-emerald-500" : ""
                      }`}
                    >
                      {msg.unread && <span className="absolute top-4 right-4 h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />}
                      <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{msg.sender}</h4>
                      <p className="text-[10px] text-slate-400 truncate mt-1">{msg.text}</p>
                    </RNCard>
                  ))}
                </div>
              </div>

              {/* Chat View */}
              <div className="lg:col-span-7">
                <RNCard hoverEffect={false} className="p-6 flex flex-col justify-between h-[360px]">
                  <div>
                    <div className="flex justify-between items-center border-b dark:border-navy-900 pb-3 mb-4">
                      <h3 className="font-bold text-xs text-navy-950 dark:text-white font-heading">Chat: {activeChatSender}</h3>
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </div>

                    <div className="space-y-4 overflow-y-auto h-[200px] pr-1">
                      {/* Customer text */}
                      <div className="flex flex-col items-start max-w-sm">
                        <span className="block text-[8px] text-slate-400 font-bold uppercase mb-0.5">{activeChatSender}</span>
                        <div className="rounded-2xl rounded-tl-none bg-slate-100 p-3 text-xs text-navy-950 dark:bg-navy-900 dark:text-white">
                          {chatMessages.find(m => m.sender === activeChatSender)?.text || "Active thread."}
                        </div>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSendChatReply} className="flex gap-2 border-t dark:border-navy-900 pt-4">
                    <input
                      type="text"
                      required
                      placeholder={`Reply to ${activeChatSender}...`}
                      value={chatReplyText}
                      onChange={(e) => setChatReplyText(e.target.value)}
                      className="flex-grow rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs text-navy-950 focus:outline-none focus:border-emerald-500 dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                    />
                    <RNButton type="submit" variant="emerald" className="text-xs font-bold px-4 py-2 uppercase">
                      Send
                    </RNButton>
                  </form>
                </RNCard>
              </div>
            </div>
          )}

          {/* TAB 8: PERFORMANCE METRICS */}
          {activeTab === "performance" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">My Performance Scorecard</h2>
                <p className="text-xs text-slate-400 mt-1">Real-time statistics tracking completed filings, processing time, and client feedback.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <RNCard hoverEffect={false} className="p-6 text-center space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Applications Completed</span>
                  <span className="text-3xl font-black text-navy-950 dark:text-white font-heading block">48</span>
                  <span className="text-[10px] text-emerald-500 font-bold block">100% SLA target met</span>
                </RNCard>

                <RNCard hoverEffect={false} className="p-6 text-center space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Average processing speed</span>
                  <span className="text-3xl font-black text-navy-950 dark:text-white font-heading block">6.2 Days</span>
                  <span className="text-[10px] text-emerald-500 font-bold block">Faster than index target (8 days)</span>
                </RNCard>

                <RNCard hoverEffect={false} className="p-6 text-center space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Customer rating</span>
                  <span className="text-3xl font-black text-navy-950 dark:text-white font-heading block">4.9 / 5.0</span>
                  <span className="text-[10px] text-emerald-500 font-bold block">Based on 32 reviews</span>
                </RNCard>
              </div>
            </div>
          )}

          {/* TAB 9: KNOWLEDGE BASE */}
          {activeTab === "knowledge-base" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-black text-navy-950 dark:text-white font-heading">Knowledge Base</h2>
                  <p className="text-xs text-slate-400 mt-1">Search internal SOP guidelines, training document checklists, and government laws.</p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search SOPs..."
                    value={kbQuery}
                    onChange={(e) => setKbQuery(e.target.value)}
                    className="w-full rounded-xl border border-navy-200 bg-white pl-9 pr-4 py-2 text-xs text-navy-950 focus:outline-none focus:border-emerald-500 dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {filteredKb.length > 0 ? (
                  filteredKb.map((art, idx) => (
                    <RNCard key={idx} hoverEffect={false} className="p-5 space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{art.title}</h4>
                        <RNBadge variant="emerald">{art.category}</RNBadge>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">{art.content}</p>
                    </RNCard>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 text-center">No SOP articles match your keywords.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 10: SETTINGS */}
          {activeTab === "settings" && (
            <div className="max-w-xl">
              <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-4">
                <h2 className="text-base font-black text-navy-950 dark:text-white font-heading">Personal Settings</h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Configure status tracking alerts and display preferences.
                </p>
                <div className="space-y-4 border-t border-slate-100 dark:border-navy-900 pt-4">
                  <RNInput label="Officer Display Name" value={user.displayName || ""} disabled />
                  <RNInput label="Secure Contact Email" value={user.email || ""} disabled />
                  <RNInput label="Preferred Support Desk Language" value="English" disabled />
                </div>
              </RNCard>
            </div>
          )}
        </main>
      </div>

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
                  { id: "dashboard", label: "My Workspace", icon: Home },
                  { id: "applications", label: "My Applications", icon: Briefcase },
                  { id: "customers", label: "Assigned Clients", icon: Users },
                  { id: "documents", label: "Documents Desk", icon: FileText },
                  { id: "tasks", label: "Work Board", icon: CheckSquare },
                  { id: "appointments", label: "Meetings Calendar", icon: CalendarRange },
                  { id: "messages", label: "Communications", icon: MessageSquare },
                  { id: "performance", label: "My Performance", icon: Award },
                  { id: "knowledge-base", label: "Knowledge Base", icon: BookOpen },
                  { id: "settings", label: "Settings", icon: Settings },
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => { setActiveTab(link.id as ExecutiveTab); setMobileMenuOpen(false); }}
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
