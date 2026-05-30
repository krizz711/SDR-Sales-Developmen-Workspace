/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Landmark, Compass, Server, ShieldPlus, Cpu } from 'lucide-react';

const industries = [
  {
    name: 'Infrastructure & Transit',
    desc: 'Bridges, highway corridors, airports, deep-sea tunnels, and high-speed maglev tracks designed for century-long loads.',
    icon: <Compass className="w-5 h-5 text-[#FF9F1C]" />,
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Macro Clean Energy',
    desc: 'Offshore wind anchors, concentrated solar grids, hydroelectric flow turbines, and classified nuclear cooling structures.',
    icon: <Server className="w-5 h-5 text-[#FF9F1C]" />,
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Commercial Real-Estate',
    desc: 'Mega corporate headquarters, prime metropolitan tower skeletons, and integrated logistics warehouses.',
    icon: <Cpu className="w-5 h-5 text-[#FF9F1C]" />,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Refineries & Factories',
    desc: 'Lithium extraction foundries, smart semiconductor fabs, pharmaceutical cleanrooms, and chemical plants.',
    icon: <ShieldPlus className="w-5 h-5 text-[#FF9F1C]" />,
    image: 'https://images.unsplash.com/photo-1513828742140-ccaa34f3bfc2?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Defense & Public Sector',
    desc: 'Classified federal communication vaults, tactical bunkers, airbases, and EMP-shielded data complexes.',
    icon: <Landmark className="w-5 h-5 text-[#FF9F1C]" />,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600'
  }
];

export function Industries() {
  return (
    <section className="py-24 bg-[#FAF9F6] border-t border-[#ECECE9] overflow-hidden" id="industries">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16 select-none">
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block">
            Macro Sector Solutions
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-[#0A1128] uppercase leading-tight">
            INDUSTRIES WE SERVE WITH <span className="text-[#FF9F1C]">ABSOLUTE</span> COMPLIANCE
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
            We provide targeted, licensed structural delivery across five sovereign and enterprise sectors with zero compromise on safety ratings.
          </p>
        </div>

        {/* Dynamic Horizontal Columns layout flex */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4" id="industries-bento-grid">
          {industries.map((ind, idx) => (
            <div
              key={idx}
              className="group relative h-96 rounded-2xl overflow-hidden border border-[#E9E8E4] flex flex-col justify-end p-5 shadow-2xs hover:shadow-lg hover:border-slate-400 transition-all cursor-pointer bg-slate-900"
              id={`industry-bento-card-${idx}`}
            >
              {/* Image background block */}
              <img
                src={ind.image}
                alt={ind.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 opacity-30 group-hover:opacity-40"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/95 via-[#0A1128]/60 to-transparent" />

              {/* Detail parameters content */}
              <div className="relative space-y-3 pt-4">
                {/* Custom icon */}
                <div className="p-2.5 bg-white border border-[#E2E2E2] rounded-xl shrink-0 w-10 h-10 flex items-center justify-center shadow-md">
                  {ind.icon}
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs font-display font-bold text-white tracking-widest uppercase block border-b border-white/10 pb-2">
                    {ind.name}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-slate-300 leading-relaxed font-sans text-justify pt-1 opacity-90">
                    {ind.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
