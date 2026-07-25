"use client";

import { useState, useEffect } from "react";
import { STATIC_SERVICES, STATIC_CATEGORIES } from "@/config/services";

// Data Interfaces
export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  businessName: string;
  service: string;
  source: "Homepage" | "Contact Page" | "Book Consultation" | "WhatsApp" | "Service Page" | "Manual Entry";
  createdDate: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  assignedExecutive: string;
  status: "new" | "contacted" | "qualified" | "converted" | "rejected";
  notes?: string[];
}

export interface Customer {
  id: string;
  photo?: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  gst?: string;
  pan?: string;
  businessType: string;
  state: string;
  city: string;
  status: "active" | "suspended" | "pending";
  assignedExecutive: string;
  createdDate: string;
  totalSpent: number;
}

export interface Application {
  id: string;
  applicationNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceName: string;
  serviceSlug: string;
  status: "submitted" | "doc_verification" | "mca_filing" | "in_progress" | "approved" | "completed" | "rejected";
  currentStage: string;
  progress: number;
  assignedExecutive: string;
  govtFees: number;
  serviceFees: number;
  submittedDate: string;
  lastUpdated: string;
  remarks?: string;
  documents: { id: string; name: string; url: string; status: "pending" | "verified" | "rejected" }[];
}

export interface DocumentItem {
  id: string;
  docName: string;
  docType: "PDF" | "DOCX" | "JPG" | "PNG" | "ZIP";
  customerName: string;
  customerEmail: string;
  serviceName: string;
  uploadedDate: string;
  status: "pending" | "verified" | "rejected";
  fileSize: string;
  version: string;
}

export interface Transaction {
  id: string;
  invoiceNumber: string;
  customerName: string;
  customerEmail: string;
  serviceName: string;
  amount: number;
  gstAmount: number;
  paymentMethod: "Razorpay" | "UPI" | "Credit Card" | "Net Banking" | "Bank Transfer";
  status: "successful" | "pending" | "failed" | "refunded";
  date: string;
}

export interface Executive {
  id: string;
  employeeId: string;
  photo?: string;
  name: string;
  email: string;
  phone: string;
  role: "Legal Officer" | "Operations Manager" | "Senior Executive" | "Compliance Specialist";
  department: "Corporate Legal" | "Taxation & GST" | "IP & Trademarks" | "Customer Support";
  activeApplications: number;
  completedCases: number;
  rating: number;
  availability: "Online" | "Busy" | "Offline";
  attendance: "Present" | "On Leave";
}

export interface BlogItem {
  id: string;
  title: string;
  slug: string;
  author: string;
  category: string;
  status: "draft" | "published" | "scheduled";
  date: string;
  views: number;
  readTime: string;
  summary: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  rating: number;
  quote: string;
  service: string;
  featured: boolean;
  status: "approved" | "pending" | "rejected";
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  priority: number;
  visible: boolean;
  tags: string[];
}

export interface Appointment {
  id: string;
  appointmentId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceName: string;
  date: string;
  timeSlot: string;
  assignedExpert: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  meetingLink?: string;
  createdDate: string;
}

export interface SupportTicket {
  id: string;
  ticketId: string;
  customerName: string;
  customerEmail: string;
  subject: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  status: "open" | "pending" | "resolved" | "closed";
  assignedExecutive: string;
  category: string;
  createdDate: string;
  messages: { sender: string; message: string; timestamp: string; isStaff: boolean }[];
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  target: string;
  ip: string;
  date: string;
  category: "CMS" | "Applications" | "Finance" | "Customers" | "System" | "Leads";
}

export interface SystemSettings {
  companyName: string;
  founderName: string;
  officialEmail: string;
  officialPhone: string;
  whatsappPhone: string;
  address: string;
  businessHours: string;
  instagramUrl: string;
  linkedinUrl: string;
  smtpHost: string;
  smtpPort: string;
  firebaseProjectId: string;
  razorpayKeyId: string;
  googleAnalyticsId: string;
  maintenanceMode: boolean;
  autoAssignLeads: boolean;
  twoFactorAuth: boolean;
}

