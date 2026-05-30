/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Prospect, ActivityLog } from '../types';
import { 
  AlertCircle, 
  ArrowUpRight, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Clock, 
  Calendar, 
  ChevronRight, 
  TrendingUp, 
  Users, 
  Target, 
  DollarSign,
  Activity
} from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  prospects: Prospect[];
  activityLogs: ActivityLog[];
  commissionRate: number;
  monthlyTarget: number;
  onNavigateToTab: (tab: 'prospects' | 'pipeline' | 'calls' | 'outreach') => void;
  onSelectProspect: (prospect: Prospect) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: "spring", 
      stiffness: 120, 
      damping: 18 
    } 
  }
};

const listItemVariants = {
  hidden: { opacity: 0, x: -10 },
  show: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      type: "spring", 
      stiffness: 150, 
      damping: 20 
    } 
  }
};

export function Dashboard({ 
  prospects, 
  activityLogs, 
  commissionRate, 
  monthlyTarget, 
  onNavigateToTab,
  onSelectProspect
}: DashboardProps) {

  // Calculations
  const activePipelineStages = ['Prospect', 'Contacted', 'Qualified', 'Demo Scheduled', 'Proposal Sent', 'Negotiation'];
  const activePipeline = prospects
    .filter(p => activePipelineStages.includes(p.stage))
    .reduce((sum, p) => sum + p.dealValue, 0);

  const monthlyRevenue = prospects
    .filter(p => p.stage === 'Closed Won' && p.invoicePaid)
    .reduce((sum, p) => sum + p.dealValue, 0);

  const meetingsBooked = prospects.filter(p => p.stage === 'Demo Scheduled').length;

  const totalQualifiedCount = prospects.filter(p => p.stage !== 'Prospect' && p.stage !== 'Closed Lost').length;
  const wonCount = prospects.filter(p => p.stage === 'Closed Won').length;
  const conversionRate = totalQualifiedCount > 0 ? (wonCount / totalQualifiedCount) * 100 : 12.5;

  const isPipelineBelowTarget = activePipeline < 90000;

  const priorityProspects = prospects
    .filter(p => p.stage !== 'Closed Won' && p.stage !== 'Closed Lost' && p.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6" 
      id="dashboard-tab"
    >
      
      {/* Aesthetic Alert Panel */}
      {isPipelineBelowTarget && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative overflow-hidden bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 p-4 rounded-xl flex items-center justify-between" 
          id="pipeline-health-banner"
        >
          {/* Background subtle mesh effect */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-radial-gradient from-red-500/5 to-transparent pointer-events-none" />
          
          <div className="flex items-start gap-3.5 relative z-10">
            <div className="p-2 bg-red-100 rounded-lg text-red-600 self-center">
              <AlertCircle className="h-5 w-5 shrink-0" />
            </div>
            <div className="text-xs space-y-0.5">
              <span className="font-display font-semibold text-red-950 text-sm block">
                Active Pipeline Deficit (${activePipeline.toLocaleString()} / $90,000 threshold)
              </span>
              <p className="text-red-750/90 leading-relaxed font-sans max-w-2xl">
                Your target pipeline levels are running lower than safety margins. For healthy monthly revenue, source and qualify more high-value outbound companies to buffer downstream customer conversions.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateToTab('prospects')}
            className="shrink-0 ml-4 px-4 py-2 font-display text-xs font-semibold bg-red-900 hover:bg-red-950 text-white rounded-lg shadow-sm transition-all duration-150 uppercase tracking-wider"
          >
            Sourcing Hub &nbsp;&rarr;
          </button>
        </motion.div>
      )}

      {/* 4 Premium Metric Columns */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5" id="dashboard-metrics-grid">
        {/* Metric 1 */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -3, transition: { duration: 0.1 } }}
          className="bg-white border border-[#EBEBEB] p-5 relative select-none rounded-[16px] group shadow-xs hover:shadow-sm hover:border-[#1A1A1A]/10 transition-all"
        >
          <div className="flex items-center justify-between pointer-events-none">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B6B6B] block">Paid Revenue (Uncommitted)</span>
            <div className="p-1.5 bg-[#F0FDF4] text-[#16A34A] rounded-lg">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
          </div>
          <span className="font-display text-3xl font-bold text-[#1a1a1a] tracking-tight mt-2 block">
            ${monthlyRevenue.toLocaleString()}
          </span>
          <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-[#FAFAFA]">
            <span className="text-[10px] text-[#9B9B9B] font-sans uppercase tracking-tight">Split earned ({(commissionRate * 100).toFixed(1)}%)</span>
            <span className="text-xs font-mono font-bold text-[#16A34A] bg-[#E8F9EE] px-2 py-0.5 rounded-md">
              +${(monthlyRevenue * commissionRate).toLocaleString(undefined, {maximumFractionDigits: 0})}
            </span>
          </div>
        </motion.div>

        {/* Metric 2 */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -3, transition: { duration: 0.1 } }}
          className="bg-white border border-[#EBEBEB] p-5 relative select-none rounded-[16px] group shadow-xs hover:shadow-sm hover:border-[#1A1A1A]/10 transition-all"
        >
          <div className="flex items-center justify-between pointer-events-none">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B6B6B] block">Active Pipeline Value</span>
            <div className="p-1.5 bg-[#EFF6FF] text-[#2563EB] rounded-lg">
              <Target className="h-3.5 w-3.5" />
            </div>
          </div>
          <span className="font-display text-3xl font-bold text-[#1a1a1a] tracking-tight mt-2 block">
            ${activePipeline.toLocaleString()}
          </span>
          <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-[#FAFAFA]">
            <span className="text-[10px] text-[#9B9B9B] font-sans uppercase tracking-tight">Minimum KPI Cushion</span>
            <span className="text-xs font-mono font-medium text-[#4B5563] bg-[#F3F4F6] px-2 py-0.5 rounded-md">
              $90,000 threshold
            </span>
          </div>
        </motion.div>

        {/* Metric 3 */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -3, transition: { duration: 0.1 } }}
          className="bg-white border border-[#EBEBEB] p-5 relative select-none rounded-[16px] group shadow-xs hover:shadow-sm hover:border-[#1A1A1A]/10 transition-all"
        >
          <div className="flex items-center justify-between pointer-events-none">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B6B6B] block">Key Demos Hooked</span>
            <div className="p-1.5 bg-[#FDF2F8] text-[#DB2777] rounded-lg">
              <Users className="h-3.5 w-3.5" />
            </div>
          </div>
          <span className="font-display text-3xl font-bold text-[#1a1a1a] tracking-tight mt-2 block">
            {meetingsBooked} <span className="text-xs font-sans font-medium text-[#6B6B6B]">scheduled</span>
          </span>
          <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-[#FAFAFA]">
            <span className="text-[10px] text-[#9B9B9B] font-sans uppercase tracking-tight">Next 30D Forecast</span>
            <span className="text-xs font-mono font-medium text-[#1D4ED8] bg-[#EFF6FF] px-2 py-0.5 rounded-md">
              ${(activePipeline * 0.15).toLocaleString(undefined, {maximumFractionDigits: 0})} value
            </span>
          </div>
        </motion.div>

        {/* Metric 4 */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ y: -3, transition: { duration: 0.1 } }}
          className="bg-white border border-[#EBEBEB] p-5 relative select-none rounded-[16px] group shadow-xs hover:shadow-sm hover:border-[#1A1A1A]/10 transition-all"
        >
          <div className="flex items-center justify-between pointer-events-none">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B6B6B] block">SDR Conversion Rate</span>
            <div className="p-1.5 bg-[#FFFBEB] text-[#D97706] rounded-lg">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </div>
          </div>
          <span className="font-display text-3xl font-bold text-[#1a1a1a] tracking-tight mt-2 block">
            {conversionRate.toFixed(1)}%
          </span>
          <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-[#FAFAFA]">
            <span className="text-[10px] text-[#9B9B9B] font-sans uppercase tracking-tight">Minimum Standard Rate</span>
            <span className="text-xs font-mono font-bold text-[#16A34A] bg-[#ECFDF5] px-2 py-0.5 rounded-md">
              &ge; 10.0% Goal
            </span>
          </div>
        </motion.div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-columns-split">
        
        {/* Left Priority Actions panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-2.5">
            <h2 className="text-sm font-display font-semibold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#1A1A1A]"></span>
              Priority Outreach Hotlist
            </h2>
            <button
              onClick={() => onNavigateToTab('prospects')}
              className="text-xs font-mono font-medium text-[#6B6B6B] hover:text-[#1A1A1A] hover:underline transition-all"
            >
              Configure Research List &rarr;
            </button>
          </div>

          <div className="space-y-3">
            {priorityProspects.length > 0 ? (
              priorityProspects.map((p, index) => {
                const isHigh = p.score >= 7;
                return (
                  <motion.div 
                    variants={listItemVariants}
                    key={p.id}
                    onClick={() => onSelectProspect(p)}
                    className="bg-white border border-[#E9E9E9] rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:border-[#1A1A1A] hover:shadow-xs transition-all duration-200"
                  >
                    <div className="space-y-1.5 flex-1 pr-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold font-sans text-[#1A1A1A] tracking-tight">{p.name}</span>
                        <span className="text-[#6B6B6B] text-xs font-normal font-sans pr-1">({p.title})</span>
                        
                        <div className="flex items-center gap-1.5 bg-[#F3F4F6] border border-[#E5E7EB] rounded-full px-2.5 py-0.5 select-none shrink-0">
                          <span className="text-xs">{p.territory === 'UK' ? '🇬🇧' : p.territory === 'US' ? '🇺🇸' : '🇦🇺'}</span>
                          <span className="text-[10px] font-mono uppercase font-semibold text-[#4B5563]">{p.company}</span>
                        </div>
                      </div>
                      
                      <p className="text-xs text-[#525252] leading-relaxed line-clamp-1">{p.news}</p>
                      
                      <div className="flex items-center gap-4 text-[11px] font-mono text-[#9B9B9B] pt-1.5">
                        <span className="flex items-center gap-1.5 bg-[#FAF9F6] text-[#4B5563] px-2 py-0.5 rounded">
                          <Clock className="h-3 w-3 text-[#9B9B9B]" /> 
                          Stage: <span className="text-[#1A1A1A] font-medium">{p.stage}</span>
                        </span>
                        {p.nextActionLabel && (
                          <span className="flex items-center gap-1.5 bg-[#FAF9F6] text-[#4B5563] px-2 py-0.5 rounded">
                            <Calendar className="h-3 w-3 text-[#9B9B9B]" /> 
                            Action: <span className="text-[#1A1A1A] font-medium">{p.nextActionLabel}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end md:self-center shrink-0 border-t md:border-t-0 md:border-l border-[#F0F0F0] pt-3 md:pt-0 pl-0 md:pl-5 w-full md:w-auto justify-between md:justify-start">
                      <div className="flex flex-col items-start md:items-end font-mono">
                        <span className="text-[9px] uppercase tracking-wider text-[#9B9B9B] leading-none mb-1">Deal Estimate</span>
                        <span className="text-sm font-bold text-[#1A1A1A]">${p.dealValue.toLocaleString()}</span>
                      </div>

                      <div className={`p-2.5 min-w-[50px] h-[50px] flex flex-col items-center justify-center rounded-xl border-2 font-mono ${
                        isHigh 
                          ? 'border-[#16A34A] text-[#16A34A] bg-[#F0FDF4]' 
                          : 'border-[#D97706] text-[#D97706] bg-[#FFFBEB]'
                      }`}>
                        <span className="text-[8px] uppercase tracking-tighter font-semibold opacity-80 leading-none mb-0.5">Score</span>
                        <span className="text-lg font-bold leading-none">{p.score}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="bg-white border border-[#E5E5E5] p-10 text-center text-xs text-[#9B9B9B] font-mono rounded-xl">
                No high-score prospects found in current workspace. Move to Research Engine or settings to source more companies.
              </div>
            )}
          </div>
        </div>

        {/* Right CRM Event Log Feed */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-2.5">
            <h2 className="text-sm font-display font-semibold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#16A34A] animate-pulse"></span>
              Live CRM Logs
            </h2>
            <span className="text-[10px] font-mono text-[#9B9B9B] bg-gray-100 px-1.5 py-0.5 rounded">AUTO-SYNCED</span>
          </div>

          <div className="bg-white border border-[#EBEBEB] rounded-xl p-1 divide-y divide-[#F6F6F6] h-[415px] overflow-y-auto shadow-xs">
            {activityLogs.length > 0 ? (
              activityLogs.map((log) => {
                return (
                  <div key={log.id} className="p-3.5 hover:bg-[#FAF9F6] rounded-lg transition-all text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#1A1A1A] tracking-tight">{log.title}</span>
                      <span className="text-[10px] text-[#9B9B9B] font-mono bg-white border border-[#E9E9E9] px-1 rounded">
                        {new Date(log.date).toLocaleTimeString(undefined, {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                    <p className="text-[#6B6B6B] text-[11px] leading-relaxed">{log.description}</p>
                    <div className="flex items-center gap-1 text-[10px] font-mono bg-[#FAFAFA] py-0.5 px-1.5 rounded w-fit text-[#6B6B6B]">
                      <span>Contact: &nbsp;</span>
                      <span className="text-[#1A1A1A] font-medium">{log.prospectName} · {log.companyName}</span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-10 text-center text-xs text-[#9B9B9B] font-mono">
                No pipeline actions logged in this workspace session yet.
              </div>
            )}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
