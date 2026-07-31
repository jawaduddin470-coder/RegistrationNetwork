"use client";

import { useState, useEffect } from "react";
import { 
  collection, 
  doc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  getDocs 
} from "firebase/firestore";
import { db } from "@/firebase/config";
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
  govtFees?: number;
  serviceFees?: number;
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

// Initial Seed Data for Firebase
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
    currentStage: "SPICe+ Part B MCA Submission",
    progress: 75,
    assignedExecutive: "Rohan Das",
    submittedDate: "2026-07-18",
    lastUpdated: "Today, 11:30 AM",
    remarks: "MCA Name approval granted (RUN SRN: N881203). Final SPICe+ Part B uploaded.",
    documents: [
      { id: "doc-1", name: "PAN Card of Director 1", url: "#", status: "verified" },
      { id: "doc-2", name: "Aadhaar Card of Director 2", url: "#", status: "verified" },
      { id: "doc-3", name: "Registered Address Utility Bill", url: "#", status: "verified" }
    ]
  },
  {
    id: "app-302",
    applicationNumber: "RN-2026-8815",
    customerName: "Meera Nair",
    customerEmail: "meera@nairdesigns.in",
    customerPhone: "+91 9797979797",
    serviceName: "GST Registration",
    serviceSlug: "gst-registration",
    status: "completed",
    currentStage: "GSTIN Allotment & Certificate Download",
    progress: 100,
    assignedExecutive: "Anjali Sharma",
    submittedDate: "2026-07-12",
    lastUpdated: "2026-07-14",
    remarks: "GSTIN Issued: 36BBBBB1111B1Z2. Registration Certificate uploaded to portal.",
    documents: [
      { id: "doc-4", name: "Rental Agreement & NOC", url: "#", status: "verified" }
    ]
  }
];

const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: "doc-101",
    docName: "Director 1 PAN Card.pdf",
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
    id: "doc-102",
    docName: "Registered Office Rental Agreement.pdf",
    docType: "PDF",
    customerName: "Meera Nair",
    customerEmail: "meera@nairdesigns.in",
    serviceName: "GST Registration",
    uploadedDate: "2026-07-12",
    status: "verified",
    fileSize: "2.4 MB",
    version: "v1.1"
  }
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-401",
    invoiceNumber: "INV-RN-2026-091",
    customerName: "Aarav Patel",
    customerEmail: "aarav@patelenterprises.com",
    serviceName: "Private Limited Company Incorporation",
    amount: 14999,
    gstAmount: 2288,
    paymentMethod: "Razorpay",
    status: "successful",
    date: "2026-07-18"
  },
  {
    id: "tx-402",
    invoiceNumber: "INV-RN-2026-092",
    customerName: "Meera Nair",
    customerEmail: "meera@nairdesigns.in",
    serviceName: "GST Registration",
    amount: 4999,
    gstAmount: 762,
    paymentMethod: "UPI",
    status: "successful",
    date: "2026-07-12"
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
      { sender: "Rohan Das", message: "Hello Aarav! Yes, DIN allotment is attached to SPICe+ Part B.", timestamp: "09:30 AM", isStaff: true }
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
  }
];

