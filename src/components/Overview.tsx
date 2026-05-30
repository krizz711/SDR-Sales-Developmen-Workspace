/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Globe, ShieldCheck, Users2, Building2, Landmark, History, Compass } from 'lucide-react';

export function Overview() {
  const stats = [
    {
      value: '1,420+',
      label: 'Mega Projects Completed',
      desc: 'Heavy civil, commercial, and green power grids finished under budget.',
      icon: <Building2 className="w-5 h-5 text-[#FF9F1C]" />
    },
    {
      value: '42 Yrs',
      label: 'Structural Excellence',
      desc: 'Pushing boundaries of concrete composite engineering since 1984.',
      icon: <History className="w-5 h-5 text-[#FF9F1C]" />
    },
    {
      value: '350+',
      label: 'Global Enterprises Served',
      desc: 'Trusted by national governments and commercial real-estate boards.',
      icon: <Users2 className="w-5 h-5 text-[#FF9F1C]" />
    },
    {
      value: '28',
      label: 'Sustained Global Offices',
      desc: 'Spanning across the United States, United Kingdom, and Australia.',
      icon: <Globe className="w-5 h-5 text-[#FF9F1C]" />
    }
  ];

  return (
    <section className="py-24 bg-[#FAF9F6] border-y border-[#ECECE9] relative overflow-hidden" id="overview">
      {/* Decorative Blueprint grid background */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1E293B 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Description, Mission, Vision */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block">
                Establishing Global Architectural Authority
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0A1128] uppercase">
                WE BIND THE CONTINENTS WITH <span className="text-[#FF9F1C]">INDESTRUCTIBLE</span> INTEGRITY
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans text-justify">
              Constrox is a premier international construction consortium specializing in massive commercial design-builds, deep transport tunneling, clean energy grid stations, and sophisticated sub-aquatic bridges. We harness carbon-neutral custom concrete, smart structural steel, and deep 3D-BIM modeling twins to engineer structures that outlive centuries.
            </p>

            {/* Mission & Vision split columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="p-5 bg-white border border-[#E9E8E4] rounded-2xl md:hover:shadow-md md:hover:shadow-[#1a1a1a]/2 transition-all space-y-3">
                <div className="w-8 h-8 rounded-lg bg-[#FF9F1C]/10 text-[#FF9F1C] flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-display font-bold text-[#0A1128] uppercase tracking-wider">
                  Our Corporate Mission
                </h3>
                <p className="text-[11px] leading-relaxed text-slate-500 font-sans text-justify">
                  To erect high-capacity infrastructure safely, leveraging advanced engineering logic to elevate global logistics and spark clean industry surpluses.
                </p>
              </div>

              <div className="p-5 bg-white border border-[#E9E8E4] rounded-2xl md:hover:shadow-md md:hover:shadow-[#1a1a1a]/2 transition-all space-y-3">
                <div className="w-8 h-8 rounded-lg bg-[#FF9F1C]/10 text-[#FF9F1C] flex items-center justify-center shrink-0">
                  <Landmark className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-display font-bold text-[#0A1128] uppercase tracking-wider">
                  Our Futuristic Vision
                </h3>
                <p className="text-[11px] leading-relaxed text-slate-500 font-sans text-justify">
                  To become the world's most trusted carbon-negative structural constructor, utilizing absolute robotic prefabrication and zero-emission logistics.
                </p>
              </div>
            </div>
          </div>

          {/* Right Block: Bento Counter Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.15 }}
                className="bg-white border border-[#EBEBEB] p-6 rounded-2xl hover:border-[#FF9F1C]/35 transition-all shadow-xs relative overflow-hidden group"
                id={`overview-stat-card-${idx}`}
              >
                {/* Visual glow on card hover */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#FF9F1C] transition-all opacity-0 group-hover:opacity-100" />
                
                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className="p-2.5 bg-[#FAF9F6] border border-[#ECECE9] rounded-xl shrink-0">
                    {stat.icon}
                  </div>
                  <span className="text-2xl sm:text-3xl font-display font-black text-[#0A1128] tracking-tight">
                    {stat.value}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-display font-bold text-[#0A1128] block">
                    {stat.label}
                  </span>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
