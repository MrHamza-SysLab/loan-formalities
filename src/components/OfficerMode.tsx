/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Clock, 
  Trophy, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  FileText, 
  ArrowLeft, 
  ArrowRight,
  User,
  DollarSign,
  Briefcase,
  History
} from 'lucide-react';
import { LoanApplication, ApplicationStatus } from '../types';
import { INITIAL_CASES, formatCurrency, validateApplication } from '../constants';
import confetti from 'canvas-confetti';

interface OfficerModeProps {
  onBack: () => void;
}

export const OfficerMode: React.FC<OfficerModeProps> = ({ onBack }) => {
  const [cases, setCases] = useState<LoanApplication[]>(INITIAL_CASES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [timeLeft, setTimeLeft] = useState(60);
  const [showFeedback, setShowFeedback] = useState<{
    correct: boolean;
    message: string;
    details: string[];
  } | null>(null);
  const [history, setHistory] = useState<{ name: string; status: ApplicationStatus; score: number }[]>([]);

  const currentCase = cases[currentIndex];

  useEffect(() => {
    if (timeLeft > 0 && !showFeedback && currentIndex < cases.length) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showFeedback) {
      handleDecision('Rejected'); // Auto-reject on timeout
    }
  }, [timeLeft, showFeedback, currentIndex]);

  const handleDecision = (decision: ApplicationStatus) => {
    const validation = validateApplication(currentCase);
    const isCorrect = (decision === 'Approved' && validation.isValid) || 
                      (decision === 'Rejected' && !validation.isValid);
    
    let points = 0;
    if (isCorrect) {
      points = 100 + Math.floor(timeLeft * 2);
      setScore(prev => prev + points);
      confetti({
        particleCount: 50,
        spread: 40,
        origin: { y: 0.8 }
      });
    }

    setHistory(prev => [{
      name: currentCase.customerName,
      status: decision,
      score: points
    }, ...prev]);

    setShowFeedback({
      correct: isCorrect,
      message: isCorrect ? 'Great Decision!' : 'Incorrect Decision',
      details: validation.errors.length > 0 ? validation.errors : ['This application met all criteria.']
    });
  };

  const nextCase = () => {
    setShowFeedback(null);
    if (currentIndex < cases.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setTimeLeft(60);
      if ((currentIndex + 1) % 2 === 0) setLevel(prev => prev + 1);
    } else {
      // Game Over or Restart
      alert(`Simulation Complete! Final Score: ${score}`);
      onBack();
    }
  };

  if (!currentCase) return null;

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-5xl">
        {/* Header Stats */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-4">
            <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-500">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-ubl-100 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-ubl-600" />
              </div>
              <div>
                <h1 className="font-bold text-slate-900">Loan Officer</h1>
                <p className="text-xs text-slate-500">Level {level} Specialist</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-8">
            <div className="flex flex-col items-center">
              <div className="flex items-center text-ubl-600 font-bold text-xl">
                <Trophy className="w-5 h-5 mr-2" />
                {score}
              </div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Total Score</span>
            </div>
            <div className="flex flex-col items-center">
              <div className={`flex items-center font-bold text-xl ${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-slate-700'}`}>
                <Clock className="w-5 h-5 mr-2" />
                {timeLeft}s
              </div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Time Left</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Case View */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="px-3 py-1 bg-ubl-50 text-ubl-600 text-xs font-bold rounded-full uppercase tracking-wider">
                    Case #{currentIndex + 1}
                  </span>
                  <h2 className="text-3xl font-bold text-slate-900 mt-2">{currentCase.customerName}</h2>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-400">Requested Amount</p>
                  <p className="text-2xl font-bold text-ubl-600">{formatCurrency(currentCase.requestedAmount)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div className="flex items-center text-slate-600">
                    <User className="w-5 h-5 mr-3 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Age</p>
                      <p className="font-medium">{currentCase.age} Years</p>
                    </div>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <Briefcase className="w-5 h-5 mr-3 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Employment</p>
                      <p className="font-medium">{currentCase.jobType}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center text-slate-600">
                    <ShieldCheck className="w-5 h-5 mr-3 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Collateral</p>
                      <p className="font-medium">{currentCase.collateralType} ({formatCurrency(currentCase.collateralValue)})</p>
                    </div>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <Clock className="w-5 h-5 mr-3 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Tenure</p>
                      <p className="font-medium">{currentCase.tenure} Months</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Verification Documents</h3>
                <div className="grid grid-cols-2 gap-3">
                  {currentCase.documents.map((doc) => (
                    <div key={doc} className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm text-slate-600">
                      <FileText className="w-4 h-4 mr-2 text-ubl-500" />
                      {doc}
                      <CheckCircle className="w-4 h-4 ml-auto text-emerald-500" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Decision Controls */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleDecision('Approved')}
                disabled={!!showFeedback}
                className="flex items-center justify-center p-6 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all disabled:opacity-50 shadow-lg shadow-emerald-200"
              >
                <CheckCircle className="w-6 h-6 mr-2" />
                Approve
              </button>
              <button
                onClick={() => handleDecision('Rejected')}
                disabled={!!showFeedback}
                className="flex items-center justify-center p-6 bg-red-600 text-white rounded-2xl font-bold text-lg hover:bg-red-700 transition-all disabled:opacity-50 shadow-lg shadow-red-200"
              >
                <XCircle className="w-6 h-6 mr-2" />
                Reject
              </button>
            </div>
          </div>

          {/* Sidebar: History & Feedback */}
          <div className="space-y-6">
            <AnimatePresence>
              {showFeedback && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-6 rounded-3xl border shadow-sm ${
                    showFeedback.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex items-center mb-4">
                    {showFeedback.correct ? (
                      <CheckCircle className="w-6 h-6 text-emerald-600 mr-2" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 mr-2" />
                    )}
                    <h3 className={`font-bold text-lg ${showFeedback.correct ? 'text-emerald-800' : 'text-red-800'}`}>
                      {showFeedback.message}
                    </h3>
                  </div>
                  <div className="space-y-2 mb-6">
                    {showFeedback.details.map((detail, i) => (
                      <p key={i} className="text-sm text-slate-600 flex items-start">
                        <span className="mr-2">•</span> {detail}
                      </p>
                    ))}
                  </div>
                  <button
                    onClick={nextCase}
                    className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center"
                  >
                    Next Case <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center mb-4 text-slate-400">
                <History className="w-4 h-4 mr-2" />
                <h3 className="text-xs font-bold uppercase tracking-wider">Recent Decisions</h3>
              </div>
              <div className="space-y-4">
                {history.length === 0 ? (
                  <p className="text-sm text-slate-400 italic">No cases processed yet.</p>
                ) : (
                  history.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div>
                        <p className="text-sm font-bold text-slate-700">{item.name}</p>
                        <p className={`text-[10px] font-bold uppercase ${
                          item.status === 'Approved' ? 'text-emerald-500' : 'text-red-500'
                        }`}>
                          {item.status}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-ubl-600">+{item.score}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