const INITIAL_SETTINGS: SystemSettings = {
  companyName: "RegistrationNetwork",
  founderName: "Mohammed Bilal Ahmed",
  officialEmail: "registrationnetwork@gmail.com",
  officialPhone: "+91 9010588450",
  whatsappPhone: "+91 9010588450",
  address: "Beside NMDC - Vijaya Nagar Colony Road, Masab Tank, Hyderabad, Telangana – 500006",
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

  // Firestore Realtime Synchronization via onSnapshot
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Helper for syncing Firestore collection
    const syncCollection = (
      collName: string, 
      setter: (items: any[]) => void, 
      initialSeed: any[]
    ) => {
      const collRef = collection(db, collName);
      return onSnapshot(
        collRef, 
        (snapshot) => {
          if (snapshot.empty && initialSeed && initialSeed.length > 0) {
            // Seed initial data to Firestore if collection is empty
            initialSeed.forEach((item) => {
              const docId = item.id || `doc-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
              setDoc(doc(db, collName, docId), item).catch(console.warn);
            });
            setter(initialSeed);
          } else {
            const list: any[] = [];
            snapshot.forEach((docSnap) => {
              list.push({ ...docSnap.data(), id: docSnap.id });
            });
            setter(list);
          }
        }, 
        (error) => {
          console.warn(`Firestore onSnapshot fallback for '${collName}':`, error);
          // Fallback to local storage or initial seed
          try {
            const saved = localStorage.getItem(`rn_${collName}`);
            if (saved) setter(JSON.parse(saved));
            else setter(initialSeed);
          } catch (e) {
            setter(initialSeed);
          }
        }
      );
    };

    const unsubLeads = syncCollection("leads", setLeads, INITIAL_LEADS);
    const unsubCustomers = syncCollection("customers", setCustomers, INITIAL_CUSTOMERS);
    const unsubApplications = syncCollection("applications", setApplications, INITIAL_APPLICATIONS);
    const unsubDocuments = syncCollection("documents", setDocuments, INITIAL_DOCUMENTS);
    const unsubTransactions = syncCollection("transactions", setTransactions, INITIAL_TRANSACTIONS);
    const unsubExecutives = syncCollection("executives", setExecutives, INITIAL_EXECUTIVES);
    const unsubBlogs = syncCollection("blogs", setBlogs, INITIAL_BLOGS);
    const unsubTestimonials = syncCollection("testimonials", setTestimonials, INITIAL_TESTIMONIALS);
    const unsubFaqs = syncCollection("faqs", setFaqs, INITIAL_FAQS);
    const unsubAppointments = syncCollection("appointments", setAppointments, INITIAL_APPOINTMENTS);
    const unsubTickets = syncCollection("tickets", setTickets, INITIAL_TICKETS);
    const unsubAuditLogs = syncCollection("audit_logs", setAuditLogs, INITIAL_AUDIT_LOGS);
    const unsubServices = syncCollection("services", setServices, STATIC_SERVICES);
    const unsubCategories = syncCollection("categories", setCategories, STATIC_CATEGORIES);

    // Sync settings document
    const unsubSettings = onSnapshot(
      doc(db, "settings", "system"),
      (docSnap) => {
        if (docSnap.exists()) {
          setSettings(docSnap.data() as SystemSettings);
        } else {
          setDoc(doc(db, "settings", "system"), INITIAL_SETTINGS).catch(console.warn);
          setSettings(INITIAL_SETTINGS);
        }
      },
      () => setSettings(INITIAL_SETTINGS)
    );

    setIsLoaded(true);

    return () => {
      unsubLeads();
      unsubCustomers();
      unsubApplications();
      unsubDocuments();
      unsubTransactions();
      unsubExecutives();
      unsubBlogs();
      unsubTestimonials();
      unsubFaqs();
      unsubAppointments();
      unsubTickets();
      unsubAuditLogs();
      unsubServices();
      unsubCategories();
      unsubSettings();
    };
  }, []);

  // Sync to local storage & customer portal key for offline responsiveness
  useEffect(() => {
    if (!isLoaded || typeof window === "undefined") return;

    try {
      localStorage.setItem("rn_user_applications", JSON.stringify(applications));
      localStorage.setItem("rn_leads", JSON.stringify(leads));
      localStorage.setItem("rn_customers", JSON.stringify(customers));
      localStorage.setItem("rn_services", JSON.stringify(services));
      localStorage.setItem("rn_categories", JSON.stringify(categories));
    } catch (err) {
      console.warn("Error caching state to localStorage:", err);
    }
  }, [isLoaded, applications, leads, customers, services, categories]);

  // Firestore Audit Logger
  const logAuditAction = async (action: string, target: string, category: AuditLog["category"]) => {
    const logId = `log-${Date.now()}`;
    const newLog: AuditLog = {
      id: logId,
      user: "Mohammed Bilal Ahmed (Founder)",
      action,
      target,
      ip: "103.15.22.4",
      date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      category
    };
    try {
      await setDoc(doc(db, "audit_logs", logId), newLog);
    } catch (err) {
      setAuditLogs((prev) => [newLog, ...prev]);
    }
  };

  // Firestore CRUD Operations
  const addLead = async (newLead: Omit<Lead, "id" | "createdDate">) => {
    const leadId = `lead-${Date.now()}`;
    const leadObj: Lead = {
      ...newLead,
      id: leadId,
      createdDate: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    };
    try {
      await setDoc(doc(db, "leads", leadId), leadObj);
    } catch (e) {
      setLeads((prev) => [leadObj, ...prev]);
    }
    logAuditAction(`Added new lead: ${leadObj.name}`, "Leads Desk", "Leads");
  };

  const updateLeadStatus = async (id: string, status: Lead["status"], assignedExecutive?: string) => {
    try {
      const updateData: any = { status };
      if (assignedExecutive) updateData.assignedExecutive = assignedExecutive;
      await updateDoc(doc(db, "leads", id), updateData);
    } catch (e) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status, ...(assignedExecutive ? { assignedExecutive } : {}) } : l))
      );
    }
    logAuditAction(`Updated lead '${id}' status to '${status}'`, "Leads Desk", "Leads");
  };

  const convertLeadToCustomer = async (leadId: string) => {
    const lead = leads.find((l) => l.id === leadId);
    if (!lead) return;

    const customerId = `cust-${Date.now()}`;
    const newCustomer: Customer = {
      id: customerId,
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

    try {
      await setDoc(doc(db, "customers", customerId), newCustomer);
      await updateDoc(doc(db, "leads", leadId), { status: "converted" });
    } catch (e) {
      setCustomers((prev) => [newCustomer, ...prev]);
      updateLeadStatus(leadId, "converted");
    }
    logAuditAction(`Converted lead '${lead.name}' to active customer record`, "Customers CRM", "Customers");
  };

  const addCustomer = async (custData: Omit<Customer, "id">) => {
    const custId = `cust-${Date.now()}`;
    const custObj: Customer = { ...custData, id: custId };
    try {
      await setDoc(doc(db, "customers", custId), custObj);
    } catch (e) {
      setCustomers((prev) => [custObj, ...prev]);
    }
    logAuditAction(`Created new customer profile: ${custObj.name}`, "Customers CRM", "Customers");
  };

  const updateCustomer = async (id: string, updateData: Partial<Customer>) => {
    try {
      await updateDoc(doc(db, "customers", id), updateData);
    } catch (e) {
      setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...updateData } : c)));
    }
    logAuditAction(`Updated customer profile '${id}'`, "Customers CRM", "Customers");
  };

  const deleteCustomer = async (id: string) => {
    try {
      await deleteDoc(doc(db, "customers", id));
    } catch (e) {
      setCustomers((prev) => prev.filter((c) => c.id !== id));
    }
    logAuditAction(`Deleted customer record '${id}'`, "Customers CRM", "Customers");
  };

  const updateApplicationStage = async (
    id: string,
    status: Application["status"],
    stage: string,
    progress: number,
    remarks?: string
  ) => {
    try {
      const updateObj: any = {
        status,
        currentStage: stage,
        progress,
        lastUpdated: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
      };
      if (remarks) updateObj.remarks = remarks;
      await updateDoc(doc(db, "applications", id), updateObj);
    } catch (e) {
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status, currentStage: stage, progress, ...(remarks ? { remarks } : {}) } : a))
      );
    }
    logAuditAction(`Updated application '${id}' stage to '${stage}' (${progress}%)`, "Application Logs", "Applications");
  };

  const verifyDocument = async (id: string, status: "verified" | "rejected") => {
    try {
      await updateDoc(doc(db, "documents", id), { status });
    } catch (e) {
      setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
    }
    logAuditAction(`Document '${id}' set to ${status}`, "Document Vault", "CMS");
  };

  const addService = async (serviceObj: any) => {
    const srvId = serviceObj.id || `srv-${Date.now()}`;
    const cleanService = { ...serviceObj, id: srvId };
    delete cleanService.price; // Remove price attribute if present
    delete cleanService.pricingPlans;

    try {
      await setDoc(doc(db, "services", srvId), cleanService);
    } catch (e) {
      setServices((prev) => [cleanService, ...prev]);
    }
    logAuditAction(`Created service '${cleanService.title}' in Services CMS`, "Services CMS", "CMS");
  };

  const deleteService = async (serviceId: string) => {
    try {
      await deleteDoc(doc(db, "services", serviceId));
    } catch (e) {
      setServices((prev) => prev.filter((s) => s.id !== serviceId));
    }
    logAuditAction(`Deleted service '${serviceId}' from Services CMS`, "Services CMS", "CMS");
  };

  const addCategory = async (catObj: any) => {
    const catId = catObj.id || `cat-${Date.now()}`;
    const categoryItem = { ...catObj, id: catId };
    try {
      await setDoc(doc(db, "categories", catId), categoryItem);
    } catch (e) {
      setCategories((prev) => [categoryItem, ...prev]);
    }
    logAuditAction(`Created category '${categoryItem.name}' in Categories CMS`, "CMS", "CMS");
  };

  const deleteCategory = async (catId: string) => {
    try {
      await deleteDoc(doc(db, "categories", catId));
    } catch (e) {
      setCategories((prev) => prev.filter((c) => c.id !== catId));
    }
    logAuditAction(`Deleted category '${catId}'`, "CMS", "CMS");
  };

  const updateAppointmentStatus = async (id: string, status: Appointment["status"]) => {
    try {
      await updateDoc(doc(db, "appointments", id), { status });
    } catch (e) {
      setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    }
    logAuditAction(`Appointment '${id}' marked as ${status}`, "Appointments Desk", "System");
  };

  const addBlog = async (blogObj: Omit<BlogItem, "id" | "date" | "views">) => {
    const blogId = `blog-${Date.now()}`;
    const post: BlogItem = {
      ...blogObj,
      id: blogId,
      date: new Date().toISOString().split("T")[0],
      views: 1
    };
    try {
      await setDoc(doc(db, "blogs", blogId), post);
    } catch (e) {
      setBlogs((prev) => [post, ...prev]);
    }
    logAuditAction(`Published blog: ${post.title}`, "Blog CMS", "CMS");
  };

  const deleteBlog = async (blogId: string) => {
    try {
      await deleteDoc(doc(db, "blogs", blogId));
    } catch (e) {
      setBlogs((prev) => prev.filter((b) => b.id !== blogId));
    }
    logAuditAction(`Deleted blog '${blogId}'`, "Blog CMS", "CMS");
  };

  const addFAQ = async (faqObj: Omit<FAQItem, "id">) => {
    const faqId = `faq-${Date.now()}`;
    const faqItem: FAQItem = { ...faqObj, id: faqId };
    try {
      await setDoc(doc(db, "faqs", faqId), faqItem);
    } catch (e) {
      setFaqs((prev) => [faqItem, ...prev]);
    }
    logAuditAction(`Added new FAQ: ${faqItem.question}`, "FAQ CMS", "CMS");
  };

  const deleteFAQ = async (faqId: string) => {
    try {
      await deleteDoc(doc(db, "faqs", faqId));
    } catch (e) {
      setFaqs((prev) => prev.filter((f) => f.id !== faqId));
    }
    logAuditAction(`Deleted FAQ '${faqId}'`, "FAQ CMS", "CMS");
  };

  const addTestimonial = async (testObj: Omit<TestimonialItem, "id" | "date">) => {
    const testId = `test-${Date.now()}`;
    const item: TestimonialItem = {
      ...testObj,
      id: testId,
      date: new Date().toISOString().split("T")[0]
    };
    try {
      await setDoc(doc(db, "testimonials", testId), item);
    } catch (e) {
      setTestimonials((prev) => [item, ...prev]);
    }
    logAuditAction(`Added testimonial from '${item.name}'`, "Testimonials CMS", "CMS");
  };

  const updateTestimonialStatus = async (id: string, status: TestimonialItem["status"]) => {
    try {
      await updateDoc(doc(db, "testimonials", id), { status });
    } catch (e) {
      setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    }
    logAuditAction(`Testimonial '${id}' set to ${status}`, "Testimonials CMS", "CMS");
  };

  const deleteTestimonial = async (id: string) => {
    try {
      await deleteDoc(doc(db, "testimonials", id));
    } catch (e) {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
    }
    logAuditAction(`Deleted testimonial '${id}'`, "Testimonials CMS", "CMS");
  };

  const addExecutive = async (execData: Omit<Executive, "id">) => {
    const execId = `exec-${Date.now()}`;
    const execObj: Executive = { ...execData, id: execId };
    try {
      await setDoc(doc(db, "executives", execId), execObj);
    } catch (e) {
      setExecutives((prev) => [execObj, ...prev]);
    }
    logAuditAction(`Added executive: ${execObj.name}`, "Executives Registry", "System");
  };

  const updateExecutive = async (id: string, updateData: Partial<Executive>) => {
    try {
      await updateDoc(doc(db, "executives", id), updateData);
    } catch (e) {
      setExecutives((prev) => prev.map((ex) => (ex.id === id ? { ...ex, ...updateData } : ex)));
    }
    logAuditAction(`Updated executive details '${id}'`, "Executives Registry", "System");
  };

  const updateSettingsInFirestore = async (newSettings: SystemSettings) => {
    try {
      await setDoc(doc(db, "settings", "system"), newSettings);
      setSettings(newSettings);
    } catch (e) {
      setSettings(newSettings);
    }
    logAuditAction("Updated platform system settings", "System Settings", "System");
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
    // Operations connected to Firebase
    addLead,
    updateLeadStatus,
    convertLeadToCustomer,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    updateApplicationStage,
    verifyDocument,
    addService,
    deleteService,
    addCategory,
    deleteCategory,
    updateAppointmentStatus,
    addBlog,
    deleteBlog,
    addFAQ,
    deleteFAQ,
    addTestimonial,
    updateTestimonialStatus,
    deleteTestimonial,
    addExecutive,
    updateExecutive,
    updateSettings: updateSettingsInFirestore,
    logAuditAction
  };
}
