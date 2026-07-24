export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  fullName?: string;
  founderName?: string;
  phoneNumber?: string;
  phone?: string;
  photoURL?: string;
  role: 'customer' | 'executive' | 'admin';
  companyName?: string;
  businessName?: string;
  businessType?: string;
  industry?: string;
  businessCategory?: string;
  businessDescription?: string;
  employeesCount?: string;
  turnover?: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;
  address?: string;
  gstStatus?: string;
  businessStage?: string;
  servicesInterested?: string[];
  logoURL?: string;
  companyLogo?: string | null;
  website?: string;
  preferredLanguage?: string;
  profileCompleted?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  description: string;
  benefits: string[];
  documentsRequired: string[];
  processingTime: string;
  pricingPlans?: {
    name: string;
    price: number;
    features: string[];
  }[];
  active: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export interface BusinessApplication {
  id: string;
  userId: string;
  serviceId: string;
  companyProposedNames: string[];
  approvedCompanyName?: string;
  status: 'pending_payment' | 'document_verification' | 'filed' | 'completed' | 'on_hold';
  currentStep: number;
  timeline: {
    label: string;
    description: string;
    status: 'pending' | 'in_progress' | 'completed';
    updatedAt?: number;
  }[];
  assignedExecutiveId?: string;
  documentsUploaded: {
    docId: string;
    name: string;
    verified: boolean;
    rejectionReason?: string;
  }[];
  createdAt: number;
  updatedAt: number;
}

export interface UserDocument {
  id: string;
  userId: string;
  name: string;
  storagePath: string;
  fileType: string;
  fileSize: number;
  applicationId?: string;
  verified: boolean;
  uploadedAt: number;
}

export interface ConsultationMeeting {
  id: string;
  userId: string;
  executiveId?: string;
  meetingDate: string;
  timeSlot: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  meetingLink?: string;
  notes?: string;
  createdAt: number;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  applicationId: string;
  amount: number;
  status: 'pending' | 'successful' | 'failed';
  paymentGatewayId: string;
  createdAt: number;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  coverImage?: string;
  tags: string[];
  author: string;
  published: boolean;
  publishedAt: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
}
