/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowUpRight, ShieldCheck, Award, Zap } from 'lucide-react';

interface HeroProps {
  onNavClick: (id: string) => void;
}

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1920',
    tag: 'Heavy Civil Infrastructure',
    title: 'ENGINEERING LEGACIES, BINDING CONTINENTS',
    desc: 'Constrox builds heavy civil engineering systems, dynamic transit networks, and underwater rail tunnels with millimeter precision and legendary safety protocols.',
    statVal: '75+',
    statLabel: 'Mega Bridges & Transit Links Sustained'
  },
  {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920',
    tag: 'Advanced Commercial Engineering',
    title: 'THE ARCHITECTS OF SKYLINE TRANSCENDENCE',
    desc: 'From high-density commercial towers to hyper-complex architectural workspaces we redefine modular structural steel and smart skyscrapers.',
    statVal: '$12.4B',
    statLabel: 'Direct Capital Infrastructure Delivered'
  },
  {
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=1920',
    tag: 'Sustainable Energy & Industrial Plants',
    title: 'POWERING INDESTRUCTIBLE CLEAN SURGES',
    desc: 'Integrating offshore wind grids, modern clean solar storage clusters, and automated manufacturing plants designed for absolute zero-emission futures.',
    statVal: '100%',
    statLabel: 'Zero-Emission ESG Regulatory Clearance'
  }
];

export function Hero({ onNavClick }: HeroProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden bg-[#070D19]" id="constrox-hero">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          {/* Unsplash background */}
          <img
            src={slides[current].image}
            alt={slides[current].tag}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Premium dark gradient mesh overlay to match Constrox palette */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/95 via-[#030712]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-[#030712]/40" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-6">
            
            {/* Tag Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF9F1C] animate-pulse" />
              <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#FF9F1C] uppercase font-bold">
                {slides[current].tag}
              </span>
            </motion.div>

            {/* Main Heading with split typography */}
            <div className="space-y-4">
              <motion.h1
                key={`title-${current}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, type: 'spring', stiffness: 100 }}
                className="text-4xl sm:text-5xl md:text-6xl font-display font-black leading-[1.05] text-white tracking-tighter"
              >
                {slides[current].title.split(' ').map((word, i) => {
                  const isGold = i > 1 && i % 3 === 0;
                  return (
                    <span key={i} className={isGold ? 'text-[#FF9F1C] block sm:inline' : 'text-white'}>
                      {word}{' '}
                    </span>
                  );
                })}
              </motion.h1>

              {/* Subheading */}
              <motion.p
                key={`desc-${current}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl font-sans font-normal leading-relaxed text-justify"
              >
                {slides[current].desc}
              </motion.p>
            </div>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={() => onNavClick('contact')}
                className="px-8 py-4 bg-[#FF9F1C] hover:bg-[#E58F10] text-[#0A1128] font-display font-medium text-xs sm:text-sm tracking-wider uppercase rounded-xl shadow-xl shadow-[#FF9F1C]/15 transition-all outline-none focus:ring-2 focus:ring-[#FF9F1C]/50 hover:shadow-[#FF9F1C]/35 cursor-pointer"
                id="hero-consultation-btn"
              >
                Get Consultation
              </button>
              <button
                onClick={() => onNavClick('projects')}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-white/40 font-display font-medium text-xs sm:text-sm tracking-wider uppercase rounded-xl transition-all cursor-pointer flex items-center gap-2"
                id="hero-projects-btn"
              >
                View Projects
                <ArrowUpRight className="w-4.5 h-4.5 text-[#FF9F1C]" />
              </button>
            </motion.div>

            {/* Rolling slider indicator bar */}
            <div className="flex items-center gap-2 w-full max-w-xs pt-8">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === current ? 'w-12 bg-[#FF9F1C]' : 'w-4 bg-white/25 hover:bg-white/45'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                  id={`hero-slide-indicator-${i}`}
                />
              ))}
            </div>

          </div>

          {/* Right Column Grid Stats overlay card */}
          <div className="hidden lg:block lg:col-span-4 pl-4">
            <motion.div
              key={`overlay-card-${current}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
              className="bg-[#0B1220]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF9F1C]/5 blur-3xl rounded-full" />
              
              <div className="space-y-6">
                <div>
                  <span className="text-3xl font-display font-extrabold text-[#FF9F1C] tracking-tight block">
                    {slides[current].statVal}
                  </span>
                  <p className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold mt-1 leading-snug">
                    {slides[current].statLabel}
                  </p>
                </div>

                <div className="h-px bg-white/10 w-full" />

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 bg-[#FF9F1C]/10 text-[#FF9F1C] rounded-lg border border-[#FF9F1C]/20 shrink-0">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-slate-400 tracking-wider block font-bold">
                        Structural Security Rating
                      </span>
                      <p className="text-xs text-white">ASME Class-I Nuclear & Heavy Steel Certified</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-1.5 bg-[#FF9F1C]/10 text-[#FF9F1C] rounded-lg border border-[#FF9F1C]/20 shrink-0">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-slate-400 tracking-wider block font-bold">
                        BIM Engineering Mode
                      </span>
                      <p className="text-xs text-white">100% 3D Digital Twin Prefabrication Modeling</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Navigation manual triggers */}
      <button
        onClick={handlePrev}
        className="absolute left-6 bottom-8 z-10 p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all hidden md:block cursor-pointer"
        aria-label="Previous Slide"
        id="hero-prev-btn"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute left-22 bottom-8 z-10 p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all hidden md:block cursor-pointer"
        aria-label="Next Slide"
        id="hero-next-btn"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Scrolling Down Hint */}
      <div className="absolute right-6 bottom-8 z-10 hidden sm:flex items-center gap-3 font-mono text-[10px] tracking-widest text-[#94A3B8] uppercase py-2">
        <span>Scroll to Explore</span>
        <div className="w-1.5 h-8 bg-white/10 rounded-full relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 24, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="absolute top-0 inset-x-0 h-2 bg-[#FF9F1C] rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
