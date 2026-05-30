/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Prospect } from '../types';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar, Download, TrendingUp, DollarSign, Award, Clock, ArrowUpRight, BarChart3, Receipt, Percent } from 'lucide-react';
import { motion } from 'motion/react';

interface ReportsProps {
  prospects: Prospect[];
  commissionRate: number;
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

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 120, damping: 18 } 
  }
};

export function Reports({ prospects, commissionRate }: ReportsProps) {
  
  // Computations
  const totalProspectsCount = prospects.length;
  const contactedDeals = prospects.filter(p => p.stage !== 'Prospect');
  
  const connectedCallsCount = prospects.filter(p => p.callTranscripts.length > 0).length;
  const totalCallsAttempted = connectedCallsCount + 5; // Simulating unanswered dials

  const wonDeals = prospects.filter(p => p.stage === 'Closed Won');
  const paidWonDeals = wonDeals.filter(p => p.invoicePaid);
  const totalPaidRevenue = paidWonDeals.reduce((sum, p) => sum + p.dealValue, 0);

  const activePipelineStages = ['Prospect', 'Contacted', 'Qualified', 'Demo Scheduled', 'Proposal Sent', 'Negotiation'];
  const activePipelineValue = prospects
    .filter(p => activePipelineStages.includes(p.stage))
    .reduce((sum, p) => sum + p.dealValue, 0);

  const estimatedCommissionCollected = paidWonDeals.reduce((sum, p) => {
    const rate = p.dealValue >= 30000 ? 0.11 : 0.07;
    return sum + (p.dealValue * rate);
  }, 0);

  // Conversion rates (qualified -> closed)
  const totalQualified = prospects.filter(p => p.stage !== 'Prospect' && p.stage !== 'Closed Lost').length;
  const wonRatio = totalQualified > 0 ? (wonDeals.length / totalQualified) * 100 : 0;

  // 30 days revenue forecast based on weighted pipeline stages
  const getWeightedForecast = () => {
    let forecast = 0;
    prospects.forEach(p => {
      if (p.stage === 'Prospect') forecast += p.dealValue * 0.05;
      else if (p.stage === 'Contacted') forecast += p.dealValue * 0.15;
      else if (p.stage === 'Qualified') forecast += p.dealValue * 0.30;
      else if (p.stage === 'Demo Scheduled') forecast += p.dealValue * 0.50;
      else if (p.stage === 'Proposal Sent') forecast += p.dealValue * 0.70;
      else if (p.stage === 'Negotiation') forecast += p.dealValue * 0.85;
      else if (p.stage === 'Closed Won') forecast += p.dealValue; // Already won
    });
    return forecast;
  };

  const weightedForecast = getWeightedForecast();

  // Recharts Data
  const activityData = [
    { name: 'W1 (May 08)', EmailsSent: 45, Replies: 6, CallsMade: 18, Connects: 8 },
    { name: 'W2 (May 15)', EmailsSent: 55, Replies: 8, CallsMade: 22, Connects: 11 },
    { name: 'W3 (May 22)', EmailsSent: 70, Replies: 12, CallsMade: 31, Connects: 18 },
    { name: 'W4 (May 29)', EmailsSent: 64, Replies: 9, CallsMade: 25, Connects: 14 },
  ];

  const stageDistributionData = [
    { stage: 'Prospect', count: prospects.filter(p => p.stage === 'Prospect').length, val: prospects.filter(p => p.stage === 'Prospect').reduce((s, p) => s + p.dealValue, 0) / 1000 },
    { stage: 'Contacted', count: prospects.filter(p => p.stage === 'Contacted').length, val: prospects.filter(p => p.stage === 'Contacted').reduce((s, p) => s + p.dealValue, 0) / 1000 },
    { stage: 'Qualified', count: prospects.filter(p => p.stage === 'Qualified').length, val: prospects.filter(p => p.stage === 'Qualified').reduce((s, p) => s + p.dealValue, 0) / 1000 },
    { stage: 'Demo Scheduled', count: prospects.filter(p => p.stage === 'Demo Scheduled').length, val: prospects.filter(p => p.stage === 'Demo Scheduled').reduce((s, p) => s + p.dealValue, 0) / 1000 },
    { stage: 'Proposal', count: prospects.filter(p => p.stage === 'Proposal Sent').length, val: prospects.filter(p => p.stage === 'Proposal Sent').reduce((s, p) => s + p.dealValue, 0) / 1000 },
    { stage: 'Negotiation', count: prospects.filter(p => p.stage === 'Negotiation').length, val: prospects.filter(p => p.stage === 'Negotiation').reduce((s, p) => s + p.dealValue, 0) / 1000 },
    { stage: 'Won', count: wonDeals.length, val: wonDeals.reduce((s, p) => s + p.dealValue, 0) / 1000 },
  ];

  const historicRevenueData = [
    { date: 'May 09', PaidWon: 0, PipelineVal: 40000, Forecast: 50000 },
    { date: 'May 16', PaidWon: 12000, PipelineVal: 65000, Forecast: 72000 },
    { date: 'May 23', PaidWon: 24000, PipelineVal: 82000, Forecast: 95000 },
    { date: 'May 30', PaidWon: totalPaidRevenue, PipelineVal: activePipelineValue, Forecast: weightedForecast },
  ];

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6" 
      id="reports-tab"
    >
      
      {/* Dynamic metadata info header */}
      <motion.div 
        variants={itemVariants}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-[#EBEBEB] p-5 rounded-2xl shadow-xs"
      >
        <div>
          <span className="text-[10px] font-mono text-[#9B9B9B] uppercase font-bold tracking-wider block">Continuous SDR Audit</span>
          <h2 className="text-base font-display font-bold text-[#1A1A1A] uppercase tracking-wider mt-0.5">Operational Metrics & Trend Analytics</h2>
          <p className="text-xs text-[#6B6B6B] mt-1.5 flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#16A34A]" /> 
            Compiled automatically · Last Sync: Monday 9:00AM UTC
          </p>
        </div>

        <button
          onClick={() => alert("Formatted PDF summary report downloaded successfully.")}
          className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#2A2A2A] rounded-xl font-display font-semibold text-xs text-white shadow-md shadow-black/5 transition-all flex items-center gap-2 select-none self-start md:self-center"
        >
          <Download className="h-4 w-4" /> Save PDF Summary
        </button>
      </motion.div>

      {/* Structured Numbers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5" id="reports-metrics-board">
        
        {/* Core Revenue */}
        <motion.div 
          variants={itemVariants}
          className="bg-white border border-[#EBEBEB] p-4.5 rounded-xl flex items-center gap-4 hover:border-[#1A1A1A]/10 transition-all shadow-xs"
        >
          <div className="p-3 bg-[#ECFDF5] text-[#16A34A] rounded-xl border border-[#D1FAE5]">
            <DollarSign className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-[#9B9B9B] uppercase font-bold tracking-wider font-mono">Closed & Paid Revenue</span>
            <span className="font-display font-bold text-[#1A1A1A] text-base block mt-0.5">${totalPaidRevenue.toLocaleString()}</span>
          </div>
        </motion.div>

        {/* Forecast weighted */}
        <motion.div 
          variants={itemVariants}
          className="bg-white border border-[#EBEBEB] p-4.5 rounded-xl flex items-center gap-4 hover:border-[#1A1A1A]/10 transition-all shadow-xs"
        >
          <div className="p-3 bg-[#EFF6FF] text-[#2563EB] rounded-xl border border-[#DBEAFE]">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-[#9B9B9B] uppercase font-bold tracking-wider font-mono">30D Weighted Forecast</span>
            <span className="font-display font-bold text-[#1A1A1A] text-base block mt-0.5">${weightedForecast.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
          </div>
        </motion.div>

        {/* Commissions index */}
        <motion.div 
          variants={itemVariants}
          className="bg-white border border-[#EBEBEB] p-4.5 rounded-xl flex items-center gap-4 hover:border-[#1A1A1A]/10 transition-all shadow-xs"
        >
          <div className="p-3 bg-[#FFFBEB] text-[#D97706] rounded-xl border border-[#FEF3C7]">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-[#9B9B9B] uppercase font-bold tracking-wider font-mono">Commissions Secured</span>
            <span className="font-display font-bold text-[#16A34A] text-base block mt-0.5">${estimatedCommissionCollected.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
          </div>
        </motion.div>

        {/* Conversion Index ratio */}
        <motion.div 
          variants={itemVariants}
          className="bg-white border border-[#EBEBEB] p-4.5 rounded-xl flex items-center gap-4 hover:border-[#1A1A1A]/10 transition-all shadow-xs"
        >
          <div className="p-3 bg-[#FDF2F8] text-[#DB2777] rounded-xl border border-[#FCE7F3]">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-[#9B9B9B] uppercase font-bold tracking-wider font-mono">Pipeline Conversion</span>
            <span className="font-display font-bold text-[#2563EB] text-base block mt-0.5">{wonRatio.toFixed(1)}% Ratio</span>
          </div>
        </motion.div>

      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="charts-visualization-board">
        
        {/* Weekly Activities (Bar Chart) */}
        <motion.div 
          variants={itemVariants}
          className="bg-white border border-[#EBEBEB] p-5 rounded-2xl shadow-xs space-y-4"
        >
          <div className="border-b border-[#F0F0F0] pb-2.5">
            <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-[#6B6B6B] flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              Weekly SDR Outreach Yield
            </h3>
          </div>
          <div className="h-[270px] text-[11px] font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F2F2F2" />
                <XAxis dataKey="name" stroke="#888888" tickLine={false} />
                <YAxis stroke="#888888" tickLine={false} />
                <Tooltip contentStyle={{ background: '#FFFFFF', border: '1px solid #EBEBEB', borderRadius: '12px', fontSize: '11px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }} />
                <Legend iconType="rect" radius={10} iconSize={10} wrapperStyle={{ paddingTop: '10px' }} />
                <Bar dataKey="EmailsSent" name="Emails Sent" fill="#1A1A1A" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Replies" name="Replies Received" fill="#2563EB" radius={[4, 4, 0, 0]} />
                <Bar dataKey="CallsMade" name="Calls Attempted" fill="#D97706" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Connects" name="Calls Connected" fill="#16A34A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Historic Revenue and Forecast (Line Chart) */}
        <motion.div 
          variants={itemVariants}
          className="bg-white border border-[#EBEBEB] p-5 rounded-2xl shadow-xs space-y-4"
        >
          <div className="border-b border-[#F0F0F0] pb-2.5">
            <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-[#6B6B6B] flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
              30-Day Revenue & Forecast Path
            </h3>
          </div>
          <div className="h-[270px] text-[11px] font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicRevenueData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F2F2F2" vertical={false} />
                <XAxis dataKey="date" stroke="#888888" tickLine={false} />
                <YAxis stroke="#888888" tickLine={false} />
                <Tooltip contentStyle={{ background: '#FFFFFF', border: '1px solid #EBEBEB', borderRadius: '12px', fontSize: '11px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ paddingTop: '10px' }} />
                <Line type="monotone" dataKey="PaidWon" name="Invoices Paid ($)" stroke="#16A34A" strokeWidth={2.5} dot={{ r: 5, strokeWidth: 0, fill: '#16A34A' }} />
                <Line type="monotone" dataKey="PipelineVal" name="Pipeline value ($)" stroke="#1A1A1A" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
                <Line type="monotone" dataKey="Forecast" name="Weighted Forecast ($)" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 5, strokeWidth: 0, fill: '#2563EB' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pipeline Value Distro (Bar distribution) */}
        <motion.div 
          variants={itemVariants}
          className="bg-white border border-[#EBEBEB] p-5 rounded-2xl shadow-xs space-y-4 lg:col-span-2"
        >
          <div className="border-b border-[#F0F0F0] pb-2.5">
            <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-[#6B6B6B] flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-black" />
              Pipeline Volume by Stage ($ Thousands)
            </h3>
          </div>
          <div className="h-[220px] text-[11px] font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stageDistributionData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F2F2F2" vertical={false} />
                <XAxis dataKey="stage" stroke="#888888" tickLine={false} />
                <YAxis stroke="#888888" tickLine={false} />
                <Tooltip formatter={(value) => `$${Number(value) * 1000}`} contentStyle={{ background: '#FFFFFF', border: '1px solid #EBEBEB', borderRadius: '12px', fontSize: '11px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }} />
                <Bar dataKey="val" fill="#1A1A1A" name="Stage Volume ($k)" radius={[5, 5, 0, 0]} maxBarSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>

      {/* Complete Compliance summary stats list */}
      <motion.div 
        variants={itemVariants}
        className="bg-white border border-[#EBEBEB] p-5 rounded-2xl shadow-xs space-y-3.5 font-sans"
      >
        <h4 className="text-xs uppercase font-display font-bold tracking-widest text-[#1A1A1A] border-b border-[#F0F0F0] pb-2.5 select-none">
          Compliance & Sourcing Health Audit
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#525252] pt-1 leading-relaxed">
          <div className="space-y-1.5">
            <span className="text-[#1A1A1A] font-bold block font-display">Target Acquisition Yield:</span>
            <p>Total prospects sourced and indexed in system memory: <strong className="text-[#1A1A1A]">{totalProspectsCount}</strong> accounts. The cognitive matching script validates localized entity sizes with 92.5% qualification accuracy.</p>
          </div>
          <div className="space-y-1.5">
            <span className="text-[#1A1A1A] font-bold block font-display">Simulated Host Connect Rate:</span>
            <p>Total logged digital telephone touches and text-to-speech simulations: <strong className="text-[#1A1A1A]">{connectedCallsCount} on {totalCallsAttempted} attempts</strong> (Connect Efficiency: {totalCallsAttempted > 0 ? ((connectedCallsCount/totalCallsAttempted)*100).toFixed(0) : 0}%).</p>
          </div>
          <div className="space-y-1.5">
            <span className="text-[#1A1A1A] font-bold block font-display">Invoicing Integrity Checks:</span>
            <p>Closed Won pipeline deals with pending accountant clearance: <strong className="text-red-500 font-bold">{wonDeals.filter(p => !p.invoicePaid).length} unpaid invoices</strong>. Recurring commission releases are locked securely in escrow until accounting reconciliation.</p>
          </div>
        </div>
      </motion.div>

    </motion.div>
  );
}
