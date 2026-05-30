/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, ArrowRight, ShieldCheck, Landmark, Globe } from 'lucide-react';

interface FooterProps {
  onNavClick: (id: string) => void;
}

export function Footer({ onNavClick }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail || !newsEmail.includes('@')) {
      alert("Please enter a valid business email address.");
      return;
    }
    setSubscribed(true);
    setNewsEmail('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#040915] text-[#94A3B8] border-t border-white/5 font-sans relative overflow-hidden" id="constrox-footer">
      
      {/* Newsletter element */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 select-none">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-white/5 pb-12">
          <div className="lg:col-span-6 space-y-2">
            <h3 className="text-sm font-display font-black text-white uppercase tracking-wider">
              SUBSCRIBE TO THE CONSTROX INTELLIGENCE REVIEW
            </h3>
            <p className="text-xs text-slate-400 font-sans max-w-md leading-relaxed text-justify">
              Get peer-reviewed engineering journals, concrete composition breakthroughs, and heavy infrastructure forecasts directly in your inbox.
            </p>
          </div>

          <div className="lg:col-span-6">
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md lg:ml-auto">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-3.5 h-4 w-4 text-[#FF9F1C] pointer-events-none" />
                  <input
                    type="email"
                    required
                    placeholder="Enter corporate email..."
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    className="w-full text-xs px-10.5 py-3.5 bg-white/5 border border-white/10 rounded-xl focus:border-[#FF9F1C] focus:outline-none text-white font-sans placeholder:text-slate-500"
                    id="footer-newsletter-input"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3.5 bg-[#FF9F1C] hover:bg-[#E58F10] text-[#0A1128] font-mono font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center gap-1 shrink-0"
                  id="footer-subscribe-btn"
                >
                  Join <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <div className="p-4 bg-white/5 border border-white/10 text-emerald-400 text-xs rounded-xl flex items-center justify-between max-w-md lg:ml-auto">
                <span>✓ Successfully added to R&D mailing list</span>
                <button onClick={() => setSubscribed(false)} className="text-[10px] font-mono underline hover:text-white uppercase cursor-pointer">
                  Undo
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Links lists */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 text-xs border-b border-white/5">
          
          {/* Brand block */}
          <div className="space-y-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 bg-[#FF9F1C] text-[#0A1128] rounded font-display font-extrabold text-base select-none">
                C
              </div>
              <span className="font-display font-bold text-white tracking-tight">
                CONST<span className="text-[#FF9F1C]">ROX</span>
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400 select-none text-justify">
              Constrox is a licensed contractor consortium erecting high-capacity pipelines, nuclear facilities, and underwater highway links globally.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-display font-bold tracking-widest text-[#FF9F1C] uppercase leading-none text-[11px]">
              QUICK SECTIONS
            </h4>
            <ul className="space-y-2 text-[11px] font-medium text-slate-400">
              {['overview', 'services', 'projects', 'why-choose-us', 'industries', 'insights', 'contact'].map(item => (
                <li key={item}>
                  <button
                    onClick={() => onNavClick(item)}
                    className="hover:text-white transition-colors cursor-pointer select-none text-left"
                  >
                    {item.toUpperCase().replace(/-/g, ' ')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services quick links */}
          <div className="space-y-4">
            <h4 className="font-display font-bold tracking-widest text-[#FF9F1C] uppercase leading-none text-[11px]">
              DISCIPLINES
            </h4>
            <ul className="space-y-2 text-[11px] text-slate-400">
              <li>Heavy Civil & Transit</li>
              <li>Commercial Design-Build</li>
              <li>Macro Clean Energy</li>
              <li>Semiconductor Fabs</li>
              <li>National Security Sites</li>
            </ul>
          </div>

          {/* Credentials and safety standard licenses */}
          <div className="space-y-4 select-none">
            <h4 className="font-display font-bold tracking-widest text-[#FF9F1C] uppercase leading-none text-[11px]">
              CREDENTIALS
            </h4>
            <div className="space-y-2 text-[10px] text-slate-400 font-mono">
              <div className="flex items-start gap-1.5 align-middle leading-tight">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>ASME Level-3 Safety Certification</span>
              </div>
              <div className="flex items-start gap-1.5 align-middle leading-tight">
                <Landmark className="w-4 h-4 text-[#FF9F1C] shrink-0" />
                <span>licensed Continental Contractor</span>
              </div>
              <div className="flex items-start gap-1.5 align-middle leading-tight">
                <Globe className="w-4 h-4 text-blue-500 shrink-0" />
                <span>ESG Zero-Emission Standard ISO 14001</span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal baseline */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-400 select-none">
          <p>© {currentYear} Constrox Structural Consortium Co. All rights reserved globally.</p>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">Sovereign Compliance</span>
            <span>·</span>
            <span className="hover:text-white cursor-pointer">Seismic Liability Terms</span>
            <span>·</span>
            <span className="hover:text-white cursor-pointer">Site Safeguard protocols</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
