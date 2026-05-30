/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, User, ArrowUpRight, BookOpen } from 'lucide-react';

const posts = [
  {
    id: 'b1',
    title: 'The Blueprint for Carbon-Negative Heavy Concretes',
    summary: 'Evaluating high-density fly-ash geopolymers and thermal silica composite structures that permanently trap CO2 during setting phases.',
    date: 'May 28, 2026',
    author: 'Dr. Arthur Pendelton',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'b2',
    title: 'Sub-Aquatic Deep Tunnel Pylon Physics',
    summary: 'Active seismic sensors and hydraulic vacuum seals configured across underwater segmental tunnels built for high-speed transit grids.',
    date: 'May 15, 2026',
    author: 'Ingrid Vance, MSc',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'b3',
    title: 'The Future of Laser-Sintered Prefab Steels',
    summary: 'Using automated high-capacity laser robotic prefabrication to weld structural trusses under double-helix strength compliance standards.',
    date: 'May 02, 2026',
    author: 'Marcus Vance, PhD',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1513828742140-ccaa34f3bfc2?auto=format&fit=crop&q=80&w=600'
  }
];

export function Blog() {
  return (
    <section className="py-24 bg-white relative overflow-hidden" id="insights">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Blog Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 select-none">
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF9F1C] font-bold block">
              Global Knowledge Base
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-[#0A1128] uppercase">
              LATEST RESEARCH & <span className="text-[#FF9F1C]">INSIGHTS</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm font-sans leading-relaxed text-justify">
            Constrox’s R&D department frequently releases peer-reviewed engineering papers breaking down concrete chemistry and physics developments.
          </p>
        </div>

        {/* Three Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group border border-[#EBEBEB] bg-white rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#FF9F1C]/35 transition-all flex flex-col h-[460px] cursor-pointer"
              id={`blog-card-${post.id}`}
            >
              {/* Image Container */}
              <div className="h-52 relative w-full overflow-hidden shrink-0">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Body */}
              <div className="flex-1 p-5.5 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400 font-bold uppercase select-none">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-display font-bold text-[#0A1128] tracking-tight uppercase group-hover:text-[#FF9F1C] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed font-sans text-justify mt-1">
                    {post.summary}
                  </p>
                </div>

                <div className="flex justify-between items-center border-t border-[#F0F0F0] pt-4 select-none">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 font-semibold">
                    <User className="w-3.5 h-3.5" />
                    <span>{post.author}</span>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono font-bold text-[#0A1128] uppercase tracking-widest flex items-center gap-1 text-right">
                    Read Paper <ArrowUpRight className="w-4 h-4 text-[#FF9F1C]" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
