/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Prospect, AppSettings } from '../types';
import { Search, RotateCw, Plus, Users, ArrowUpRight, CheckCircle2, Shield, AlertTriangle, Trash2, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProspectsProps {
  prospects: Prospect[];
  settings: AppSettings;
  onAddProspect: (p: Prospect) => void;
  onUpdateProspect: (p: Prospect) => void;
  onDeleteProspect: (id: string) => void;
  onNavigateToTab: (tab: 'outreach' | 'calls' | 'pipeline') => void;
  selectedProspect: Prospect | null;
  setSelectedProspect: (p: Prospect | null) => void;
}

export function Prospects({ 
  prospects, 
  settings, 
  onAddProspect, 
  onUpdateProspect, 
  onDeleteProspect,
  onNavigateToTab,
  selectedProspect,
  setSelectedProspect
}: ProspectsProps) {
  
  const [searchCompany, setSearchCompany] = useState('');
  const [selectedTerritory, setSelectedTerritory] = useState<'UK' | 'US' | 'AU'>('US');
  const [loading, setLoading] = useState(false);
  const [loadMessage, setLoadMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Loading indicator messages
  const loadingMessages = [
    "Scouring public news and project logs...",
    "Querying Construction registries & tenders...",
    "Analyzing LinkedIn decision-maker profiles...",
    "Evaluating sub-contractor scheduling pain points...",
    "Synthesizing results & calculating fit scores..."
  ];

  const triggerResearch = async () => {
    if (!searchCompany.trim()) {
      setErrorMsg("Please provide a construction or real-estate company name to research.");
      return;
    }
    setErrorMsg('');
    setLoading(true);
    
    let index = 0;
    setLoadMessage(loadingMessages[0]);
    const timer = setInterval(() => {
      index = (index + 1) % loadingMessages.length;
      setLoadMessage(loadingMessages[index]);
    }, 2800);

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company: searchCompany.trim(), territory: selectedTerritory })
      });

      if (!response.ok) {
        throw new Error("Unable to complete business research. Server returned an error.");
      }

      const resData = await response.json();
      if (resData && resData.data) {
        const item = resData.data;
        const sizeVal = Number(item.size || 100);
        const revenueVal = Number(item.revenue || 12000000);
        
        const newProspect: Prospect = {
          id: 'p_' + Date.now(),
          name: item.decisionMaker?.name || "Operations Lead",
          title: item.decisionMaker?.title || "Project Director",
          company: item.companyName || searchCompany.trim(),
          industry: item.industry || "Construction Technology Partner",
          size: sizeVal,
          revenue: revenueVal,
          email: item.decisionMaker?.email || `prospect@${searchCompany.toLowerCase().replace(/\s+/g, '')}.com`,
          linkedin: item.decisionMaker?.linkedin || "https://linkedin.com",
          territory: selectedTerritory,
          news: item.news || "Actively expanding logistical construction pipelines across the region.",
          painPoints: item.painPoints || ["Manual sub-contractor scheduling", "Material logistics waste"],
          score: item.score || 7,
          scoreBreakdown: item.scoreBreakdown || { companyFit: 3, intentSignals: 2, engagementPotential: 2 },
          stage: 'Prospect',
          dealValue: Math.floor(sizeVal * 150),
          lastContactDate: null,
          lastContactChannel: null,
          nextActionDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
          nextActionLabel: 'Day 1 Outreach sequence setup',
          daysInStage: 0,
          notes: `Added through automated SDR search agent. Lead fit score matches priority tiering guidelines.`,
          callTranscripts: [],
          invoiceNumber: null,
          invoicePaid: false,
          sequenceStatus: 'not_started',
          sequenceStep: 0
        };

        onAddProspect(newProspect);
        setSelectedProspect(newProspect); // Auto-expand
        setSearchCompany('');
      } else {
        throw new Error("Blank results received. Please try again.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to finalize research pipelines.");
    } finally {
      clearInterval(timer);
      setLoading(false);
    }
  };

  const toggleDnc = (p: Prospect) => {
    const updated: Prospect = {
      ...p,
      sequenceStatus: p.sequenceStatus === 'dnc' ? 'not_started' : 'dnc'
    };
    onUpdateProspect(updated);
    if (selectedProspect?.id === p.id) {
      setSelectedProspect(updated);
    }
  };

  const getPriorityInfo = (score: number) => {
    if (score >= 7) return { label: 'Contact within 24h', class: 'bg-[#F0FDF4] text-[#16A34A] border border-[#16A34A]/20 font-mono text-[10px] uppercase font-bold rounded-md px-2 py-0.5' };
    if (score >= 4) return { label: 'Contact within 72h', class: 'bg-[#FFFBEB] text-[#B45309] border border-[#B45309]/20 font-mono text-[10px] uppercase font-bold rounded-md px-2 py-0.5' };
    return { label: 'Nurture list only', class: 'bg-gray-100 text-gray-500 border border-gray-200 font-mono text-[10px] uppercase font-bold rounded-md px-2 py-0.5' };
  };

  return (
    <div className="space-y-6" id="prospects-tab">
      
      {/* Target search form */}
      <div className="bg-white border border-[#EBEBEB] p-6 rounded-2xl shadow-xs">
        <h2 className="text-sm font-display font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Company Sourcing & Research Engine</h2>
        <p className="text-xs text-[#6B6B6B] mb-4 font-sans">
          Ground the AI SDR in targeted outbound business intelligence using secure real-time search queries across markets.
        </p>

        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="h-4 w-4 absolute left-3.5 top-3.5 text-[#9B9B9B]" />
            <input
              type="text"
              placeholder="Enter builder, contractor, or development company (e.g., Vertex Civil UK, Hanson Builders)"
              value={searchCompany}
              onChange={(e) => setSearchCompany(e.target.value)}
              disabled={loading}
              className="w-full text-xs pl-10 pr-4 py-3.5 bg-white border border-[#E5E5E5] rounded-xl focus:border-[#1A1A1A] focus:outline-none transition-all placeholder:text-[#9B9B9B]"
              id="company-research-input"
            />
          </div>

          <div className="w-[180px] shrink-0">
            <select
              value={selectedTerritory}
              onChange={(e) => setSelectedTerritory(e.target.value as 'UK' | 'US' | 'AU')}
              disabled={loading}
              className="w-full text-xs px-4.5 py-3.5 bg-white border border-[#E5E5E5] rounded-xl focus:border-[#1A1A1A] focus:outline-none transition-all font-sans cursor-pointer"
              id="territory-select-input"
            >
              <option value="US">🇺🇸 United States</option>
              <option value="UK">🇬🇧 United Kingdom</option>
              <option value="AU">🇦🇺 Australia</option>
            </select>
          </div>

          <button
            type="button"
            onClick={triggerResearch}
            disabled={loading}
            className="px-6 py-3.5 font-display font-bold text-xs text-white bg-[#1A1A1A] hover:bg-[#2A2A2A] rounded-xl transition-all disabled:bg-[#9B9B9B] flex items-center justify-center gap-2 select-none cursor-pointer"
            id="trigger-research-btn"
          >
            {loading ? <RotateCw className="h-3.5 w-3.5 animate-spin" /> : null}
            {loading ? "Agent Mining..." : "Research Company"}
          </button>
        </div>

        {/* Loading display */}
        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="overflow-hidden"
              id="prospects-loading"
            >
              <div className="p-4 bg-[#FBFBFA] border border-dashed border-[#CCCCCC] rounded-xl flex items-center gap-4">
                <div className="p-3 bg-white border border-gray-100 rounded-xl shadow-2xs relative shrink-0">
                  <RotateCw className="h-4 w-4 animate-spin text-black" />
                </div>
                <div className="text-xs space-y-0.5">
                  <span className="font-display font-bold text-[#1A1A1A] block">SDR AI Researching: {searchCompany}</span>
                  <span className="text-[#6B6B6B] animate-pulse font-mono text-[11px]">{loadMessage}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {errorMsg && (
          <div className="mt-4 p-3.5 bg-red-50 border border-red-100 text-red-800 text-xs rounded-xl flex items-center gap-2.5">
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Prospect List and detail layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: Sticky Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="border-b border-[#E5E5E5] pb-2.5 flex items-center justify-between select-none">
            <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-[#6B6B6B]">Managed Sourcing Accounts ({prospects.length})</h3>
            <span className="text-[10px] text-[#9B9B9B] font-mono bg-white border border-gray-200 px-1.5 py-0.5 rounded">SELECT ROW FOR INTEL AUDIT</span>
          </div>

          <div className="bg-white border border-[#EBEBEB] overflow-hidden rounded-2xl shadow-xs relative min-h-[420px]">
            <table className="w-full text-xs text-left" id="prospects-table">
              <thead>
                <tr className="border-b border-[#EBEBEB] bg-[#FAF9F6] text-[10px] font-mono uppercase font-bold tracking-wider text-[#6B6B6B] select-none">
                  <th className="p-4 font-bold">Details</th>
                  <th className="p-4 font-bold">Market</th>
                  <th className="p-4 font-bold text-center">Score</th>
                  <th className="p-4 font-bold">CRM Stage</th>
                  <th className="p-4 font-bold">Action Due</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {prospects.length > 0 ? (
                  prospects.map(p => {
                    const isSelected = selectedProspect?.id === p.id;
                    const priority = getPriorityInfo(p.score);
                    const isDnc = p.sequenceStatus === 'dnc';
                    
                    return (
                      <tr 
                        key={p.id}
                        onClick={() => setSelectedProspect(p)}
                        className={`cursor-pointer transition-all duration-150 ${
                          isSelected ? 'bg-[#F5F5F4] border-l-2 border-[#1A1A1A]' : 'hover:bg-gray-50/50'
                        } ${isDnc ? 'opacity-40 line-through' : ''}`}
                        id={`prospect-row-${p.id}`}
                      >
                        <td className="p-4">
                          <div className="font-bold text-[#1A1A1A] tracking-tight">{p.company}</div>
                          <div className="text-[11px] text-[#6B6B6B] font-medium mt-0.5">{p.name} · {p.title}</div>
                        </td>
                        <td className="p-4 select-none">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1A1A1A]">
                            <span className="text-base leading-none shrink-0" title={p.territory}>
                              {p.territory === 'UK' ? '🇬🇧' : p.territory === 'US' ? '🇺🇸' : '🇦🇺'}
                            </span>
                            <span className="font-mono text-[10px] text-gray-500">{p.territory}</span>
                          </div>
                        </td>
                        <td className="p-4 text-center select-none font-mono">
                          <span className={`inline-block px-2.5 py-0.5 text-[11px] font-bold rounded-lg ${
                            p.score >= 7 ? 'text-[#16A34A] bg-[#ECFDF5]' : p.score >= 4 ? 'text-amber-700 bg-amber-50' : 'text-gray-500 bg-gray-100'
                          }`}>
                            {p.score}/10
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="font-mono font-semibold text-[11px] text-gray-700">{p.stage}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-[11px] font-mono text-[#6B6B6B] font-medium block">
                            {p.nextActionLabel || 'Completed'}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="p-12 text-center text-xs text-[#9B9B9B] font-mono">
                      No prospect accounts monitored. Enter a builder name to generate an AI search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column: Selected Detailed Card */}
        <div className="space-y-4">
          <div className="border-b border-[#E5E5E5] pb-2.5">
            <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-[#6B6B6B]">Prospect Profile Audit</h3>
          </div>

          <AnimatePresence mode="wait">
            {selectedProspect ? (
              <motion.div 
                key={selectedProspect.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="bg-white border border-[#EBEBEB] p-5.5 rounded-2xl shadow-xs space-y-5" 
                id="prospect-detail-card"
              >
                {/* Header */}
                <div className="border-b border-[#F0F0F0] pb-3.5">
                  <div className="flex items-center gap-1.5 mb-1.5 select-none">
                    <span className="text-base">{selectedProspect.territory === 'UK' ? '🇬🇧' : selectedProspect.territory === 'US' ? '🇺🇸' : '🇦🇺'}</span>
                    <span className="text-[10px] font-mono uppercase font-bold text-gray-500">&nbsp;{selectedProspect.territory} Outbound Target</span>
                  </div>
                  <h4 className="text-lg font-display font-bold text-[#1A1A1A] tracking-tight leading-tight mb-0.5">{selectedProspect.company}</h4>
                  <span className="text-[10px] bg-[#FAF9F6] border border-[#EBEBEB] text-[#6B6B6B] px-2 py-0.5 font-mono uppercase tracking-wider rounded font-medium">
                    {selectedProspect.industry}
                  </span>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 text-xs border border-[#E9E9E9] bg-[#FAF9F6] p-3.5 rounded-xl divide-x divide-[#E2E2E2] font-mono select-none shadow-3xs">
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider font-semibold text-[#888888]">Est. Value size</span>
                    <span className="font-bold text-[#1A1A1A] text-xs block mt-1">${selectedProspect.revenue.toLocaleString()}</span>
                  </div>
                  <div className="pl-4">
                    <span className="block text-[9px] uppercase tracking-wider font-semibold text-[#888888]">Emp. Size index</span>
                    <span className="font-bold text-[#1A1A1A] text-xs block mt-1">{selectedProspect.size} crew</span>
                  </div>
                </div>

                {/* Decision Maker */}
                <div className="space-y-1.5">
                  <span className="block text-[9px] font-mono uppercase font-bold text-[#9B9B9B]">Identified Decision Maker</span>
                  <div className="p-3.5 border border-[#ECECE9] bg-white rounded-xl space-y-2">
                    <div>
                      <div className="font-bold text-xs text-[#1A1A1A]">{selectedProspect.name}</div>
                      <div className="text-[11px] text-[#6B6B6B] font-medium leading-none mt-0.5">{selectedProspect.title}</div>
                    </div>
                    
                    <div className="flex flex-col gap-1.5 text-[11px] font-mono pt-2 border-t border-[#F0F0F0] text-[#525252]">
                      <span className="truncate">Email: <span className="text-[#1A1A1A] font-bold select-all">&nbsp;{selectedProspect.email}</span></span>
                      <span className="text-[#525252]">LinkedIn: <a href={selectedProspect.linkedin} target="_blank" rel="noopener noreferrer" className="text-black font-semibold underline">&nbsp;DM Profile</a></span>
                    </div>
                  </div>
                </div>

                {/* Lead Score Framework breakdown */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] uppercase font-mono font-bold text-[#9B9B9B]">Validation Checklist</span>
                    <span className={getPriorityInfo(selectedProspect.score).class}>
                      {getPriorityInfo(selectedProspect.score).label}
                    </span>
                  </div>

                  <div className="p-3.5 border border-[#ECECE9] rounded-xl space-y-2.5 font-mono text-[11px] bg-white shadow-3xs">
                    <div className="flex justify-between items-center text-gray-600">
                      <span>Company Fit (Industry/Size)</span>
                      <span className="text-[#1A1A1A] font-bold">{selectedProspect.scoreBreakdown?.companyFit || 0}/4</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-600">
                      <span>Intent Signals (Scaling indicators)</span>
                      <span className="text-[#1A1A1A] font-bold">{selectedProspect.scoreBreakdown?.intentSignals || 0}/3</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-600">
                      <span>Engagement Potential (DM Active)</span>
                      <span className="text-[#1A1A1A] font-bold">{selectedProspect.scoreBreakdown?.engagementPotential || 0}/3</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-[#F0F0F0] font-sans font-bold text-xs">
                      <span className="text-[#1A1A1A]">Total Lead Score Index</span>
                      <span className="text-black font-mono text-sm bg-gray-100 px-2 py-0.5 rounded-lg">{selectedProspect.score}/10</span>
                    </div>
                  </div>
                </div>

                {/* Recent News content */}
                <div className="space-y-1 select-none">
                  <span className="block text-[9px] uppercase font-mono font-bold text-[#9B9B9B]">Soured Market Trigger events</span>
                  <p className="text-xs text-[#333333] bg-[#FAFBFB] border border-[#ECECE9] p-3.5 rounded-xl text-justify leading-relaxed font-sans">
                    {selectedProspect.news}
                  </p>
                </div>

                {/* Site pain points */}
                <div className="space-y-1.5 select-none">
                  <span className="block text-[9px] uppercase font-mono font-bold text-[#9B9B9B]">Identified logistical pain points</span>
                  <ul className="space-y-1 text-xs text-[#525252] pl-4 list-disc font-sans leading-relaxed">
                    {selectedProspect.painPoints.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>

                {/* Action buttons */}
                <div className="space-y-2 pt-3.5 border-t border-[#F0F0F0]">
                  <button
                    type="button"
                    onClick={() => onNavigateToTab('outreach')}
                    className="w-full py-3 bg-[#1A1A1A] hover:bg-[#2A2A2A] rounded-xl font-display font-semibold text-xs text-white transition-all text-center flex items-center justify-center gap-1.5 select-none cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Initialize 7-Touch Sequences
                  </button>

                  <div className="grid grid-cols-2 gap-2 font-mono">
                    <button
                      type="button"
                      onClick={() => onNavigateToTab('calls')}
                      className="py-2.5 bg-white border border-[#E5E5E5] hover:bg-[#FAF9F6] rounded-xl text-xs text-[#1A1A1A] font-bold text-center cursor-pointer transition-all"
                    >
                      📞 Live Phone Call
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigateToTab('pipeline')}
                      className="py-2.5 bg-white border border-[#E5E5E5] hover:bg-[#FAF9F6] rounded-xl text-xs text-[#1A1A1A] font-bold text-center cursor-pointer transition-all"
                    >
                      🗂 Pipeline Kanban
                    </button>
                  </div>

                  <div className="pt-2 flex justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleDnc(selectedProspect)}
                      className={`text-xs font-mono px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                        selectedProspect.sequenceStatus === 'dnc'
                          ? 'bg-rose-50 border-rose-100 text-rose-600 hover:bg-rose-100/50'
                          : 'border-amber-100 bg-amber-50 text-amber-700 hover:bg-amber-100/40'
                      }`}
                    >
                      ⚠️ {selectedProspect.sequenceStatus === 'dnc' ? "Remove blacklist (Active)" : "Flag Blacklist (DNC)"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Remove ${selectedProspect.company} from target records?`)) {
                          onDeleteProspect(selectedProspect.id);
                          setSelectedProspect(null);
                        }
                      }}
                      className="text-xs font-mono px-3 py-2 border border-rose-100 bg-rose-50 hover:bg-rose-100 text-rose-600 transition-all flex items-center gap-1 cursor-pointer rounded-xl"
                    >
                      <Trash2 className="h-3 w-3" /> Purge Account
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white border border-[#E5E5E5] p-10 text-center text-xs text-[#9B9B9B] font-mono rounded-xl select-none">
                Select a builder company profile from the managed accounts to expand full parameters.
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
