/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Train, Building, Zap, Factory, ShieldCheck, ChevronRight, CheckCircle2, DollarSign, Clock } from 'lucide-react';

const servicesData = [
  {
    id: 'infra',
    title: 'Heavy Civil & Transit Links',
    short: 'Sub-aquatic railway tubes, smart highway corridors, and earthquake-proof multi-span bridges built for the future.',
    icon: <Train className="w-6 h-6" />,
    specs: [
      'Precast segmental cantilever bridge assemblies',
      'Advanced hard-rock Tunnel Boring Machine (TBM) operations',
      'High-speed slab track & grade crossing structures',
      'Vibration and seismic wave attenuation systems'
    ],
    pricing: '$280 - $450 / sq.ft',
    leadTime: '18 - 36 Months average delivery'
  },
  {
    id: 'commercial',
    title: 'Commercial Design-Build',
    short: 'Integrated architecture and ultra-density commercial steel skyscraper design-build sequences.',
    icon: <Building className="w-6 h-6" />,
    specs: [
      'Pre-negotiated unified design-build workflows',
      'Advanced double-skin glass facade systems',
      'Ultra-strength smart composite steel framing',
      'Fully automated HVAC & computerized facility pipelines'
    ],
    pricing: '$190 - $310 / sq.ft',
    leadTime: '12 - 24 Months average delivery'
  },
  {
    id: 'energy',
    title: 'Energy & Power Terminals',
    short: 'Nuclear power grids, high-yield hydrogen processing bays, solar cell farms, and off-shore wind anchors.',
    icon: <Zap className="w-6 h-6" />,
    specs: [
      'ASME Section III certified boiler constructability',
      'Cryogenic hydrogen gas liquefaction storage tanks',
      'Coastal sub-surface wind structural anchoring towers',
      'Automatic SCADA power grid integration lines'
    ],
    pricing: '$350 - $600 / sq.ft',
    leadTime: '24 - 48 Months average delivery'
  },
  {
    id: 'industrial',
    title: 'Industrial & Chemical Complexes',
    short: 'Massive automated assembly lines, logistics warehouses, chemical refining plants, and modular fabs.',
    icon: <Factory className="w-6 h-6" />,
    specs: [
      'Robotic material crane overhead pathway framing',
      'Blast-resistant modular compound walls',
      'High-purity HVAC cleanroom standard fabrication',
      'High-volume wastewater mechanical processing hubs'
    ],
    pricing: '$220 - $380 / sq.ft',
    leadTime: '14 - 28 Months average delivery'
  },
  {
    id: 'government',
    title: 'Defense & Government Infrastructure',
    short: 'Secure aircraft hangar facilities, high-clearance military compounds, and national federal centers.',
    icon: <ShieldCheck className="w-6 h-6" />,
    specs: [
      'RF/EMP copper electromagnetic vault shielding',
      'AIA high-security custom access blast-barrier frames',
      'Self-contained underground energy micro-grids',
      'Classified government security clearance construction crew'
    ],
    pricing: '$400 - $750 / sq.ft',
    leadTime: '16 - 32 Months average delivery'
  }
];

export function Services() {
  const [selectedId, setSelectedId] = useState('infra');

  const selectedService = servicesData.find(s => s.id === selectedId)!;

  return (
    <section className="py-24 bg-[#0B121F] text-white relative overflow-hidden" id="services">
      {/* Structural visual cues */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF9F1C]/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2563EB]/5 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 select-none">
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF9F1C] font-bold block">
              Core Enterprise Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight uppercase">
              OUR DEEP ENGINEERING <span className="text-[#FF9F1C]">DISCIPLINES</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md font-sans leading-relaxed text-justify">
            We operate structural services across five specialized industrial disciplines, ensuring strict compliance with regulatory boards and unmatched build quality longevity.
          </p>
        </div>

        {/* Dynamic Split Screen Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
          
          {/* Left: Nav Buttons / Short Info List */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              {servicesData.map((service) => {
                const isActive = service.id === selectedId;
                return (
                  <button
                    key={service.id}
                    onClick={() => setSelectedId(service.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                      isActive
                        ? 'bg-[#FF9F1C] border-[#FF9F1C] text-[#0A1128] shadow-xl shadow-[#FF9F1C]/10'
                        : 'bg-white/5 border-white/5 hover:border-white/10 text-[#CFD8DC] hover:text-white'
                    }`}
                    id={`service-nav-btn-${service.id}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2.5 rounded-xl transition-all ${
                        isActive ? 'bg-[#0A1128] text-[#FF9F1C]' : 'bg-white/5 text-[#FF9F1C]'
                      }`}>
                        {service.icon}
                      </div>
                      <div>
                        <h3 className={`text-xs sm:text-sm font-display font-bold uppercase tracking-tight ${
                          isActive ? 'text-[#0A1128]' : 'text-white'
                        }`}>
                          {service.title}
                        </h3>
                        <p className="text-[10px] sm:text-xs opacity-80 mt-0.5 truncate max-w-[200px] sm:max-w-xs font-sans">
                          {service.short}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                      isActive ? 'text-[#0A1128]' : 'text-[#FF9F1C]'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Dynamic Expansive Details Panel */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/[0.02] rotate-12 transform origin-top-right select-none pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6 flex-1"
                id={`services-active-panel-${selectedId}`}
              >
                {/* Active Title Banner */}
                <div>
                  <div className="inline-flex gap-2.5 items-center px-3 py-1 bg-white/5 rounded-lg border border-white/10 mb-4 font-mono text-[10px] uppercase font-semibold text-[#FF9F1C]">
                    <span>Specification Audit Profile</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-tight">
                    {selectedService.title} Details
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans text-justify mt-2">
                    {selectedService.short}
                  </p>
                </div>

                {/* Grid Lists Spec */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF9F1C] font-bold block">
                    Advanced Engineering Standards Applied
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedService.specs.map((spec, i) => (
                      <div key={i} className="flex items-start gap-2.5 p-3.5 bg-white/5 rounded-xl border border-white/5">
                        <CheckCircle2 className="w-4 h-4 text-[#FF9F1C] shrink-0 mt-0.5" />
                        <span className="text-[11px] leading-snug text-slate-200 mt-0.5 font-sans">
                          {spec}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Estimate Parameters */}
                <div className="grid grid-cols-2 gap-4 border border-white/10 bg-white/[0.03] p-4.5 rounded-2xl">
                  <div className="flex gap-3 items-center">
                    <div className="p-2 bg-[#FF9F1C]/10 rounded-xl border border-[#FF9F1C]/20 text-[#FF9F1C]">
                      <DollarSign className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold leading-none">
                        Average Estimate
                      </span>
                      <strong className="text-xs sm:text-sm text-white font-mono mt-1 block">
                        {selectedService.pricing}
                      </strong>
                    </div>
                  </div>

                  <div className="flex gap-3 items-center">
                    <div className="p-2 bg-[#FF9F1C]/10 rounded-xl border border-[#FF9F1C]/20 text-[#FF9F1C]">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold leading-none">
                        Project Cycle Phase
                      </span>
                      <strong className="text-xs sm:text-sm text-white font-mono mt-1 block">
                        {selectedService.leadTime}
                      </strong>
                    </div>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
