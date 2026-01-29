/* eslint-disable @typescript-eslint/no-explicit-any */
//src\types\stripe.ts

import type { Stripe } from '@stripe/stripe-js';

// types/stripe.ts
export interface Plan {
  price: number;
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  maxJobs?: number | null;
  durationDays?: number | null;
  features: string[];
  isPopular?: boolean;
  whitelistRequests?: number;
  isWhitelistAutoApprove?: boolean;
  // Remove the conflicting properties
  // price: number;        // Remove this
  // code: string;         // Remove this
}

export interface PaymentIntent {
  id: string;
  status: string;
  amount: number;
  client_secret?: string;
  created: number;
  currency: string;
  payment_method_types: string[];
  receipt_email?: string;
  description?: string;
  statement_descriptor?: string;
  payment_method?: number | string;
  metadata?: Record<string, string>;
  last_payment_error?: any;
}

export interface PaymentIntentResponse {
  clientSecret: string;
  paymentIntentId: string;
  amount: number;
  currency: string;
  status?: string;
}

export interface PaymentFormProps {
  plan: Plan;
  billingPeriod: 'monthly' | 'annual';
  onSuccess: (paymentIntent: PaymentIntent) => void;
  onCancel: () => void;
}

export interface UsePaymentReturn {
  loading: boolean;
  error: string;
  processPayment: (
    stripe: Stripe | null,
    cardElement: any,
    plan: Plan,
    billingPeriod: 'monthly' | 'annual',
    onSuccess: (paymentIntent: PaymentIntent) => void,
  ) => Promise<void>;
  setError: (error: string) => void;
}
