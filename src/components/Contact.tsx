/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Check, Calculator, Clock, Star, Landmark, ShieldCheck, Globe, HelpCircle } from 'lucide-react';
import { Prospect } from '../types';

interface ContactProps {
  onAddProspect?: (p: Prospect) => void;
}

const offices = [
  {
    id: 'houston',
    city: 'Houston, USA',
    address: '900 Louisiana St, Suite 4200, Houston, TX 77002',
    phone: '+1 (713) 555-0190',
    email: 'us.operations@constrox.com',
    details: 'Headquarters for energy systems development and precast modeling yards.',
    x: '25%', y: '45%'
  },
  {
    id: 'london',
    city: 'London, UK',
    address: '30 St Mary Axe, Floor 28, London, EC3A 8EP',
    phone: '+44 20 7946 0192',
    email: 'uk.operations@constrox.com',
    details: 'Primary transit links engineering hub and marine tunneling labs.',
    x: '50%', y: '30%'
  },
  {
    id: 'sydney',
    city: 'Sydney, Australia',
    address: '100 Barangaroo Ave, Tower 1, Sydney, NSW 2000',
    phone: '+61 2 9382 0199',
    email: 'au.operations@constrox.com',
    details: 'Asia-Pacific mining refineries planning and deep-sea foundation anchors.',
    x: '85%', y: '75%'
  }
];