// Initial Seed Data
const INITIAL_LEADS: Lead[] = [
  {
    id: "lead-101",
    name: "Vikram Sharma",
    phone: "+91 9876543210",
    email: "vikram@techventures.in",
    businessName: "TechVentures Private Limited",
    service: "Private Limited Company",
    source: "Book Consultation",
    createdDate: "Today, 10:30 AM",
    priority: "High",
    assignedExecutive: "Rohan Das",
    status: "new",
    notes: ["Customer requested quick incorporation advice for 2 co-founders."]
  },
  {
    id: "lead-102",
    name: "Ananya Iyer",
    phone: "+91 9812345678",
    email: "ananya@iyerfoods.com",
    businessName: "Iyer Gourmet Foods",
    service: "FSSAI Registration",
    source: "Contact Page",
    createdDate: "Today, 09:15 AM",
    priority: "Medium",
    assignedExecutive: "Anjali Sharma",
    status: "contacted",
    notes: ["Called customer. Needs state FSSAI license for Cloud Kitchen."]
  },
  {
    id: "lead-103",
    name: "Rajesh Kulkarni",
    phone: "+91 9765432109",
    email: "rajesh@kulkarni-logistics.in",
    businessName: "Kulkarni Logistics LLP",
    service: "Limited Liability Partnership (LLP)",
    source: "Homepage",
    createdDate: "Yesterday, 04:45 PM",
    priority: "Urgent",
    assignedExecutive: "Rahul Verma",
    status: "qualified",
    notes: ["Draft Partnership Deed pending customer review."]
  },
  {
    id: "lead-104",
    name: "Priya Reddy",
    phone: "+91 9988776655",
    email: "priya@reddycreatives.com",
    businessName: "Reddy Creative Studio",
    service: "Trademark Registration",
    source: "WhatsApp",
    createdDate: "Yesterday, 02:10 PM",
    priority: "Low",
    assignedExecutive: "Unassigned",
    status: "new",
    notes: ["Inquired about Class 35 Trademark filing."]
  }
];

const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "cust-201",
    name: "Aarav Patel",
    email: "aarav@patelenterprises.com",
    phone: "+91 9898989898",
    company: "Patel Green Energy Pvt Ltd",
    gst: "36AAAAA0000A1Z5",
    pan: "ABCDE1234F",
    businessType: "Private Limited Company",
    state: "Telangana",
    city: "Hyderabad",
    status: "active",
    assignedExecutive: "Rohan Das",
    createdDate: "2026-06-15",
    totalSpent: 14999
  },
  {
    id: "cust-202",
    name: "Meera Nair",
    email: "meera@nairdesigns.in",
    phone: "+91 9797979797",
    company: "Nair Apparel Studio",
    gst: "36BBBBB1111B1Z2",
    pan: "FGHIJ5678K",
    businessType: "Proprietorship",
    state: "Telangana",
    city: "Secunderabad",
    status: "active",
    assignedExecutive: "Anjali Sharma",
    createdDate: "2026-07-01",
    totalSpent: 4999
  }
];

const INITIAL_APPLICATIONS: Application[] = [
  {
    id: "app-301",
    applicationNumber: "RN-2026-8812",
    customerName: "Aarav Patel",
    customerEmail: "aarav@patelenterprises.com",
    customerPhone: "+91 9898989898",
    serviceName: "Private Limited Company Incorporation",
    serviceSlug: "private-limited-company",
    status: "mca_filing",
    currentStage: "SPICe+ Part B Submitted to MCA",
    progress: 75,
    assignedExecutive: "Rohan Das",
    govtFees: 2500,
    serviceFees: 4999,
    submittedDate: "2026-07-18",
    lastUpdated: "Today, 11:00 AM",
    remarks: "Name SPICe+ Part A approved. Resubmitted Part B with Director DSCs.",
    documents: [
      { id: "doc-1", name: "PAN Card - Director 1", url: "#", status: "verified" },
      { id: "doc-2", name: "Aadhaar Card - Director 1", url: "#", status: "verified" },
      { id: "doc-3", name: "Registered Office NOC & Utility Bill", url: "#", status: "verified" }
    ]
  },
  {
    id: "app-302",
    applicationNumber: "RN-2026-8819",
    customerName: "Meera Nair",
    customerEmail: "meera@nairdesigns.in",
    customerPhone: "+91 9797979797",
    serviceName: "GST Registration",
    serviceSlug: "gst-registration",
    status: "approved",
    currentStage: "GSTIN Certificate Issued by Tax Portal",
    progress: 100,
    assignedExecutive: "Anjali Sharma",
    govtFees: 0,
    serviceFees: 1499,
    submittedDate: "2026-07-10",
    lastUpdated: "2026-07-15",
    remarks: "GSTIN 36BBBBB1111B1Z2 generated successfully.",
    documents: [
      { id: "doc-4", name: "Proprietor PAN & Photo", url: "#", status: "verified" },
      { id: "doc-5", name: "Rental Agreement & Electricity Bill", url: "#", status: "verified" }
    ]
  }
];

