/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LoanApplication, LOAN_RULES } from './types';

export const INITIAL_CASES: LoanApplication[] = [
  {
    id: 'case-1',
    customerName: 'Ahmed Ali',
    age: 25,
    jobType: 'Salaried',
    purpose: 'Personal',
    collateralType: 'Vehicle',
    collateralValue: 2000000,
    requestedAmount: 1500000,
    tenure: 24,
    documents: ['CNIC Copy', 'Salary Slip', 'Employment Proof', 'Passport Photos'],
    status: 'Pending',
    submittedAt: Date.now(),
  },
  {
    id: 'case-2',
    customerName: 'Sara Khan',
    age: 19,
    jobType: 'Student',
    purpose: 'Education',
    collateralType: 'None',
    collateralValue: 0,
    requestedAmount: 500000,
    tenure: 12,
    documents: ['CNIC Copy'],
    status: 'Pending',
    submittedAt: Date.now(),
  },
  {
    id: 'case-3',
    customerName: 'Zubair Shah',
    age: 45,
    jobType: 'Self-Employed Professional',
    purpose: 'Business',
    collateralType: 'Lien on Deposit',
    collateralValue: 5000000,
    requestedAmount: 4800000,
    tenure: 36,
    documents: ['CNIC Copy', 'Bank Letter (12m)', 'Passport Photos'],
    status: 'Pending',
    submittedAt: Date.now(),
  },
  {
    id: 'case-4',
    customerName: 'Maria Bibi',
    age: 32,
    jobType: 'Salaried',
    purpose: 'Home Improvement',
    collateralType: 'Vehicle',
    collateralValue: 8000000,
    requestedAmount: 5500000,
    tenure: 48,
    documents: ['CNIC Copy', 'Salary Slip'],
    status: 'Pending',
    submittedAt: Date.now(),
  },
];

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value);
};

export const validateApplication = (app: LoanApplication, checkDocuments: boolean = true) => {
  const errors: string[] = [];

  const maxAge = app.jobType === 'Salaried' ? LOAN_RULES.MAX_AGE_SALARIED : LOAN_RULES.MAX_AGE_SEB_SEP;
  if (app.age < LOAN_RULES.MIN_AGE || app.age > maxAge) {
    errors.push(`Age must be between ${LOAN_RULES.MIN_AGE} and ${maxAge} for ${app.jobType}.`);
  }

  if (!LOAN_RULES.ELIGIBLE_JOBS.includes(app.jobType)) {
    errors.push(`Job type ${app.jobType} is not eligible for this loan.`);
  }

  if (app.requestedAmount > LOAN_RULES.MAX_LOAN_AMOUNT) {
    errors.push(`Maximum loan amount is ${formatCurrency(LOAN_RULES.MAX_LOAN_AMOUNT)}.`);
  }

  if (app.tenure < LOAN_RULES.MIN_TENURE || app.tenure > LOAN_RULES.MAX_TENURE) {
    errors.push(`Tenure must be between ${LOAN_RULES.MIN_TENURE} and ${LOAN_RULES.MAX_TENURE} months.`);
  }

  const maxLtv = LOAN_RULES.LTV[app.collateralType] || 0;
  if (app.collateralValue > 0) {
    const currentLtv = app.requestedAmount / app.collateralValue;
    if (currentLtv > maxLtv) {
      errors.push(`Requested amount exceeds max LTV for ${app.collateralType} (${(maxLtv * 100).toFixed(0)}%).`);
    }
  } else if (app.collateralType !== 'None') {
    errors.push(`Collateral value is required for ${app.collateralType}.`);
  } else if (app.collateralType === 'None') {
    errors.push(`UBL Secured Personal Loan requires collateral (Vehicle or Lien on Deposit).`);
  }

  if (checkDocuments) {
    const requiredDocs = app.jobType ? (LOAN_RULES as any).REQUIRED_DOCS?.[app.jobType] || [] : [];
    const missingDocs = requiredDocs.filter((doc: string) => !app.documents?.includes(doc));
    if (missingDocs.length > 0) {
      errors.push(`Missing required documents: ${missingDocs.join(', ')}.`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const UBL_FAQS = [
  {
    id: 1,
    question: "What is UBL Secured Personal Loan?",
    answer: "UBL Secured Personal loan is the Term based Personal Finance product in which Bank shall finance to individuals/Customers for the personal need/purpose such as payments of goods, services, and expenses against the vehicle. Bank shall disburse the payment after marking of HPA on original excise file of the Vehicle owned by Customer."
  },
  {
    id: 2,
    question: "How is Secured Personal Loan different from standard Personal loan?",
    answer: "A secured personal loan is like a financial safety net. Unlike a standard personal loan, it requires collateral, like your car or lien on deposit. This benefit will provide an ease to customer on lower interest rates with higher financing limits and easier loan process."
  },
  {
    id: 3,
    question: "What is the maximum Finance limit?",
    answer: "Maximum Rs 5,000,000/-. Finance amount shall not exceed the limit of either 85% of the market value of the vehicle or Rs 5 million whichever is less. In case of Lien Deposit, finance amount shall not exceed the limit of 90% of the deposit amount maintained in UBL."
  },
  {
    id: 4,
    question: "What Type of Cars Can be considered?",
    answer: "As per bank approved vehicle list. The market value of the vehicle shall be assessed by Bank approved Auto Drive Car Listed Dealerships."
  },
  {
    id: 5,
    question: "Who can apply?",
    answer: "Salaried individuals, Self Employed Professionals, and Self Employed Businesspersons can apply for the UBL Secured Personal loan."
  },
  {
    id: 6,
    question: "What is the tenure of the Loan?",
    answer: "The tenure of the UBL secured Personal Loan ranges from a minimum of 12 months to a maximum of 48 months."
  },
  {
    id: 7,
    question: "What is the Pricing Mechanism?",
    answer: "The UBL Secured Personal loan Pricing mechanism is fixed, providing stability in your monthly payments."
  },
  {
    id: 8,
    question: "How will I know my monthly installments?",
    answer: "You will receive the Repayment Schedule in a Welcome Pack after the loan disbursement in your account."
  },
  {
    id: 9,
    question: "What is lien-based deposit financing?",
    answer: "Customer should have liability account with UBL and willing to mark lien for deposit account as collateral against secured personal loan facility."
  },
  {
    id: 10,
    question: "How can I make the repayment?",
    answer: "Options include direct debit from your account, funds transfer into your UBL account, or over the counter payment at any UBL branch."
  },
  {
    id: 11,
    question: "When will I get the facility?",
    answer: "Disbursement happens after successful hypothecation of the vehicle by the Excise office, or once lien confirmation is received for deposits."
  },
  {
    id: 12,
    question: "Where can I lodge my complaint?",
    answer: "Visit a branch, use the complaint box, call 111-825-888, or email customer.services@ubl.com.pk."
  }
];