export function Contact({ onAddProspect }: ContactProps) {
  const [activeOffice, setActiveOffice] = useState('london');

  // Multi-step form values
  const [sector, setSector] = useState('infrastructure');
  const [size, setSize] = useState('medium');
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneVal, setPhoneVal] = useState('');
  const [notes, setNotes] = useState('');

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [createdEstimate, setCreatedEstimate] = useState<any>(null);

  const activeOfficeData = offices.find(o => o.id === activeOffice)!;

  const calculateEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !name || !email) {
      alert("Please provide the required company, contact name, and email fields.");
      return;
    }

    // Algorithmic calculation of mock enterprise quotation
    let baseRate = 220;
    let multiplier = 50000;
    let timeline = '12 - 18 Months';
    let safetyGasketCode = 'ASME Class II';

    if (sector === 'infrastructure') {
      baseRate = 380;
      multiplier = 250000;
      timeline = '24 - 36 Months';
      safetyGasketCode = 'ASME Class I Heavy Tunneling';
    } else if (sector === 'energy') {
      baseRate = 450;
      multiplier = 180000;
      timeline = '18 - 28 Months';
      safetyGasketCode = 'Class 1E Seismic Core Vaulting';
    } else if (sector === 'government') {
      baseRate = 600;
      multiplier = 150000;
      timeline = '16 - 24 Months';
      safetyGasketCode = 'AIA High-Security RF Caging';
    }

    let areaSq = 15000;
    if (size === 'medium') areaSq = 85000;
    if (size === 'large') areaSq = 450000;

    const computedCost = areaSq * baseRate;

    const estimate = {
      cost: computedCost,
      timeline,
      safetyGasketCode,
      concreteVolume: Math.floor(areaSq * 0.45),
      steelTons: Math.floor(areaSq * 0.08),
      crewCount: Math.floor(areaSq / 250)
    };

    setCreatedEstimate(estimate);
    setFormSubmitted(true);

    // If callback provided, register in actual CRM system memory!
    if (onAddProspect) {
      const isUk = activeOffice === 'london';
      const isAu = activeOffice === 'sydney';
      const terr: 'UK' | 'US' | 'AU' = isUk ? 'UK' : isAu ? 'AU' : 'US';

      const newProspect: Prospect = {
        id: 'p_form_' + Date.now(),
        name,
        title: 'Project Procurement Lead',
        company,
        industry: `${sector.toUpperCase()} Developer`,
        size: Math.floor(areaSq / 800) || 50,
        revenue: computedCost * 1.5,
        email,
        linkedin: 'https://linkedin.com',
        territory: terr,
        news: `Initiated direct self-quote estimation session. Target valuation estimate: $${computedCost.toLocaleString()}`,
        painPoints: [
          `Needs custom ${sector} design compliance`,
          'Inbound cost phase analysis requested'
        ],
        score: 8,
        scoreBreakdown: { companyFit: 4, intentSignals: 2, engagementPotential: 2 },
        stage: 'Qualified',
        dealValue: computedCost,
        lastContactDate: new Date().toISOString().split('T')[0],
        lastContactChannel: 'Inbound Form',
        nextActionDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        nextActionLabel: 'Review automated quotation breakdown',
        daysInStage: 0,
        notes: `Enterprise estimate generated: $${computedCost.toLocaleString()} USD under ${safetyGasketCode} safety parameters.`,
        callTranscripts: [],
        invoiceNumber: null,
        invoicePaid: false,
        sequenceStatus: 'active',
        sequenceStep: 1
      };
      onAddProspect(newProspect);
    }
  };

  const handleReset = () => {
    setFormSubmitted(false);
    setCreatedEstimate(null);
    setCompany('');
    setName('');
    setEmail('');
    setPhoneVal('');
    setNotes('');
  };

  return (
    <section className="py-24 bg-[#FAF9F6] border-y border-[#ECECE9] overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Content */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16 select-none">
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block">
            Direct Procurement
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-[#0A1128] uppercase leading-tight">
            INITIATE A DETAILED <span className="text-[#FF9F1C]">STRUCTURAL</span> EVALUATION
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
            Estimate project budgets, concrete/steel volumes, and timelines instantly with our digital pre-estimator system below.
          </p>
        </div>

        {/* Major Columns layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-2 items-stretch">
          
          {/* Left Column: Interactive Estimation form */}
          <div className="lg:col-span-7 bg-white border border-[#E9E8E4] p-6 sm:p-8 rounded-3xl flex flex-col justify-between shadow-xs">
            
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={calculateEstimate}
                  className="space-y-6"
                  id="estimator-interactive-form"
                >
                  <div className="border-b border-[#F0F0F0] pb-3">
                    <h3 className="text-sm font-display font-bold text-[#0A1128] uppercase tracking-wider flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-[#FF9F1C]" />
                      BIM Project Budget Estimator
                    </h3>
                  </div>

                  {/* Sector select */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                        Target Construction Sector
                      </label>
                      <select
                        value={sector}
                        onChange={(e) => setSector(e.target.value)}
                        className="w-full text-xs px-4.5 py-3.5 bg-white border border-[#E5E5E5] rounded-xl focus:border-[#0A1128] focus:outline-none transition-all cursor-pointer font-sans"
                        id="form-sector-select"
                      >
                        <option value="infrastructure">🛣 Heavy Infrastructure</option>
                        <option value="energy">⚡ Energy & Power Grids</option>
                        <option value="commercial">🏙 Commercial Towers</option>
                        <option value="industrial">🏭 Industrial Refineries</option>
                        <option value="government">🛡 Defense Sites (Sovereign)</option>
                      </select>
                    </div>

                    {/* Magnitude size */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                        Capital Scope Magnitude (Sq Ft)
                      </label>
                      <select
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                        className="w-full text-xs px-4.5 py-3.5 bg-white border border-[#E5E5E5] rounded-xl focus:border-[#0A1128] focus:outline-none transition-all cursor-pointer font-sans"
                        id="form-scope-select"
                      >
                        <option value="small">📦 Standard Layout (&lt; 25,000 sq ft)</option>
                        <option value="medium">🏢 Enterprise Regional (50,000 - 150,000 sq ft)</option>
                        <option value="large">🚀 Massive Continental (&gt; 400,000 sq ft)</option>
                      </select>
                    </div>
                  </div>

                  <div className="h-px bg-[#F0F0F0]" />

                  {/* Core Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                        Company / Entity Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Vertex Logistics Ltd"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full text-xs px-4.5 py-3 bg-white border border-[#E5E5E5] rounded-xl focus:border-[#0A1128] focus:outline-none transition-all placeholder:text-slate-400 font-sans"
                        id="form-company-input"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                        Procurement Contact Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Chief Operations Officer"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-xs px-4.5 py-3 bg-white border border-[#E5E5E5] rounded-xl focus:border-[#0A1128] focus:outline-none transition-all placeholder:text-slate-400 font-sans"
                        id="form-contact-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                        Enterprise Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="procurement@vertex.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs px-4.5 py-3 bg-white border border-[#E5E5E5] rounded-xl focus:border-[#0A1128] focus:outline-none transition-all placeholder:text-slate-400 font-sans"
                        id="form-email-input"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                        Contact Phone
                      </label>
                      <input
                        type="text"
                        placeholder="+1 (713) 555-0100"
                        value={phoneVal}
                        onChange={(e) => setPhoneVal(e.target.value)}
                        className="w-full text-xs px-4.5 py-3 bg-white border border-[#E5E5E5] rounded-xl focus:border-[#0A1128] focus:outline-none transition-all placeholder:text-slate-400 font-sans"
                        id="form-phone-input"
                      />
                    </div>
                  </div>

                  {/* Notes fields */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                      Brief project blueprints / scope notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Seeking underwater rail support structure linking cargo terminal B to regional rail..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full text-xs px-4.5 py-3 bg-white border border-[#E5E5E5] rounded-xl focus:border-[#0A1128] focus:outline-none transition-all placeholder:text-slate-400 font-sans resize-none"
                      id="form-notes-input"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#0A1128] hover:bg-[#FF9F1C] hover:text-[#0A1128] text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-xl shadow-[#0A1128]/10 transition-all select-none cursor-pointer"
                    id="estimator-submit-btn"
                  >
                    Generate Estimate & Register Consultation
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                  id="estimator-result-panel"
                >
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3.5 select-none">
                    <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-display font-bold text-emerald-800 uppercase tracking-wider">
                        Estimate generated successfully
                      </h4>
                      <p className="text-[10px] sm:text-[11px] text-emerald-600 font-sans leading-none mt-0.5">
                        We have automatically logged this under structural ticket #{Math.floor(Math.random() * 90000 + 10000)}
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#EBEBEB] p-5.5 rounded-2xl space-y-4 font-mono select-none bg-[#F9F9F8]">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#FF9F1C] font-bold block leading-none">
                      Operational Bill of Quantities (BoQ) Estimations
                    </span>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-[#EAEAEA] pb-4">
                      <div>
                        <span className="text-[9px] text-slate-400 block uppercase font-medium leading-none">Expected Budget Range:</span>
                        <strong className="text-xl sm:text-2xl text-[#0A1128] font-black">${createdEstimate.cost.toLocaleString()} USD</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 block uppercase font-medium leading-none font-sans">Engineering Gasket:</span>
                        <strong className="text-xs sm:text-sm text-slate-700 font-bold block mt-1.5 truncate max-w-[200px]" title={createdEstimate.safetyGasketCode}>
                          {createdEstimate.safetyGasketCode}
                        </strong>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                      <div>
                        <span className="text-[9px] text-slate-400 block uppercase font-medium leading-none">Timeline Rate</span>
                        <strong className="text-[#0A1128] font-bold block mt-1.5">{createdEstimate.timeline}</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 block uppercase font-medium leading-none">Crew Size Capacity</span>
                        <strong className="text-[#0A1128] font-bold block mt-1.5">{createdEstimate.crewCount} personnel</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 block uppercase font-medium leading-none">Cement Concrete (m³)</span>
                        <strong className="text-emerald-700 font-bold block mt-1.5">{createdEstimate.concreteVolume.toLocaleString()} m³</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 block uppercase font-medium leading-none">Truss Steel (tons)</span>
                        <strong className="text-[#0A1128] font-bold block mt-1.5">{createdEstimate.steelTons.toLocaleString()} tons</strong>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 text-justify leading-relaxed font-sans">
                    * This is a computerized simulation algorithm using average material index prices. A Constrox Senior Director in your regional office ({activeOfficeData.city}) will call you within 2 business hours to verify.
                  </p>

                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-[#0A1128] hover:bg-[#FF9F1C] hover:text-[#0A1128] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
                    id="new-estimator-session-btn"
                  >
                    Reset Estimator Core
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Right Column: Global Locations & Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Office tabs selection */}
            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block">
                Regional Commands
              </span>
              <div className="grid grid-cols-3 gap-2">
                {offices.map(o => (
                  <button
                    key={o.id}
                    onClick={() => setActiveOffice(o.id)}
                    className={`px-3 py-2.5 text-[10px] sm:text-xs font-mono font-bold uppercase rounded-lg border transition-all text-center cursor-pointer ${
                      activeOffice === o.id
                        ? 'bg-[#0A1128] text-[#FF9F1C] border-[#0A1128]'
                        : 'bg-white border-[#E9E8E4] text-slate-500 hover:border-slate-400'
                    }`}
                    id={`office-tab-${o.id}`}
                  >
                    {o.city.split(',')[0]}
                  </button>
                ))}
              </div>

              {/* Office Details Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeOffice}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="bg-white border border-[#E9E8E4] p-5.5 rounded-2xl space-y-4"
                  id={`office-detail-card-${activeOffice}`}
                >
                  <div>
                    <h4 className="text-xs font-display font-black text-[#0A1128] uppercase tracking-wider mb-1 leading-none">{activeOfficeData.city} Command</h4>
                    <p className="text-[11px] text-slate-500 font-sans">{activeOfficeData.details}</p>
                  </div>

                  <div className="space-y-2 text-xs font-sans text-slate-600">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#FF9F1C] shrink-0" />
                      <span className="truncate leading-none">{activeOfficeData.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#FF9F1C] shrink-0" />
                      <span className="font-mono leading-none">{activeOfficeData.phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#FF9F1C] shrink-0" />
                      <span className="font-mono leading-none text-black font-semibold select-all">{activeOfficeData.email}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Simulated Grid Map SVG */}
            <div className="bg-[#0B121F] border border-white/5 rounded-2xl p-5 h-48 relative flex flex-col justify-between overflow-hidden select-none">
              {/* Overlay world vector silhouette */}
              <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(#FFF 1px, transparent 1px)', backgroundSize: '12px 12px' }} />
              
              <span className="text-[9px] font-mono text-[#94A3B8] uppercase block tracking-wider font-bold">
                Global Operations Network Map
              </span>

              {/* Display Map coordinates */}
              <div className="relative flex-1">
                {offices.map(o => {
                  const isActive = o.id === activeOffice;
                  return (
                    <button
                      key={o.id}
                      onClick={() => setActiveOffice(o.id)}
                      className="absolute p-0 border-0 outline-none transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                      style={{ left: o.x, top: o.y }}
                      title={o.city}
                      id={`global-map-pin-${o.id}`}
                    >
                      <span className={`absolute -inset-2.5 rounded-full transition-all duration-300 ${
                        isActive ? 'bg-[#FF9F1C]/35 animate-ping' : 'bg-transparent'
                      }`} />
                      <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all relative ${
                        isActive ? 'bg-[#FF9F1C] border-[#0A1128] scale-125' : 'bg-[#FF9F1C] border-white group-hover:scale-110'
                      }`} />
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between items-center text-[9px] font-mono text-[#94A3B8] uppercase">
                <span>TX USA: ACTIVE</span>
                <span>LDN UK: ACTIVE</span>
                <span>SYD AU: ACTIVE</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
