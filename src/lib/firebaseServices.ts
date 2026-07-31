import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  limit, 
  Timestamp,
  serverTimestamp 
} from "firebase/firestore";
import { db } from "@/firebase/config";
import { 
  Lead, 
  Customer, 
  Application, 
  DocumentItem, 
  Transaction, 
  Executive, 
  BlogItem, 
  TestimonialItem, 
  FAQItem, 
  Appointment, 
  SupportTicket, 
  AuditLog, 
  SystemSettings 
} from "@/lib/adminStore";

// Helper to push a new lead to Firestore
export async function submitLeadToFirestore(leadData: {
  name: string;
  phone: string;
  email: string;
  businessName?: string;
  service: string;
  source: Lead["source"];
  priority?: Lead["priority"];
  notes?: string;
}) {
  try {
    const leadRef = collection(db, "leads");
    const newDoc = {
      name: leadData.name || "Anonymous",
      phone: leadData.phone || "",
      email: leadData.email || "",
      businessName: leadData.businessName || "Sole Proprietorship / Unregistered",
      service: leadData.service || "General Inquiry",
      source: leadData.source || "Homepage",
      createdDate: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      priority: leadData.priority || "Medium",
      assignedExecutive: "Unassigned",
      status: "new",
      notes: leadData.notes ? [leadData.notes] : ["Submitted via website form."],
      createdAt: serverTimestamp()
    };
    const res = await addDoc(leadRef, newDoc);
    
    // Also create audit log
    await addAuditLogToFirestore({
      user: `${leadData.name} (Public User)`,
      action: `Captured new ${leadData.source} lead for service '${leadData.service}'`,
      target: "Leads Desk",
      category: "Leads"
    });
    
    return { success: true, id: res.id };
  } catch (error) {
    console.error("Error submitting lead to Firestore:", error);
    return { success: false, error };
  }
}

// Helper to push a new consultation booking to Firestore
export async function submitConsultationToFirestore(consultationData: {
  fullName: string;
  phone: string;
  email: string;
  companyName?: string;
  service: string;
  date: string;
  timeSlot: string;
  notes?: string;
}) {
  try {
    // 1. Add to appointments collection
    const aptRef = collection(db, "appointments");
    const aptId = `RN-APT-${Math.floor(1000 + Math.random() * 9000)}`;
    await addDoc(aptRef, {
      appointmentId: aptId,
      customerName: consultationData.fullName,
      customerEmail: consultationData.email,
      customerPhone: consultationData.phone,
      serviceName: consultationData.service,
      date: consultationData.date,
      timeSlot: consultationData.timeSlot,
      assignedExpert: "Rohan Das (Senior CA)",
      status: "pending",
      meetingLink: `https://meet.google.com/rn-consult-${Math.floor(100 + Math.random() * 900)}`,
      createdDate: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      createdAt: serverTimestamp()
    });

    // 2. Also automatically record as a Lead for the admin leads desk
    await submitLeadToFirestore({
      name: consultationData.fullName,
      phone: consultationData.phone,
      email: consultationData.email,
      businessName: consultationData.companyName || "Consultation Request",
      service: consultationData.service,
      source: "Book Consultation",
      priority: "High",
      notes: `Requested date: ${consultationData.date} (${consultationData.timeSlot}). Notes: ${consultationData.notes || "None"}`
    });

    return { success: true, appointmentId: aptId };
  } catch (error) {
    console.error("Error submitting consultation to Firestore:", error);
    return { success: false, error };
  }
}

// Helper to push audit logs to Firestore
export async function addAuditLogToFirestore(logData: {
  user: string;
  action: string;
  target: string;
  category: AuditLog["category"];
}) {
  try {
    const logsRef = collection(db, "audit_logs");
    await addDoc(logsRef, {
      user: logData.user,
      action: logData.action,
      target: logData.target,
      ip: "103.15.22.4",
      date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      category: logData.category,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    console.warn("Failed to log audit event to Firestore:", err);
  }
}