const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: "doc-item-1",
    docName: "Director_PAN_Aarav.pdf",
    docType: "PDF",
    customerName: "Aarav Patel",
    customerEmail: "aarav@patelenterprises.com",
    serviceName: "Private Limited Company",
    uploadedDate: "2026-07-18",
    status: "verified",
    fileSize: "1.2 MB",
    version: "v1.0"
  },
  {
    id: "doc-item-2",
    docName: "Office_Utility_Bill.png",
    docType: "PNG",
    customerName: "Aarav Patel",
    customerEmail: "aarav@patelenterprises.com",
    serviceName: "Private Limited Company",
    uploadedDate: "2026-07-19",
    status: "pending",
    fileSize: "840 KB",
    version: "v1.1"
  }
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-401",
    invoiceNumber: "INV-2026-0941",
    customerName: "Aarav Patel",
    customerEmail: "aarav@patelenterprises.com",
    serviceName: "Private Limited Company Setup",
    amount: 7499,
    gstAmount: 1350,
    paymentMethod: "Razorpay",
    status: "successful",
    date: "2026-07-18"
  },
  {
    id: "tx-402",
    invoiceNumber: "INV-2026-0932",
    customerName: "Meera Nair",
    customerEmail: "meera@nairdesigns.in",
    serviceName: "GST Registration Standard",
    amount: 1499,
    gstAmount: 270,
    paymentMethod: "UPI",
    status: "successful",
    date: "2026-07-10"
  }
];

const INITIAL_EXECUTIVES: Executive[] = [
  {
    id: "exec-501",
    employeeId: "RN-EMP-101",
    name: "Rohan Das",
    email: "rohan.das@registrationnetwork.com",
    phone: "+91 9000011111",
    role: "Legal Officer",
    department: "Corporate Legal",
    activeApplications: 8,
    completedCases: 142,
    rating: 4.9,
    availability: "Online",
    attendance: "Present"
  },
  {
    id: "exec-502",
    employeeId: "RN-EMP-102",
    name: "Anjali Sharma",
    email: "anjali.sharma@registrationnetwork.com",
    phone: "+91 9000022222",
    role: "Compliance Specialist",
    department: "Taxation & GST",
    activeApplications: 5,
    completedCases: 98,
    rating: 4.8,
    availability: "Online",
    attendance: "Present"
  },
  {
    id: "exec-503",
    employeeId: "RN-EMP-103",
    name: "Rahul Verma",
    email: "rahul.verma@registrationnetwork.com",
    phone: "+91 9000033333",
    role: "Senior Executive",
    department: "IP & Trademarks",
    activeApplications: 3,
    completedCases: 76,
    rating: 4.7,
    availability: "Busy",
    attendance: "Present"
  }
];

const INITIAL_BLOGS: BlogItem[] = [
  {
    id: "blog-601",
    title: "Complete Guide to Private Limited Company Incorporation in India (2026 Rules)",
    slug: "guide-private-limited-company-incorporation-2026",
    author: "Mohammed Bilal Ahmed",
    category: "Business Registration",
    status: "published",
    date: "2026-07-15",
    views: 1240,
    readTime: "6 min read",
    summary: "Everything Indian founders need to know about MCA SPICe+ forms, Director Identification Numbers (DIN), Digital Signature Certificates (DSC), and statutory timelines."
  },
  {
    id: "blog-602",
    title: "GST Threshold Limits & Mandatory E-Invoicing Rules Explained",
    slug: "gst-threshold-limits-e-invoicing-rules",
    author: "Anjali Sharma",
    category: "Taxation & GST",
    status: "published",
    date: "2026-07-10",
    views: 890,
    readTime: "4 min read",
    summary: "Understand whether your business needs GST registration, composition scheme benefits, and penal consequences of late filings."
  }
];

