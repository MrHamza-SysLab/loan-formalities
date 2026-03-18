/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { User, ShieldCheck, ArrowRight } from 'lucide-react';
import { Role } from '../types';

interface RoleSelectionProps {
  onSelect: (role: Role) => void;
}

export const RoleSelection: React.FC<RoleSelectionProps> = ({ onSelect }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
          UBL Loan Simulator
        </h1>
        <p className="text-slate-600 max-w-md mx-auto">
          Choose your role to start the interactive banking experience.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Customer Role */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('customer')}
          className="group relative bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-left transition-all hover:shadow-md hover:border-ubl-200"
        >
          <div className="w-14 h-14 bg-ubl-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-ubl-500 group-hover:text-white transition-colors">
            <User className="w-7 h-7 text-ubl-600 group-hover:text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-slate-900 mb-2">Customer Mode</h2>
          <p className="text-slate-500 mb-6">
            Apply for a loan, manage your profile, and see if your application gets approved.
          </p>
          <div className="flex items-center text-ubl-600 font-medium">
            Start Applying <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </motion.button>

        {/* Loan Officer Role */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('officer')}
          className="group relative bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-left transition-all hover:shadow-md hover:border-ubl-200"
        >
          <div className="w-14 h-14 bg-ubl-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-ubl-500 group-hover:text-white transition-colors">
            <ShieldCheck className="w-7 h-7 text-ubl-600 group-hover:text-white" />
          </div>
          <h2 className="text-2xl font-semibold text-slate-900 mb-2">Loan Officer Mode</h2>
          <p className="text-slate-500 mb-6">
            Review customer applications, verify documents, and make critical approval decisions.
          </p>
          <div className="flex items-center text-ubl-600 font-medium">
            Start Reviewing <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </motion.button>
      </div>

      <div className="mt-16 text-slate-400 text-sm font-mono">
        &copy; 2026 UBL Training Simulator
      </div>
    </div>
  );
};
