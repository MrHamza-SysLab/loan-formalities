/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RoleSelection } from './components/RoleSelection';
import { CustomerMode } from './components/CustomerMode';
import { OfficerMode } from './components/OfficerMode';
import { Role } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [role, setRole] = useState<Role | null>(null);

  const handleRoleSelect = (selectedRole: Role) => {
    setRole(selectedRole);
  };

  const handleBackToMenu = () => {
    setRole(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-ubl-100 selection:text-ubl-900">
      <AnimatePresence mode="wait">
        {!role ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <RoleSelection onSelect={handleRoleSelect} />
          </motion.div>
        ) : role === 'customer' ? (
          <motion.div
            key="customer"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="w-full"
          >
            <CustomerMode onBack={handleBackToMenu} />
          </motion.div>
        ) : (
          <motion.div
            key="officer"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="w-full"
          >
            <OfficerMode onBack={handleBackToMenu} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-ubl-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-ubl-100 rounded-full blur-3xl opacity-50" />
      </div>
    </div>
  );
}
