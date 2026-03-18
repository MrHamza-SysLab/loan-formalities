/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, ArrowRight, BookOpen, CheckCircle2, Play, Pause } from 'lucide-react';
import { UBL_FAQS } from '../constants';

interface LearningModuleProps {
  onComplete: () => void;
}

export const LearningModule: React.FC<LearningModuleProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);
  const [utterance, setUtterance] = useState<SpeechSynthesisUtterance | null>(null);

  const currentFaq = UBL_FAQS[currentIndex];

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const newUtterance = new SpeechSynthesisUtterance(text);
    newUtterance.onstart = () => setIsSpeaking(true);
    newUtterance.onend = () => setIsSpeaking(false);
    newUtterance.onerror = () => setIsSpeaking(false);
    setUtterance(newUtterance);
    window.speechSynthesis.speak(newUtterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const handleNext = () => {
    stopSpeaking();
    if (!completed.includes(currentIndex)) {
      setCompleted([...completed, currentIndex]);
    }
    if (currentIndex < UBL_FAQS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete();
    }
  };

  const progress = (completed.length / UBL_FAQS.length) * 100;

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-slate-950 px-6 py-12">
      {/* Cinematic Background Images */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex === 0 ? 'building' : (currentIndex % 2 === 0 ? 'office' : 'meeting')}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url(${
                currentIndex === 0 
                  ? '/ubl-building.jpg' 
                  : (currentIndex % 2 === 0 ? '/office_bg.png' : '/meeting_room_bg.png')
              })` 
            }}
          />
        </AnimatePresence>
        
        {/* Dark Overlays for Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/40 to-slate-950/80" />
        <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.7)_100%)]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-ubl-500/10 border border-ubl-500/20 text-ubl-400 text-sm font-bold mb-4"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Learning Phase: UBL Secured Personal Loan
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Essential Knowledge
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Please review these important details before starting your application. 
            Complete all {UBL_FAQS.length} cards to proceed.
          </motion.p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 px-4">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Knowledge Progress</span>
            <span className="text-xs font-bold text-ubl-400">{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-ubl-500 shadow-[0_0_10px_rgba(0,131,202,0.5)]"
            />
          </div>
        </div>

        {/* FAQ Card Container */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -20 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative group"
            >
              {/* Card Number */}
              <div className="absolute top-8 right-8 text-6xl font-black text-slate-800/50 select-none">
                {String(currentIndex + 1).padStart(2, '0')}
              </div>

              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-ubl-500/10 flex items-center justify-center border border-ubl-500/20">
                    <Play className="w-6 h-6 text-ubl-400" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                    {currentFaq.question}
                  </h2>
                </div>

                <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-12">
                  {currentFaq.answer}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => isSpeaking ? stopSpeaking() : speak(`${currentFaq.question}. ${currentFaq.answer}`)}
                      className={`flex items-center px-6 py-3 rounded-2xl font-bold transition-all ${
                        isSpeaking 
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20' 
                        : 'bg-ubl-500/10 text-ubl-400 border border-ubl-500/20 hover:bg-ubl-500/20'
                      }`}
                    >
                      {isSpeaking ? (
                        <><VolumeX className="w-5 h-5 mr-2" /> Stop Reading</>
                      ) : (
                        <><Volume2 className="w-5 h-5 mr-2" /> Read Aloud</>
                      )}
                    </button>
                    
                    {completed.includes(currentIndex) && (
                      <div className="flex items-center text-ubl-400 text-sm font-bold">
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        Reviewed
                      </div>
                    )}
                  </div>

                  <button
                    onClick={handleNext}
                    className="flex items-center px-8 py-4 bg-white text-slate-950 rounded-2xl font-bold hover:bg-ubl-50 transition-all shadow-lg shadow-white/5 active:scale-95"
                  >
                    {currentIndex === UBL_FAQS.length - 1 ? 'Start Application' : 'Next Detail'}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Navigation Dots */}
        <div className="mt-12 flex justify-center space-x-2">
          {UBL_FAQS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                stopSpeaking();
                setCurrentIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'w-8 bg-ubl-500' : 'w-2 bg-slate-800 hover:bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