const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-701",
    name: "Aarav Patel",
    company: "Patel Green Energy Pvt Ltd",
    rating: 5,
    quote: "RegistrationNetwork incorporated our company in less than 6 business days. Smooth process, transparent MCA fee breakdown, and super responsive legal officers!",
    service: "Private Limited Company",
    featured: true,
    status: "approved",
    date: "2026-07-20"
  },
  {
    id: "test-702",
    name: "Meera Nair",
    company: "Nair Apparel Studio",
    rating: 5,
    quote: "Got my GSTIN issued in 48 hours without visiting any tax office. The team guided me on document requirements perfectly.",
    service: "GST Registration",
    featured: true,
    status: "approved",
    date: "2026-07-16"
  }
];

const INITIAL_FAQS: FAQItem[] = [
  {
    id: "faq-801",
    question: "How long does it take to register a Private Limited Company in India?",
    answer: "With RegistrationNetwork, company incorporation typically takes 5 to 7 business days, depending on MCA name approval speed and document verification.",
    category: "Business Registration",
    priority: 1,
    visible: true,
    tags: ["incorporation", "mca", "pvt ltd", "timeline"]
  },
  {
    id: "faq-802",
    question: "What documents are required for GST Registration?",
    answer: "You need PAN Card, Aadhaar Card, Passport Size Photo of Proprietor/Directors, Bank Account details (cancelled cheque), and Registered Office Address proof (utility bill + NOC or rental agreement).",
    category: "Taxation & GST",
    priority: 2,
    visible: true,
    tags: ["gst", "documents", "tax"]
  }
];

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "apt-901",
    appointmentId: "RN-APT-3012",
    customerName: "Vikram Sharma",
    customerEmail: "vikram@techventures.in",
    customerPhone: "+91 9876543210",
    serviceName: "Private Limited Company Consultation",
    date: "2026-07-26",
    timeSlot: "11:30 AM – 12:30 PM",
    assignedExpert: "Rohan Das",
    status: "confirmed",
    meetingLink: "https://meet.google.com/rn-consult-tech",
    createdDate: "Today, 10:35 AM"
  },
  {
    id: "apt-902",
    appointmentId: "RN-APT-3013",
    customerName: "Sanjay Kumar",
    customerEmail: "sanjay@sktrading.in",
    customerPhone: "+91 9822334455",
    serviceName: "Import Export Code (IEC) Advisory",
    date: "2026-07-26",
    timeSlot: "02:00 PM – 03:00 PM",
    assignedExpert: "Rahul Verma",
    status: "pending",
    meetingLink: "https://meet.google.com/rn-consult-iec",
    createdDate: "Today, 08:20 AM"
  }
];

const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: "tkt-1001",
    ticketId: "RN-TKT-551",
    customerName: "Aarav Patel",
    customerEmail: "aarav@patelenterprises.com",
    subject: "Query regarding Director Identification Number (DIN) allotment",
    priority: "Medium",
    status: "open",
    assignedExecutive: "Rohan Das",
    category: "Company Registration",
    createdDate: "Today, 09:00 AM",
    messages: [
      { sender: "Aarav Patel", message: "Hi, has our DIN allotment been approved by MCA?", timestamp: "09:00 AM", isStaff: false },
      { sender: "Rohan Das", message: "Hello Aarav! Yes, DIN allotment is attached to SPICe+ Part B. It will be issued along with the Certificate of Incorporation.", timestamp: "09:30 AM", isStaff: true }
    ]
  }
];

const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: "log-1",
    user: "Mohammed Bilal Ahmed (Founder)",
    action: "LoggedIn to Platform Command Center",
    target: "Admin Security",
    ip: "103.15.22.4",
    date: "Today, 08:00 AM",
    category: "System"
  },
  {
    id: "log-2",
    user: "Rohan Das (Legal Officer)",
    action: "Updated Application Stage to MCA Filing (RN-2026-8812)",
    target: "Applications Logs",
    ip: "103.15.22.18",
    date: "Today, 11:00 AM",
    category: "Applications"
  }
];

