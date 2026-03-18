/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'customer' | 'officer';

export type JobType = 'Salaried' | 'Self-Employed Professional' | 'Self-Employed Businessperson' | 'Student' | 'Unemployed';

export type CollateralType = 'Vehicle' | 'Lien on Deposit' | 'None';

export type LoanPurpose = 'Personal' | 'Business' | 'Education' | 'Home Improvement' | 'Debt Consolidation';

export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected' | 'Adjusted' | 'DocsRequested';

export interface LoanApplication {
  id: string;
  customerName: string;
  age: number;
  jobType: JobType;
  purpose: LoanPurpose;
  collateralType: CollateralType;
  collateralValue: number;
  requestedAmount: number;
  tenure: number; // 12 to 48 months
  documents: string[];
  status: ApplicationStatus;
  submittedAt: number;
  feedback?: string;
}

export interface GameState {
  role: Role | null;
  score: number;
  level: number;
  timer: number;
  isGameOver: boolean;
  currentApplication: LoanApplication | null;
  history: LoanApplication[];
}

export const LOAN_RULES = {
  MAX_LOAN_AMOUNT: 5000000,
  MIN_AGE: 21,
  MAX_AGE_SALARIED: 60,
  MAX_AGE_SEB_SEP: 65,
  MIN_TENURE: 12,
  MAX_TENURE: 48,
  LTV: {
    Vehicle: 0.85,
    'Lien on Deposit': 0.90,
    None: 0,
  },
  ELIGIBLE_JOBS: ['Salaried', 'Self-Employed Professional', 'Self-Employed Businessperson'] as JobType[],
  REQUIRED_DOCS: {
    Salaried: ['CNIC Copy', 'Latest Salary Slip', 'Employment Proof', 'Passport Photos', 'Bank Statement'],
    'Self-Employed Professional': ['Bank Letter (12m)', 'Passport Photos', 'CNIC Copy', 'NTN/Business Proof'],
    'Self-Employed Businessperson': ['Bank Letter (12m)', 'Passport Photos', 'CNIC Copy', 'NTN/Business Proof'],
  } as Record<string, string[]>,
};
