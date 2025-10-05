import React from 'react';

export interface LoanCategory {
  id: number;
  name: string;
  icon: string;
  tagline: string;
}

export interface LoanOption {
  id: number;
  name: string;
  interestRate: string;
  maxTenure: string;
  processingFee: string;
  highlight: string;
  color: 'indigo' | 'sky' | 'emerald' | 'rose' | 'amber';
  isFeatured?: boolean;
  image: string;
  description: string;
  eligibility: string[];
  documents: string[];
}

export type LoanStatus = 'Pending' | 'Approved' | 'Rejected';

export interface EMI {
  date: string;
  amount: string;
  status: 'Paid' | 'Upcoming' | 'Due';
}

export interface AppliedLoan {
  id: number;
  loanOptionId: number;
  applicantName: string;
  dob: string;
  email: string;
  phone: string;
  employmentType: string;
  monthlyIncome: string;
  bankName: string;
  bankLogo: React.FC<React.SVGProps<SVGSVGElement>>;
  amount: string;
  interest: string;
  tenure: string;
  emi: string;
  status: LoanStatus;
  emiSchedule: EMI[];
  isAutopayEnabled: boolean;
  submittedDocuments: { name: string; url: string; }[];
}

export interface WalletTransaction {
    id: number;
    description: string;
    amount: number;
    type: 'credit' | 'debit';
    date: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface PromoCard {
  id: number;
  title: string[];
  subtitle?: string;
  buttonText: string;
  bgColor: string;
  imageUrl: string;
  isActive: boolean;
}
