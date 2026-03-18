/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Briefcase, 
  Calendar, 
  Target, 
  Shield, 
  DollarSign, 
  Upload, 
  CheckCircle, 
  XCircle, 
  ArrowLeft, 
  ArrowRight,
  FileText
} from 'lucide-react';
import { 
  LoanApplication, 
  JobType, 
  CollateralType, 
  LoanPurpose, 
  LOAN_RULES 
} from '../types';
import { formatCurrency, validateApplication, UBL_FAQS } from '../constants';
import confetti from 'canvas-confetti';
import { LearningModule } from './LearningModule';

interface CustomerModeProps {
  onBack: () => void;
}

const steps = [
  { id: 'profile', title: 'Personal Profile', icon: User },
  { id: 'loan', title: 'Loan Purpose', icon: Target },
  { id: 'collateral', title: 'Collateral Info', icon: Shield },
  { id: 'amount', title: 'Loan Details', icon: DollarSign },
  { id: 'documents', title: 'Documents', icon: Upload },
  { id: 'result', title: 'Application Result', icon: CheckCircle },
];

export const CustomerMode: React.FC<CustomerModeProps> = ({ onBack }) => {
  const [isLearning, setIsLearning] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [application, setApplication] = useState<Partial<LoanApplication>>({
    customerName: '',
    age: 25,
    jobType: 'Salaried',
    purpose: 'Personal',
    collateralType: 'Vehicle',
    collateralValue: 0,
    requestedAmount: 0,
    tenure: 24,
    documents: [],
    status: 'Pending',
  });

  const [errors, setErrors] = useState<string[]>([]);

  if (isLearning) {
    return <LearningModule onComplete={() => setIsLearning(false)} />;
  }

  const handleNext = () => {
    if (currentStep === 3) {
      const validation = validateApplication(application as LoanApplication, false);
      if (!validation.isValid) {
        setErrors(validation.errors);
        return;
      }
    }

    if (currentStep === 4) {
      const requiredDocs = application.jobType ? (LOAN_RULES as any).REQUIRED_DOCS?.[application.jobType] || [] : [];
      const isAllUploaded = requiredDocs.every((doc: string) => application.documents?.includes(doc));
      if (!isAllUploaded) {
        setErrors(['documents']);
        return;
      }
    }
    setErrors([]);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    
    if (currentStep === steps.length - 2) {
      // Final submission
      const validation = validateApplication(application as LoanApplication);
      if (validation.isValid) {
        setApplication(prev => ({ ...prev, status: 'Approved' }));
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 }
        });
      } else {
        setApplication(prev => ({ ...prev, status: 'Rejected', feedback: validation.errors[0] }));
      }
    }
  };

  const handleBack = () => {
    if (currentStep === 0) {
      onBack();
    } else {
      setCurrentStep((prev) => Math.max(prev - 1, 0));
    }
  };

  const renderStep = () => {
    switch (steps[currentStep].id) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
              <input
                type="text"
                value={application.customerName}
                onChange={(e) => setApplication({ ...application, customerName: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-ubl-500 focus:border-ubl-500 outline-none transition-all"
                placeholder="Enter your name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Age</label>
                <input
                  type="number"
                  value={application.age}
                  onChange={(e) => setApplication({ ...application, age: parseInt(e.target.value) })}
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-ubl-500 focus:border-ubl-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Job Type</label>
                <select
                  value={application.jobType}
                  onChange={(e) => setApplication({ ...application, jobType: e.target.value as JobType })}
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-ubl-500 focus:border-ubl-500 outline-none transition-all"
                >
                  <option value="Salaried">Salaried</option>
                  <option value="Self-Employed Professional">Self-Employed Professional</option>
                  <option value="Self-Employed Businessperson">Self-Employed Businessperson</option>
                  <option value="Student">Student</option>
                  <option value="Unemployed">Unemployed</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 'loan':
        return (
          <div className="space-y-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">Loan Purpose</label>
            <div className="grid grid-cols-2 gap-4">
              {(['Personal', 'Business', 'Education', 'Home Improvement', 'Debt Consolidation'] as LoanPurpose[]).map((purpose) => (
                <button
                  key={purpose}
                  onClick={() => setApplication({ ...application, purpose })}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    application.purpose === purpose
                      ? 'bg-ubl-50 border-ubl-500 text-ubl-700 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-ubl-200'
                  }`}
                >
                  {purpose}
                </button>
              ))}
            </div>
          </div>
        );
      case 'collateral':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Collateral Type</label>
              <div className="grid grid-cols-2 gap-4">
                {(['Vehicle', 'Lien on Deposit', 'None'] as CollateralType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => setApplication({ ...application, collateralType: type })}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      application.collateralType === type
                        ? 'bg-ubl-50 border-ubl-500 text-ubl-700 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-ubl-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            {application.collateralType !== 'None' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {application.collateralType === 'Vehicle' ? 'Vehicle Market Value' : 'Deposit Amount'} (PKR)
                </label>
                <input
                  type="number"
                  value={application.collateralValue}
                  onChange={(e) => setApplication({ ...application, collateralValue: parseInt(e.target.value) })}
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-ubl-500 focus:border-ubl-500 outline-none transition-all"
                  placeholder="Enter value"
                />
              </motion.div>
            )}
          </div>
        );
      case 'amount':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Requested Amount (PKR)</label>
                <input
                  type="number"
                  value={application.requestedAmount}
                  onChange={(e) => setApplication({ ...application, requestedAmount: parseInt(e.target.value) })}
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-ubl-500 focus:border-ubl-500 outline-none transition-all text-xl font-bold text-ubl-600"
                  placeholder="Enter amount"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Tenure (Months)</label>
                <select
                  value={application.tenure}
                  onChange={(e) => setApplication({ ...application, tenure: parseInt(e.target.value) })}
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-ubl-500 focus:border-ubl-500 outline-none transition-all"
                >
                  {[12, 18, 24, 30, 36, 42, 48].map(m => (
                    <option key={m} value={m}>{m} Months</option>
                  ))}
                </select>
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Max Loan: {formatCurrency(LOAN_RULES.MAX_LOAN_AMOUNT)} | 
              Max LTV: {(LOAN_RULES.LTV[application.collateralType || 'None'] * 100).toFixed(0)}%
            </p>
            {errors.length > 0 && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
                  {errors.map((err, i) => <li key={i}>{err}</li>)}
                </ul>
              </div>
            )}
          </div>
        );
      case 'documents':
        const requiredDocs = application.jobType ? (LOAN_RULES as any).REQUIRED_DOCS?.[application.jobType] || [] : [];
        const isAllUploaded = requiredDocs.every((doc: string) => application.documents?.includes(doc));

        const toggleUpload = (doc: string) => {
          const currentDocs = application.documents || [];
          if (currentDocs.includes(doc)) {
            setApplication({ ...application, documents: currentDocs.filter(d => d !== doc) });
          } else {
            setApplication({ ...application, documents: [...currentDocs, doc] });
          }
        };

        return (
          <div className="space-y-6">
            <div className="text-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">Upload Required Documents</h3>
              <p className="text-sm text-slate-500">Please provide the following documents for your {application.jobType} profile.</p>
            </div>
            
            <div className="grid gap-3">
              {requiredDocs.map((doc: string) => {
                const isUploaded = application.documents?.includes(doc);
                return (
                  <motion.div
                    key={doc}
                    whileHover={{ scale: 1.01 }}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                      isUploaded 
                      ? 'bg-ubl-50 border-ubl-500' 
                      : 'bg-white border-slate-200 hover:border-ubl-200'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-4 ${
                        isUploaded ? 'bg-ubl-500 text-white' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {isUploaded ? <CheckCircle className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                      </div>
                      <div>
                        <p className={`font-bold text-sm ${isUploaded ? 'text-ubl-700' : 'text-slate-700'}`}>
                          {doc}
                        </p>
                        <p className="text-xs text-slate-400">
                          {isUploaded ? 'Document verified' : 'Required for verification'}
                        </p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => toggleUpload(doc)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        isUploaded
                        ? 'bg-ubl-100 text-ubl-600 hover:bg-ubl-200'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {isUploaded ? 'Remove' : 'Upload'}
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {!isAllUploaded && errors.includes('documents') && (
              <p className="text-xs text-red-500 font-bold text-center">Please upload all required documents to proceed.</p>
            )}
          </div>
        );
      case 'result':
        const isApproved = application.status === 'Approved';
        return (
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
                isApproved ? 'bg-ubl-100 text-ubl-600' : 'bg-red-100 text-red-600'
              }`}
            >
              {isApproved ? <CheckCircle className="w-12 h-12" /> : <XCircle className="w-12 h-12" />}
            </motion.div>
            <h2 className={`text-3xl font-bold mb-2 ${isApproved ? 'text-ubl-700' : 'text-red-700'}`}>
              {isApproved ? 'Application Approved!' : 'Application Rejected'}
            </h2>
            <p className="text-slate-600 mb-8 max-w-sm mx-auto">
              {isApproved 
                ? `Congratulations! Your loan of ${formatCurrency(application.requestedAmount || 0)} has been approved based on our automated criteria.`
                : application.feedback || 'Unfortunately, your application does not meet our current lending criteria.'}
            </p>
            <button
              onClick={() => {
                setCurrentStep(0);
                setApplication({
                  customerName: '',
                  age: 25,
                  jobType: 'Salaried',
                  purpose: 'Personal',
                  collateralType: 'Vehicle',
                  collateralValue: 0,
                  requestedAmount: 0,
                  documents: [],
                  status: 'Pending',
                });
              }}
              className="px-8 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-all"
            >
              Apply Again
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handleBack}
            className="p-2 hover:bg-white rounded-full transition-all text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-ubl-100 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-ubl-600" />
            </div>
            <span className="font-bold text-slate-900">Customer Dashboard</span>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {steps.map((step, i) => (
              <div
                key={step.id}
                className={`flex flex-col items-center transition-all ${
                  i <= currentStep ? 'text-ubl-600' : 'text-slate-300'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 border-2 transition-all ${
                  i < currentStep ? 'bg-ubl-600 border-ubl-600 text-white' : 
                  i === currentStep ? 'border-ubl-600 text-ubl-600' : 'border-slate-200 text-slate-300'
                }`}>
                  {i < currentStep ? <CheckCircle className="w-5 h-5" /> : <step.icon className="w-4 h-4" />}
                </div>
                <span className="text-[10px] uppercase tracking-wider font-bold hidden sm:block">{step.title}</span>
              </div>
            ))}
          </div>
          <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              className="h-full bg-ubl-500"
            />
          </div>
        </div>

        {/* Form Card */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200"
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">{steps[currentStep].title}</h2>
            <p className="text-slate-500">Please provide the details below to proceed.</p>
          </div>

          {renderStep()}

          {currentStep < steps.length - 1 && (
            <div className="mt-12 flex justify-end">
              <button
                onClick={handleNext}
                disabled={currentStep === 0 && !application.customerName}
                className="flex items-center px-8 py-3 bg-ubl-600 text-white rounded-xl font-medium hover:bg-ubl-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentStep === steps.length - 2 ? 'Submit Application' : 'Next Step'}
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
