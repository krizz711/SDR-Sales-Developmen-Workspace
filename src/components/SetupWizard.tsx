/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppSettings } from '../types';
import { Check, Shield, Globe, Target, Cpu, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SetupWizardProps {
  onComplete: (settings: AppSettings) => void;
}

export function SetupWizard({ onComplete }: SetupWizardProps) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [territories, setTerritories] = useState<('UK' | 'US' | 'AU')[]>(['UK', 'US', 'AU']);
  const [elevenLabsApiKey, setElevenLabsApiKey] = useState('');
  const [commissionRate, setCommissionRate] = useState(0.07);
  const [monthlyTarget, setMonthlyTarget] = useState(30000);
  const [gdprMode, setGdprMode] = useState(true);
  const [canSpamMode, setCanSpamMode] = useState(true);

  const toggleTerritory = (t: 'UK' | 'US' | 'AU') => {
    if (territories.includes(t)) {
      setTerritories(territories.filter(item => item !== t));
    } else {
      setTerritories([...territories, t]);
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setDirection(1);
      setStep(step + 1);
    } else {
      const finalSettings: AppSettings = {
        elevenLabsApiKey: elevenLabsApiKey.trim(),
        gmailConnected: false,
        calendarConnected: false,
        webhookUrl: '',
        territories: territories.length > 0 ? territories : ['US'],
        commissionRate,
        gdprMode,
        canSpamMode,
        monthlyTarget,
        initialized: true
      };
      onComplete(finalSettings);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setDirection(-1);
      setStep(step - 1);
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 220, damping: 22 },
        opacity: { duration: 0.15 }
      }
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -40 : 40,
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 220, damping: 22 },
        opacity: { duration: 0.15 }
      }
    })
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAFAF8] via-[#F4F4F3] to-[#ECECE8] flex items-center justify-center p-6" id="wizard-container">
      <div className="relative overflow-hidden w-full max-w-xl bg-white border border-[#E5E5E5] rounded-2xl p-8 sm:p-10 shadow-lg shadow-black/5">
        
        {/* Subtle decorative color dot in corner */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-bl-full pointer-events-none" />

        {/* Header */}
        <div className="mb-8 border-b border-[#F0F0F0] pb-5 relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-5 w-5 bg-[#1A1A1A] flex items-center justify-center text-[10px] text-white font-mono font-bold rounded">C</div>
            <span className="text-xs uppercase tracking-widest font-mono text-[#9B9B9B] flex items-center gap-1.5">
              Constrox Cognitive Interface 
              <Sparkles className="h-3 w-3 text-amber-500 animate-pulse" />
            </span>
          </div>
          <h1 className="text-2xl font-display font-medium tracking-tight text-[#1A1A1A]">AI SDR Initialization Panel</h1>
          <p className="text-xs text-[#6B6B6B] mt-1 font-sans">
            Bootstrap your cognitive sales representative's parameters.
          </p>
        </div>

        {/* Steps indicator */}
        <div className="relative flex items-center justify-between mb-8 text-[11px] font-mono select-none">
          <div className={`relative z-10 pb-1.5 px-1 font-semibold transition-all duration-300 ${step >= 1 ? 'border-b-2 border-[#1A1A1A] text-[#1A1A1A]' : 'border-transparent text-[#9B9B9B]'}`}>
            01. Territory Fit
          </div>
          <div className="flex-1 border-t border-[#E5E5E5] border-dashed mx-4"></div>
          <div className={`relative z-10 pb-1.5 px-1 font-semibold transition-all duration-300 ${step >= 2 ? 'border-b-2 border-[#1A1A1A] text-[#1A1A1A]' : 'border-transparent text-[#9B9B9B]'}`}>
            02. Voice Synthesis
          </div>
          <div className="flex-1 border-t border-[#E5E5E5] border-dashed mx-4"></div>
          <div className={`relative z-10 pb-1.5 px-1 font-semibold transition-all duration-300 ${step >= 3 ? 'border-b-2 border-[#1A1A1A] text-[#1A1A1A]' : 'border-transparent text-[#9B9B9B]'}`}>
            03. Target Scaling
          </div>
        </div>

        {/* Animated Form container */}
        <div className="min-h-[290px] relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-6"
            >
              {/* Step 1: Territories of operation */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-sm font-display font-semibold text-[#1A1A1A] mb-1">Select Outbound Target Territories</h2>
                    <p className="text-xs text-[#6B6B6B]">
                      The AI agent automatically alters dials, timezone delays, compliance structures, and regional pitch dialect templates based on targets.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {[
                      { code: 'US' as const, label: 'United States Market', dialect: 'Standard American (Consultative tone)', flag: '🇺🇸' },
                      { code: 'UK' as const, label: 'United Kingdom Market', dialect: 'RP / BBC Accent Simulation (Neutral formal)', flag: '🇬🇧' },
                      { code: 'AU' as const, label: 'Australia & New Zealand', dialect: 'Casual / Native Aussie Tone (High engagement)', flag: '🇦🇺' }
                    ].map((item) => {
                      const isChecked = territories.includes(item.code);
                      return (
                        <motion.label 
                          whileTap={{ scale: 0.99 }}
                          key={item.code} 
                          className={`flex items-start gap-3.5 p-4 border rounded-xl transition-all cursor-pointer select-none ${
                            isChecked 
                              ? 'border-[#1A1A1A] bg-[#FAF9F6] shadow-xs' 
                              : 'border-[#EBEBEB] hover:border-[#CCCCCC] bg-white'
                          }`}
                          id={`territory-${item.code.toLowerCase()}`}
                        >
                          <input
                            type="checkbox"
                            className="mt-1 h-4 w-4 rounded accent-[#1A1A1A] text-white"
                            checked={isChecked}
                            onChange={() => toggleTerritory(item.code)}
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-base select-none">{item.flag}</span>
                              <span className="font-semibold text-[#1A1A1A] font-sans">{item.label}</span>
                            </div>
                            <p className="text-xs text-[#6B6B6B] mt-0.5 font-mono">{item.dialect}</p>
                          </div>
                        </motion.label>
                      );
                    })}
                  </div>

                  <div className="bg-[#FAF9F6] border border-[#ECECE9] rounded-xl p-3.5 flex items-start gap-3 text-xs text-[#525252]">
                    <Shield className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5 animate-pulse" />
                    <div>
                      <span className="font-semibold text-[#1A1A1A] block mb-0.5 font-sans">Compliant Sourcing Frameworks</span>
                      Continuous auto-scrubbing with national DNC lists is enforced dynamically depending on regional selection.
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Voice credentials (ElevenLabs) */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-sm font-display font-semibold text-[#1A1A1A] mb-1">Outbound Calling Voice Roles</h2>
                    <p className="text-xs text-[#6B6B6B]">
                      Integrate ElevenLabs API for natural speech synthesis during live simulator demonstrations, or use the high fidelity browser fallback.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#6B6B6B]">ElevenLabs API Secret Key</label>
                      <input
                        type="password"
                        placeholder="Paste your XI-API-Key (e.g. 5a1b3c9d...)"
                        value={elevenLabsApiKey}
                        onChange={(e) => setElevenLabsApiKey(e.target.value)}
                        className="w-full text-xs font-mono px-3.5 py-3 border border-[#E5E5E5] rounded-xl focus:border-[#1A1A1A] focus:ring-1 focus:ring-[#1A1A1A]/10 focus:outline-none placeholder:text-[#9B9B9B]"
                        id="setup-elevenlabs-key"
                      />
                      <p className="text-[10px] text-[#9B9B9B] font-mono leading-relaxed">
                        Optional parameter. Leave blank to enjoy simulated Web-TTS streams right in the browser. No data leaves your machine.
                      </p>
                    </div>

                    <div className="border border-[#EBEBEB] rounded-xl p-4 bg-[#FBFBFA] space-y-2.5">
                      <span className="font-mono text-[#18181B] block text-[10px] uppercase font-bold tracking-wider">Accent Models Installed</span>
                      <div className="grid grid-cols-3 gap-2.5 font-sans">
                        <div className="border border-[#EBEBEB] bg-white p-3 rounded-lg flex flex-col justify-between">
                          <span className="block font-semibold text-xs text-[#1A1A1A]">Rachel</span>
                          <span className="text-[10px] text-[#6B6B6B] mt-0.5">UK Dialect</span>
                        </div>
                        <div className="border border-[#EBEBEB] bg-white p-3 rounded-lg flex flex-col justify-between">
                          <span className="block font-semibold text-xs text-[#1A1A1A]">Josh</span>
                          <span className="text-[10px] text-[#6B6B6B] mt-0.5">US Dialect</span>
                        </div>
                        <div className="border border-[#EBEBEB] bg-white p-3 rounded-lg flex flex-col justify-between">
                          <span className="block font-semibold text-xs text-[#1A1A1A]">Nicole</span>
                          <span className="text-[10px] text-[#6B6B6B] mt-0.5">Aussie Dialect</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Commission rate and Target */}
              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-sm font-display font-semibold text-[#1A1A1A] mb-1">Revenue Targets & Commission Parameters</h2>
                    <p className="text-xs text-[#6B6B6B]">
                      Set the AI SDR's tracking goals. These inputs calibrate key reports, forecasts, and warning triggers.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div className="space-y-2">
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#6B6B6B]">Monthly Invoiced Target (USD)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-3 text-xs font-mono text-[#9B9B9B]">$</span>
                        <input
                          type="number"
                          min="1000"
                          step="1000"
                          value={monthlyTarget}
                          onChange={(e) => setMonthlyTarget(Math.max(1000, Number(e.target.value)))}
                          className="w-full text-xs font-mono pl-8 pr-4 py-3 border border-[#E5E5E5] rounded-xl focus:border-[#1A1A1A] focus:outline-none"
                          id="setup-monthly-target"
                        />
                      </div>
                      <p className="text-[10px] text-[#9B9B9B] font-mono leading-relaxed">
                        Industry-standard setup drives a $30,000 threshold. If active CRM status drops below $90,000 (3x cushion), dynamic active flags trigger.
                      </p>
                    </div>

                    <div className="space-y-2.5 bg-[#FAF9F6] p-4 rounded-xl border border-[#ECECE9]">
                      <div className="flex justify-between items-center text-xs">
                        <label className="font-mono uppercase tracking-wider text-[#6B6B6B]">Commission Split:</label>
                        <span className="font-mono font-bold text-sm text-[#16A34A] bg-[#ECFDF5] px-2 py-0.5 rounded-lg border border-[#D1FAE5]">
                          {(commissionRate * 100).toFixed(1)}% Recurring
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0.07"
                        max="0.13"
                        step="0.005"
                        value={commissionRate}
                        onChange={(e) => setCommissionRate(Number(e.target.value))}
                        className="w-full accent-[#1A1A1A] cursor-col-resize py-1.5"
                        id="setup-commission-slider"
                      />
                      <div className="flex justify-between text-[10px] font-mono text-[#6B6B6B]">
                        <span>7.0% SDR Split</span>
                        <span>10.0% Standard</span>
                        <span>13.0% High Account tier</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Actions footer */}
        <div className="mt-8 border-t border-[#F0F0F0] pt-6 flex justify-between select-none">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className={`px-4 py-2 border rounded-xl font-mono text-xs font-medium transition-all duration-150 ${
              step === 1 
                ? 'opacity-20 cursor-not-allowed border-transparent text-[#9B9B9B]' 
                : 'border-[#E5E5E5] text-[#1A1A1A] hover:bg-[#FAF9F6]'
            }`}
            id="wizard-back-btn"
          >
            ← &nbsp;Back
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={step === 1 && territories.length === 0}
            className={`px-5 py-2.5 font-display font-semibold text-xs rounded-xl text-white shadow-md shadow-black/5 transition-all duration-150 ${
              step === 1 && territories.length === 0
                ? 'bg-[#9B9B9B] cursor-not-allowed'
                : 'bg-[#1A1A1A] hover:bg-[#2A2A2A] active:scale-98'
            }`}
            id="wizard-next-btn"
          >
            {step === 3 ? "Complete Config ✓" : "Continue &nbsp;→"}
          </button>
        </div>
      </div>
    </div>
  );
}