const INITIAL_SETTINGS: SystemSettings = {
  companyName: "RegistrationNetwork",
  founderName: "Mohammed Bilal Ahmed",
  officialEmail: "registrationnetwork@gmail.com",
  officialPhone: "+91 9010588450",
  whatsappPhone: "+91 9010588450",
  address: "Beside NMDC - Vijaya Nagar Colony Road, NMDC Colony, Venkatadri Colony, Masab Tank, Hyderabad, Telangana – 500006",
  businessHours: "10:00 AM – 9:00 PM (Monday to Saturday)",
  instagramUrl: "https://www.instagram.com/registrationnetwork.com_/",
  linkedinUrl: "https://www.linkedin.com/in/mohammed-bilal-ahmed-057bab37a",
  smtpHost: "smtp.gmail.com",
  smtpPort: "587",
  firebaseProjectId: "registration-network-prod",
  razorpayKeyId: "rzp_live_RN9010588450",
  googleAnalyticsId: "G-RN2026GLOBAL",
  maintenanceMode: false,
  autoAssignLeads: true,
  twoFactorAuth: true
};

export function useAdminDataStore() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [executives, setExecutives] = useState<Executive[]>([]);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [settings, setSettings] = useState<SystemSettings>(INITIAL_SETTINGS);
  const [services, setServices] = useState<any[]>(STATIC_SERVICES);
  const [categories, setCategories] = useState<any[]>(STATIC_CATEGORIES);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize from LocalStorage or Seed Data
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const savedStore = localStorage.getItem("rn_enterprise_admin_store");
      if (savedStore) {
        const parsed = JSON.parse(savedStore);
        setLeads(parsed.leads || INITIAL_LEADS);
        setCustomers(parsed.customers || INITIAL_CUSTOMERS);
        setApplications(parsed.applications || INITIAL_APPLICATIONS);
        setDocuments(parsed.documents || INITIAL_DOCUMENTS);
        setTransactions(parsed.transactions || INITIAL_TRANSACTIONS);
        setExecutives(parsed.executives || INITIAL_EXECUTIVES);
        setBlogs(parsed.blogs || INITIAL_BLOGS);
        setTestimonials(parsed.testimonials || INITIAL_TESTIMONIALS);
        setFaqs(parsed.faqs || INITIAL_FAQS);
        setAppointments(parsed.appointments || INITIAL_APPOINTMENTS);
        setTickets(parsed.tickets || INITIAL_TICKETS);
        setAuditLogs(parsed.auditLogs || INITIAL_AUDIT_LOGS);
        setSettings(parsed.settings || INITIAL_SETTINGS);
        setServices(parsed.services || STATIC_SERVICES);
        setCategories(parsed.categories || STATIC_CATEGORIES);
      } else {
        setLeads(INITIAL_LEADS);
        setCustomers(INITIAL_CUSTOMERS);
        setApplications(INITIAL_APPLICATIONS);
        setDocuments(INITIAL_DOCUMENTS);
        setTransactions(INITIAL_TRANSACTIONS);
        setExecutives(INITIAL_EXECUTIVES);
        setBlogs(INITIAL_BLOGS);
        setTestimonials(INITIAL_TESTIMONIALS);
        setFaqs(INITIAL_FAQS);
        setAppointments(INITIAL_APPOINTMENTS);
        setTickets(INITIAL_TICKETS);
        setAuditLogs(INITIAL_AUDIT_LOGS);
        setSettings(INITIAL_SETTINGS);
        setServices(STATIC_SERVICES);
        setCategories(STATIC_CATEGORIES);
      }
    } catch (e) {
      console.warn("Failed to read admin store from localStorage:", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to LocalStorage & Sync to Customer Dashboard Whenever State Changes
  useEffect(() => {
    if (!isLoaded || typeof window === "undefined") return;

    const dataToSave = {
      leads,
      customers,
      applications,
      documents,
      transactions,
      executives,
      blogs,
      testimonials,
      faqs,
      appointments,
      tickets,
      auditLogs,
      settings,
      services,
      categories
    };

    localStorage.setItem("rn_enterprise_admin_store", JSON.stringify(dataToSave));

    // Also sync applications to customer dashboard key `rn_user_applications`
    try {
      localStorage.setItem("rn_user_applications", JSON.stringify(applications));
    } catch (err) {
      console.warn("Error syncing applications to customer dashboard key:", err);
    }
  }, [
    isLoaded,
    leads,
    customers,
    applications,
    documents,
    transactions,
    executives,
    blogs,
    testimonials,
    faqs,
    appointments,
    tickets,
    auditLogs,
    settings,
    services,
    categories
  ]);

  // Helper log generator
  const logAuditAction = (action: string, target: string, category: AuditLog["category"]) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      user: "Mohammed Bilal Ahmed (Founder)",
      action,
      target,
      ip: "103.15.22.4",
      date: "Just Now",
      category
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Mutative Operations
  const addLead = (newLead: Omit<Lead, "id" | "createdDate">) => {
    const leadObj: Lead = {
      ...newLead,
      id: `lead-${Date.now()}`,
      createdDate: "Just Now"
    };
    setLeads((prev) => [leadObj, ...prev]);
    logAuditAction(`Added new lead: ${leadObj.name}`, "Leads Desk", "Leads");
  };

  const updateLeadStatus = (id: string, status: Lead["status"], assignedExecutive?: string) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              status,
              ...(assignedExecutive ? { assignedExecutive } : {})
            }
          : l
      )
    );
    logAuditAction(`Updated lead status to '${status}'`, "Leads Desk", "Leads");
  };

  const convertLeadToCustomer = (leadId: string) => {
    const lead = leads.find((l) => l.id === leadId);
    if (!lead) return;

    const newCustomer: Customer = {
      id: `cust-${Date.now()}`,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      company: lead.businessName,
      businessType: "Private Limited Company",
      state: "Telangana",
      city: "Hyderabad",
      status: "active",
      assignedExecutive: lead.assignedExecutive !== "Unassigned" ? lead.assignedExecutive : "Rohan Das",
      createdDate: new Date().toISOString().split("T")[0],
      totalSpent: 0
    };

    setCustomers((prev) => [newCustomer, ...prev]);
    updateLeadStatus(leadId, "converted");
    logAuditAction(`Converted lead '${lead.name}' to active customer record`, "Customers CRM", "Customers");
  };

  const updateApplicationStage = (
    id: string,
    status: Application["status"],
    stage: string,
    progress: number,
    remarks?: string
  ) => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              currentStage: stage,
              progress,
              lastUpdated: "Just Now",
              ...(remarks ? { remarks } : {})
            }
          : a
      )
    );
    logAuditAction(`Updated application '${id}' stage to '${stage}' (${progress}%)`, "Application Logs", "Applications");
  };

  const verifyDocument = (id: string, status: "verified" | "rejected") => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
    logAuditAction(`Document '${id}' set to ${status}`, "Document Vault", "CMS");
  };

  const addService = (serviceObj: any) => {
    setServices((prev) => [serviceObj, ...prev]);
    logAuditAction(`Created new service: ${serviceObj.title}`, "Services CMS", "CMS");
  };

  const updateServicePrice = (serviceId: string, newPrice: number) => {
    setServices((prev) =>
      prev.map((s) => {
        if (s.id === serviceId && s.pricingPlans && s.pricingPlans.length > 0) {
          const updatedPlans = [...s.pricingPlans];
          updatedPlans[0].price = newPrice;
          return { ...s, pricingPlans: updatedPlans };
        }
        return s;
      })
    );
    logAuditAction(`Updated price for service '${serviceId}' to ₹${newPrice}`, "Services CMS", "CMS");
  };

  const deleteService = (serviceId: string) => {
    setServices((prev) => prev.filter((s) => s.id !== serviceId));
    logAuditAction(`Deleted service '${serviceId}'`, "Services CMS", "CMS");
  };

  const updateAppointmentStatus = (id: string, status: Appointment["status"]) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    logAuditAction(`Appointment '${id}' marked as ${status}`, "Appointments Desk", "System");
  };

  const addBlog = (blogObj: Omit<BlogItem, "id" | "date" | "views">) => {
    const post: BlogItem = {
      ...blogObj,
      id: `blog-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      views: 1
    };
    setBlogs((prev) => [post, ...prev]);
    logAuditAction(`Published new blog: ${post.title}`, "Blog CMS", "CMS");
  };

  const updateTicketStatus = (id: string, status: SupportTicket["status"]) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    logAuditAction(`Ticket '${id}' set to ${status}`, "Support Desk", "System");
  };

  return {
    isLoaded,
    leads,
    customers,
    applications,
    documents,
    transactions,
    executives,
    blogs,
    testimonials,
    faqs,
    appointments,
    tickets,
    auditLogs,
    settings,
    services,
    categories,
    // Operations
    addLead,
    updateLeadStatus,
    convertLeadToCustomer,
    updateApplicationStage,
    verifyDocument,
    addService,
    updateServicePrice,
    deleteService,
    updateAppointmentStatus,
    addBlog,
    updateTicketStatus,
    setSettings,
    logAuditAction
  };
}
