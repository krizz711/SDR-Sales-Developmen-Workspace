/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Globe, Landmark, Target, Layers2, Sparkles, Cpu, Hammer, ShieldX } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  category: 'infrastructure' | 'energy' | 'commercial' | 'industrial' | 'government';
  location: string;
  image: string;
  value: string;
  carbonSaved: string;
  capacitySpecs: string;
  crewCount: number;
  longDesc: string;
}

const projects: Project[] = [
  {
    id: 'p1',
    name: 'The Neom Horizon Transit Link',
    category: 'infrastructure',
    location: 'Tabuk Prov, Saudi Arabia',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=700',
    value: '$2.4 Billion',
    carbonSaved: '42%',
    capacitySpecs: 'Pipelining high-speed maglev lines',
    crewCount: 4200,
    longDesc: 'Constrox engineered the central subterranean support framework and tunneling matrix for the high-capacity desert transit system. By mixing specialized volcanic ash concrete composites, we achieved a thermal resistance score 3x superior to traditional standards, guaranteeing secure underground transit.'
  },
  {
    id: 'p2',
    name: 'Sydney Ocean Undersea Expressway',
    category: 'infrastructure',
    location: 'Sydney Harbour, Australia',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=700',
    value: '$1.8 Billion',
    carbonSaved: '35%',
    capacitySpecs: '4-lane sub-surface highway, 3.2 miles',
    crewCount: 2800,
    longDesc: 'A colossal sub-aquatic transit tube linking north and south harbor sectors. Anchored into bedrocks using advanced deep-water suction pylons, implementing real-time stress sensors paired with automatic vacuum seals.'
  },
  {
    id: 'p3',
    name: 'Berlin Fusion Clean Storage Core',
    category: 'energy',
    location: 'Berlin-Tegel District, Germany',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=700',
    value: '$850 Million',
    carbonSaved: '100% Net Zero',
    capacitySpecs: '2.4 GigaWatts high-impact solar grid array',
    crewCount: 1200,
    longDesc: 'Erected and configured Germany’s largest computerized clean lithium-iron energy farm. Configured with structural solar cells, implementing heat-cycling concrete insulation tiles engineered directly in our carbon-negative prep-yards.'
  },
  {
    id: 'p4',
    name: 'Los Angeles High-Rise Steel Complex',
    category: 'commercial',
    location: 'Downtown Los Angeles, USA',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=700',
    value: '$1.2 Billion',
    carbonSaved: '28%',
    capacitySpecs: '82 Floors modern steel design-build tower',
    crewCount: 3100,
    longDesc: 'Erected Downtown LA’s most seismic-dampening commercial tower. Using computerized steel active-weight pendulums hovering at top layers, the structure withstands standard level 9 earthquakes without skeletal deformation.'
  },
  {
    id: 'p5',
    name: 'Perth Hydro-Extraction Facility',
    category: 'industrial',
    location: 'Pilbara Region, Australia',
    image: 'https://images.unsplash.com/photo-1513828742140-ccaa34f3bfc2?auto=format&fit=crop&q=80&w=700',
    value: '$950 Million',
    carbonSaved: '55%',
    capacitySpecs: '18 Automated refining conveyor subsystems',
    crewCount: 1500,
    longDesc: 'A fully computerized lithium extraction refinery. Features blast-proof compound walls with automatic fire-suppression vents and modular piping configurations that cut maintenance cycles by 40%.'
  },
  {
    id: 'p6',
    name: 'Chicago Classified Defense Chamber',
    category: 'government',
    location: 'Undisclosed Illinois HQ, USA',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=700',
    value: '$650 Million',
    carbonSaved: '15%',
    capacitySpecs: 'EMP-shielded underground safe command vault',
    crewCount: 880,
    longDesc: 'Designed and engineered for national security partners. Fully isolated using copper electromagnetic cages which block all RF and EMP waves, supported by self-sustained geothermal thermal storage units.'
  }
];

