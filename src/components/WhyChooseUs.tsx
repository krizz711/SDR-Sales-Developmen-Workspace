/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Cpu, Leaf, Globe2, TrendingDown, Award } from 'lucide-react';

const pillars = [
  {
    icon: <ShieldAlert className="w-5 h-5" />,
    title: 'ASME Class-I Safety',
    desc: 'Uncompromising wellness culture implementing double-lock scaffolding telemetry, yielding a perfect zero incident LTIR sequence over 4.2M construction man-hours.',
    colorClass: 'text-[#FF9F1C] bg-[#FF9F1C]/10 border-[#FF9F1C]/20'
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    title: 'Digital Twin BIM Molding',
    desc: 'We construct active 3D CAD stress simulations long before pouring concrete, resolving structural friction points up to 3 months before material site release.',
    colorClass: 'text-blue-500 bg-blue-500/10 border-blue-500/20'
  },
  {
    icon: <Leaf className="w-5 h-5" />,
    title: 'Carbon-Negative Cements',
    desc: 'Custom fly-ash concrete mixes containing sub-micro silica composite fillers that block gas absorption. Decreasing total layout emissions index by 42%.',
    colorClass: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'
  },
  {
    icon: <Globe2 className="w-5 h-5" />,
    title: 'Global Delivery Pacts',
    desc: 'Licensed local corporate office teams operating natively across critical sectors in the United States, the United Kingdom, and Australia.',
    colorClass: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20'
  },
  {
    icon: <TrendingDown className="w-5 h-5" />,
    title: 'Algorithmic Procurement',
    desc: 'Real-time supply bidding networks tracking container ports and iron ore indexes live, avoiding supply chain halts and guaranteeing project execution under budget.',
    colorClass: 'text-amber-500 bg-amber-500/10 border-amber-500/20'
  },
  {
    icon: <Award className="w-5 h-5" />,
    title: 'Corporate Sovereign Trust',
    desc: 'Insured for up to $450M structural liability through tier-1 sovereign underwriters, protecting investor capital across decades of structural shifts.',
    colorClass: 'text-rose-500 bg-rose-500/10 border-rose-500/20'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#0A1128] text-white overflow-hidden relative" id="why-choose-us">
      {/* Structural visual glows */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#FF9F1C]/5 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Core Title header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 select-none">
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF9F1C] font-bold block">
              The Constrox standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight uppercase">
              WHY LARGE ENTERPRISES <span className="text-[#FF9F1C]">TRUST</span> US
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-sm font-sans leading-relaxed text-justify">
            Megastructures require absolute operational logic. We eliminate variable risk phases by locking in pricing algorithms and applying extreme physics simulations.
          </p>
        </div>

        {/* Six pillars block layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.15 }}
              className="p-6 bg-white/5 border border-white/10 hover:border-[#FF9F1C]/25 rounded-2xl flex flex-col justify-between transition-all group"
              id={`why-choose-card-${i}`}
            >
              <div className="space-y-4">
                {/* Icon wrapper */}
                <div className={`p-2.5 rounded-xl border w-10 h-10 flex items-center justify-center shrink-0 ${p.colorClass}`}>
                  {p.icon}
                </div>
                
                <h3 className="text-xs sm:text-sm font-display font-bold uppercase text-white tracking-wider group-hover:text-[#FF9F1C] transition-colors leading-none">
                  {p.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-sans text-justify">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
