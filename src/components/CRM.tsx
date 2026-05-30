/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Prospect, PipelineStage, ActivityLog } from '../types';
import { AlertTriangle, CheckSquare, DollarSign, Clock, HelpCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CRMProps {
  prospects: Prospect[];
  onUpdateProspect: (p: Prospect) => void;
  onLogActivity: (log: ActivityLog) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04
    }
  }
};

const columnVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 140, damping: 20 } 
  }
};

export function CRM({ prospects, onUpdateProspect, onLogActivity }: CRMProps) {
  
  const stages: PipelineStage[] = [
    'Prospect', 'Contacted', 'Qualified', 'Demo Scheduled', 
    'Proposal Sent', 'Negotiation', 'Closed Won', 'Closed Lost'
  ];

  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [editingInvoiceId, setEditingInvoiceId] = useState<string | null>(null);
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [invoicePaid, setInvoicePaid] = useState(false);

  // Helper to calculate commissions
  const getCommissionEstimate = (dealValue: number) => {
    const base = 0.07;
    const additionalSteps = Math.floor(Math.max(0, dealValue - 10000) / 15000) * 0.015;
    return Math.min(0.13, base + additionalSteps);
  };

  // Drag and Drop implementation
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    setActiveDragId(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStage: PipelineStage) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    moveStage(id, targetStage);
    setActiveDragId(null);
  };

  // Stage shifting
  const moveStage = (id: string, newStage: PipelineStage) => {
    const found = prospects.find(p => p.id === id);
    if (!found) return;
    if (found.stage === newStage) return;

    const updated: Prospect = {
      ...found,
      stage: newStage,
      daysInStage: 0,
      invoiceNumber: newStage === 'Closed Won' ? (found.invoiceNumber || `INV-2026-${Math.floor(Math.random() * 8000 + 1000)}`) : null,
      invoicePaid: newStage === 'Closed Won' ? found.invoicePaid : false
    };

    onUpdateProspect(updated);
    
    onLogActivity({
      id: 'act_' + Date.now(),
      date: new Date().toISOString(),
      title: `Deal advanced to "${newStage}"`,
      description: `Moved ${found.company}'s deal directly to ${newStage}. Valuation: $${found.dealValue.toLocaleString()}`,
      type: 'system',
      prospectName: found.name,
      companyName: found.company
    });
  };

  const startEditInvoice = (p: Prospect) => {
    setEditingInvoiceId(p.id);
    setInvoiceNumber(p.invoiceNumber || `INV-2026-${Math.floor(Math.random() * 8000 + 1000)}`);
    setInvoicePaid(p.invoicePaid);
  };

  const saveInvoiceDetails = (p: Prospect) => {
    const updated: Prospect = {
      ...p,
      invoiceNumber: invoiceNumber.trim() || null,
      invoicePaid: invoicePaid
    };
    onUpdateProspect(updated);
    setEditingInvoiceId(null);

    if (invoicePaid && !p.invoicePaid) {
      onLogActivity({
        id: 'act_' + Date.now(),
        date: new Date().toISOString(),
        title: "Deal Payment Confirmed",
        description: `Issuer confirmed invoice ${invoiceNumber} is marked elements paid for ${p.company}`,
        type: 'deal',
        prospectName: p.name,
        companyName: p.company
      });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in" id="crm-tab">
      
      {/* Target Pipeline indicators */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-[#EBEBEB] p-5 rounded-2xl shadow-xs">
        <div>
          <span className="text-[10px] font-mono text-[#9B9B9B] uppercase font-bold tracking-wider block">CRM Pipeline Release compliance guidelines</span>
          <h2 className="text-base font-display font-bold text-[#1A1A1A] tracking-tight mt-0.5 uppercase">Unified Account Pipeline Board</h2>
          <p className="text-xs text-[#6B6B6B] mt-1 pr-4 leading-relaxed font-sans">
            Stuck over 7 days triggers the Amber alerts. Shift deals seamlessly by dragging cards or leveraging quick-jump buttons.
          </p>
        </div>

        <div className="bg-[#FAF9F6] border border-[#ECECE9] p-3.5 rounded-xl text-xs flex gap-6 font-mono select-none">
          <div>
            <span className="text-[#9B9B9B] uppercase text-[9px] font-bold block mb-0.5">Active Pipeline Val</span>
            <span className="font-display font-bold text-sm text-[#1A1A1A]">
              ${prospects.filter(p => p.stage !== 'Closed Won' && p.stage !== 'Closed Lost').reduce((sum, p) => sum + p.dealValue, 0).toLocaleString()}
            </span>
          </div>
          <div className="border-l border-[#E5E5E5] pl-6">
            <span className="text-[#9B9B9B] uppercase text-[9px] font-bold block mb-0.5">Commissions validated</span>
            <span className="font-display font-medium text-sm text-[#16A34A] bg-[#ECFDF5] px-1.5 py-0.5 rounded-md">
              ${prospects.filter(p => p.stage === 'Closed Won' && p.invoicePaid).reduce((sum, p) => sum + p.dealValue * getCommissionEstimate(p.dealValue), 0).toLocaleString(undefined, {maximumFractionDigits: 0})}
            </span>
          </div>
        </div>
      </div>

      {/* Kanban columns scroll area */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex gap-4 overflow-x-auto pb-5 pt-1.5 h-[620px] select-none" 
        id="kanban-pipeline-stage-scroll"
      >
        {stages.map(st => {
          const colDeals = prospects.filter(p => p.stage === st);
          const colSum = colDeals.reduce((sum, p) => sum + p.dealValue, 0);

          return (
            <motion.div 
              variants={columnVariants}
              key={st}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, st)}
              className="w-[290px] shrink-0 bg-white border border-[#E9E9E9] flex flex-col h-full rounded-2xl shadow-xs overflow-hidden"
              id={`kanban-column-${st.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Column header info */}
              <div className="p-3.5 border-b border-[#F0F0F0] bg-[#FAF9F6] flex items-center justify-between shrink-0">
                <div>
                  <h3 className="text-xs font-display font-bold text-[#1A1A1A] tracking-tight uppercase">{st}</h3>
                  <span className="text-[10px] font-mono text-[#9B9B9B]">{colDeals.length} accounts</span>
                </div>
                <span className="text-xs font-mono font-bold text-[#1A1A1A] bg-white border border-[#E5E5E5] px-2 py-0.5 rounded-lg shadow-2xs">
                  ${(colSum / 1000).toFixed(0)}k
                </span>
              </div>

              {/* Cards column layout */}
              <div className="flex-1 p-3.5 space-y-3.5 overflow-y-auto bg-[#FBFBFA]">
                {colDeals.length > 0 ? (
                  colDeals.map(p => {
                    const commissionPct = getCommissionEstimate(p.dealValue);
                    const estCommission = p.dealValue * commissionPct;
                    const isStale = p.daysInStage >= 7;
                    const indexStage = stages.indexOf(p.stage);

                    return (
                      <motion.div
                        layoutId={`card-${p.id}`}
                        whileHover={{ y: -2, transition: { duration: 0.1 } }}
                        key={p.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, p.id)}
                        className={`bg-white border rounded-xl p-4 space-y-3.5 cursor-grab relative hover:shadow-xs transition-shadow duration-150 ${
                          isStale 
                            ? 'border-amber-400 border-l-4 shadow-amber-500/2' 
                            : 'border-[#E9E9E9] hover:border-[#1A1A1A]/25'
                        }`}
                        id={`crm-deal-card-${p.id}`}
                      >
                        {/* Static Metadata */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2 select-none">
                            <span className="text-[10px] font-mono uppercase font-bold text-[#9B9B9B] tracking-wider leading-none truncate">
                              {p.company}
                            </span>
                            <span className="text-xs shrink-0 select-none">{p.territory === 'UK' ? '🇬🇧' : p.territory === 'US' ? '🇺🇸' : '🇦🇺'}</span>
                          </div>
                          <h4 className="text-xs font-bold text-[#1A1A1A] font-sans leading-snug tracking-tight truncate">{p.name}</h4>
                          <p className="text-[10px] text-[#6B6B6B] leading-none truncate">{p.title}</p>
                        </div>

                        {/* Deal values & Stale markers */}
                        <div className="flex items-center justify-between text-[11px] font-mono select-none hover:opacity-90 pt-0.5">
                          <span className="text-sm font-bold text-[#1A1A1A]">${p.dealValue.toLocaleString()}</span>
                          
                          <span className={`text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 font-semibold ${
                            isStale ? 'text-amber-800 bg-amber-50 animate-pulse' : 'text-[#6B6B6B] bg-[#FAFAFA]'
                          }`}>
                            <Clock className="h-3 w-3 shrink-0 opacity-80" /> {p.daysInStage}D here
                          </span>
                        </div>

                        {/* Invoice & Commission checks specifically for Closed Won */}
                        {st === 'Closed Won' && (
                          <div className="border-t border-[#F0F0F0] pt-3.5 space-y-2.5 text-[11px] font-sans">
                            {editingInvoiceId === p.id ? (
                              <div className="space-y-2 p-3.5 border border-dashed border-[#CCCCCC] bg-[#FDFDFD] rounded-xl">
                                <input
                                  type="text"
                                  placeholder="INV-XXXX"
                                  value={invoiceNumber}
                                  onChange={(e) => setInvoiceNumber(e.target.value)}
                                  className="w-full text-xs font-mono px-3 py-1.5 bg-white border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-black"
                                />
                                <label className="flex items-center gap-2 cursor-pointer text-[10px] font-mono">
                                  <input
                                    type="checkbox"
                                    checked={invoicePaid}
                                    onChange={(e) => setInvoicePaid(e.target.checked)}
                                    className="accent-[#1A1A1A] h-3.5 w-3.5 rounded"
                                  />
                                  <span>Invoice Paid ✓</span>
                                </label>
                                <button
                                  type="button"
                                  onClick={() => saveInvoiceDetails(p)}
                                  className="w-full py-1.5 bg-[#1A1A1A] hover:bg-[#2A2A2A] text-[10px] text-white font-mono font-bold rounded-lg uppercase tracking-wider"
                                >
                                  Save Invoice
                                </button>
                              </div>
                            ) : (
                              <div className="space-y-1.5 text-xs text-[#525252]">
                                <div className="flex justify-between items-center bg-gray-50 p-1.5 rounded-lg border border-gray-100">
                                  <span className="text-[10px] text-[#888888] font-mono uppercase font-bold tracking-tight">Status:</span>
                                  <span className={`font-semibold text-[10px] px-2 py-0.5 rounded ${p.invoicePaid ? 'text-emerald-800 bg-emerald-50 border border-emerald-100' : 'text-rose-800 bg-rose-50 border border-rose-100'}`}>
                                    {p.invoicePaid ? 'PAID & SECURED' : 'UNPAID (COMM ESCROW)'}
                                  </span>
                                </div>
                                <div className="flex justify-between items-center text-[11px] px-0.5">
                                  <span className="text-[#9B9B9B]">Invoice #:</span>
                                  <span className="font-mono text-[#1A1A1A] font-semibold">{p.invoiceNumber || 'None'}</span>
                                </div>
                                <div className="flex justify-between items-center text-[11px] px-0.5">
                                  <span className="text-[#9B9B9B]">Est Split:</span>
                                  <span className={`font-mono font-bold ${p.invoicePaid ? 'text-[#16A34A]' : 'text-gray-400'}`}>
                                    ${estCommission.toLocaleString(undefined, {maximumFractionDigits: 0})}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => startEditInvoice(p)}
                                  className="w-full text-center text-[10px] font-mono text-[#1A1A1A] hover:underline pt-1 cursor-pointer block"
                                >
                                  Adjust Invoice Details
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                        {/* General non-won Commission displays */}
                        {st !== 'Closed Won' && (
                          <div className="text-[10px] font-mono border-t border-[#F0F0F0] pt-2.5 flex justify-between text-[#6B6B6B] select-none">
                            <span>SDR Split ({(commissionPct * 100).toFixed(1)}%)</span>
                            <span className="font-semibold text-gray-700">${estCommission.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                          </div>
                        )}

                        {/* Left / Right arrow steps shift buttons for accessibility */}
                        <div className="border-t border-[#F5F5F5] pt-2 flex items-center justify-between shrink-0">
                          <button
                            type="button"
                            disabled={indexStage === 0}
                            onClick={() => moveStage(p.id, stages[indexStage - 1])}
                            className={`p-1.5 border border-[#ECECE9] rounded-lg bg-white shadow-3xs transition-all ${indexStage === 0 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-gray-100 cursor-pointer'}`}
                            title="Shift Left Stage"
                            id={`shift-left-${p.id}`}
                          >
                            <ArrowLeft className="h-3.5 w-3.5 text-[#525252]" />
                          </button>

                          <span className="text-[9px] font-mono text-[#9B9B9B] uppercase tracking-wider select-none">Step Shift</span>

                          <button
                            type="button"
                            disabled={indexStage === stages.length - 1}
                            onClick={() => moveStage(p.id, stages[indexStage + 1])}
                            className={`p-1.5 border border-[#ECECE9] rounded-lg bg-white shadow-3xs transition-all ${indexStage === stages.length - 1 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-gray-100 cursor-pointer'}`}
                            title="Shift Right Stage"
                            id={`shift-right-${p.id}`}
                          >
                            <ArrowRight className="h-3.5 w-3.5 text-[#525252]" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-[10px] font-mono text-[#9B9B9B] bg-white border border-dashed border-[#E5E5E5] rounded-xl select-none">
                    No matching deals. Drag cards here to shift pipeline.
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