export function Projects() {
  const [filter, setFilter] = useState<'all' | 'infrastructure' | 'energy' | 'commercial' | 'industrial' | 'government'>('all');
  const [selectedProj, setSelectedProj] = useState<Project | null>(null);

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="projects">
      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Selection filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 select-none">
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF9F1C] font-bold block">
              Architectural Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0A1128] uppercase">
              FEATURED MEGA <span className="text-[#FF9F1C]">INFRASTRUCTURES</span>
            </h2>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'infrastructure', 'energy', 'commercial', 'industrial', 'government'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg border transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-[#0A1128] text-[#FF9F1C] border-[#0A1128]'
                    : 'bg-[#F9F9F8] text-slate-500 border-[#E5E5E5] hover:border-slate-400'
                }`}
                id={`project-filter-btn-${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          id="projects-portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedProj(p)}
                className="group border border-[#EBEBEB] bg-white rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl hover:border-[#FF9F1C]/35 transition-all flex flex-col h-[400px] relative"
                id={`portfolio-item-${p.id}`}
              >
                {/* Image layout container */}
                <div className="h-56 relative w-full overflow-hidden shrink-0">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-[#0A1128]/20 group-hover:bg-[#0A1128]/40 transition-colors duration-300" />
                  
                  {/* Absolute positioning badge */}
                  <span className="absolute top-4 left-4 bg-[#0A1128] text-[#FF9F1C] text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg border border-[#FF9F1C]/20 shadow-md">
                    {p.category}
                  </span>
                </div>

                {/* Info body block */}
                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-semibold text-slate-400 uppercase tracking-widest block">
                      {p.location}
                    </span>
                    <h3 className="text-xs sm:text-sm font-display font-bold text-[#0A1128] tracking-tight uppercase group-hover:text-[#FF9F1C] transition-colors leading-snug">
                      {p.name}
                    </h3>
                  </div>

                  <div className="flex justify-between items-center border-t border-[#F0F0F0] pt-4.5 font-mono text-[11px]">
                    <div>
                      <span className="text-[9px] text-slate-400 block uppercase font-bold">Valuation</span>
                      <strong className="text-[#0A1128] font-bold">{p.value}</strong>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-slate-400 block uppercase font-bold">ESG Yield</span>
                      <strong className="text-emerald-600 font-bold">{p.carbonSaved}</strong>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Unified Project Specifications Modal Drawer */}
        <AnimatePresence>
          {selectedProj && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" id="project-modal-container">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white border border-[#E5E5E5] rounded-3xl overflow-hidden w-full max-w-2xl shadow-2xl relative max-h-[90vh] flex flex-col"
                id="project-specification-modal"
              >
                {/* Modal imagery header container */}
                <div className="h-64 relative w-full shrink-0">
                  <img
                    src={selectedProj.image}
                    alt={selectedProj.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Closing buttons absolute */}
                  <button
                    onClick={() => setSelectedProj(null)}
                    className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors cursor-pointer"
                    aria-label="Close details"
                    id="close-specification-modal"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-5 inset-x-6">
                    <span className="text-[10px] font-mono text-[#FF9F1C] uppercase font-bold tracking-widest block mb-1">
                      {selectedProj.location}
                    </span>
                    <h3 className="text-base sm:text-lg font-display font-black text-white uppercase tracking-tight">
                      {selectedProj.name}
                    </h3>
                  </div>
                </div>

                {/* Scrollable details outline */}
                <div className="flex-1 p-6 overflow-y-auto space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#FAF9F6] border border-[#ECECE9] p-4.5 rounded-2xl font-mono text-[11px] select-none text-center">
                    <div>
                      <span className="text-[9px] text-slate-400 block uppercase font-bold leading-none">Category</span>
                      <span className="text-[#0A1128] font-bold block mt-1 uppercase">{selectedProj.category}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 block uppercase font-bold leading-none">Cap Valuation</span>
                      <span className="text-[#0A1128] font-bold block mt-1">{selectedProj.value}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 block uppercase font-bold leading-none">ESG Index</span>
                      <span className="text-emerald-700 font-bold block mt-1">{selectedProj.carbonSaved}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 block uppercase font-bold leading-none">Pioneer Crew</span>
                      <span className="text-[#0A1128] font-bold block mt-1">{selectedProj.crewCount}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF9F1C] font-semibold block">
                      Project Chronicle Summary
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans text-justify">
                      {selectedProj.longDesc}
                    </p>
                  </div>

                  <div className="space-y-2.5 border-t border-[#F0F0F0] pt-4.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF9F1C] font-semibold block">
                      Specific Structural Operations
                    </span>
                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-center gap-3.5">
                      <div className="p-2.5 bg-white border border-gray-100 text-[#FF9F1C] rounded-xl shadow-2xs shrink-0 select-none">
                        <Layers2 className="w-5 h-5 animate-pulse" />
                      </div>
                      <div className="text-xs">
                        <span className="font-display font-bold text-[#0A1128] block">Performance Indicator</span>
                        <p className="text-slate-500 font-mono text-[11px] mt-0.5">{selectedProj.capacitySpecs}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer specs modal closing blocks */}
                <div className="border-t border-[#E5E5E5] p-4.5 bg-[#FAF9F6] text-right shrink-0">
                  <button
                    onClick={() => setSelectedProj(null)}
                    className="px-6 py-2.5 bg-[#0A1128] hover:bg-[#1E293B] text-xs font-display text-white rounded-xl uppercase tracking-wider cursor-pointer"
                    id="dismiss-specification-modal"
                  >
                    Close Sheet
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
