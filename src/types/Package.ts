/* eslint-disable @typescript-eslint/no-explicit-any */
export interface PackageFeature {
  id: string;
  packageId: string;
  text: string;
  orderIndex: number;
}

export interface Package {
  maxJobPosts: number;
  whitelistRequests: number;
  isWhitelistAutoApprove: boolean;
  durationDays: number | null | undefined;
  id: string;
  name: string;
  code: string;
  description?: string;
  type: 'job_seeker' | 'whitelist_request' | string;
  monthlyPrice: number;
  annualPrice: number;
  originalMonthlyPrice?: number | null;
  originalAnnualPrice?: number | null;
  monthlyDuration: number;
  annualDuration: number;
  isPopular: boolean;
  isActive: boolean;
  orderIndex: number;
  maxJobPostings: number;
  maxJobs: number;
  maxFeaturedJobPostings: number;
  maxApplications: number;
  maxBookmarks: number;
  maxWhitelistAdds: number;
  maxProfileViews: number;
  accessToPremiumJobs: boolean;
  prioritySupport: boolean;
  customBranding: boolean;
  analyticsAccess: boolean;
  apiAccess: boolean;
  teamMembers: number;
  WhitelistRequests?: number;
  isWhitelistedAutoApproved?: boolean;
  // Add other features as needed
  features: PackageFeature[];
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string | null;
}

export interface PackagesResponse {
  packages: Package[];
  code: string;
}

export interface SubscriptionResponse {
  hasActiveSubscription: boolean;
  currentPlan?: string;
  daysRemaining?: number;
  subscription?: any;
}

export interface PaymentResponse {
  success: boolean;
  message: string;
  data?: {
    checkoutUrl?: string;
    transactionId?: string;
    phoneNumber?: string;
  };
}

// Payment Initiation Request interface
export interface PaymentInitiationRequest {
  planId: string;
  billingPeriod: 'monthly' | 'annual';
  paymentMethod: 'mpesa' | 'card' | 'paypal';
  phoneNumber?: string; // For M-Pesa payments
  amount: number;
  currency?: string;
}

// Payment Initiation Response interface
export interface PaymentInitiationResponse {
  success: boolean;
  message: string;
  data?: {
    checkoutUrl?: string;
    transactionId?: string;
    phoneNumber?: string;
    paymentIntentId?: string;
    clientSecret?: string;
    amount?: number;
    currency?: string;
  };
}

// Payment Intent interface
export interface PaymentIntent {
  id: string;
  status: string;
  amount: number;
  currency: string;
  created: number;
  payment_method_types: string[];
}

// Plan type alias for Package (since your component uses Plan)
export type Plan = Package;

// Payment Method type
export type PaymentMethod = 'mpesa' | 'card' | 'paypal';

// Billing Period type
export type BillingPeriod = 'monthly' | 'annual';
