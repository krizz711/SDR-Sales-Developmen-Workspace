/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Award } from 'lucide-react';

const reviews = [
  {
    name: 'Lord Alistair Sterling',
    title: 'Director of Transport Logistics',
    org: 'Department for Transport, United Kingdom',
    quote: '"Constrox completed the sub-surface transit tube 3 months ahead of schedule. The precast cantilever concrete composite material they engineered remained pristine even under heavy sea floor geological friction tests. They represent the absolute pinnacle of heavy civil integrity."',
    cert: 'ASME-Class III Tunneling Endorsement Certificate'
  },
  {
    name: 'Dr. Elena Rostova',
    title: 'Chief Operations Officer',
    org: 'Vertex Clean Energy, United States',
    quote: '"Configuring a mega GigaWatt solar and lithium array requires extreme thermal dissipation controls. Constrox integrated custom carbon-negative heat sink concrete tiles that kept our inverters 12°C cooler than baseline parameters. Brilliant engineering logic."',
    cert: 'ESG Ultra-Performance Core Clearance Badge'
  },
  {
    name: 'Hon. Marcus Vance',
    title: 'Chairman of Real-Estate Operations',
    org: 'Sovereign Land Holdings, Australia',
    quote: '"LA Downtown’s earthquake pendulum steel high-rise is an architectural masterpiece. Constrox took over a failing design-build blueprint, stabilized the foundation framing using modern double-span steel grids, and protected our investor capital safely under structural liability guarantees."',
    cert: 'Tier-1 Master Constructor Safety Award'
  }
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className="py-24 bg-[#0A1128] text-white relative overflow-hidden" id="testimonials">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF9F1C]/5 blur-3xl rounded-full" />

      <div className="max-w-4xl mx-auto px-6 relative text-center space-y-10">
        
        {/* Quote Marker */}
        <div className="flex justify-center select-none">
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-[#FF9F1C] shadow-lg shadow-[#FF9F1C]/5">
            <Quote className="w-8 h-8 rotate-180" />
          </div>
        </div>

        {/* Dynamic Carousel content */}
        <div className="h-[260px] sm:h-[180px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
              id={`testimonial-carousel-slide-${current}`}
            >
              <blockquote className="text-sm sm:text-base md:text-lg italic font-sans text-slate-200 font-medium max-w-3xl mx-auto leading-relaxed">
                {reviews[current].quote}
              </blockquote>

              {/* Verified Badge */}
              <div className="flex justify-center items-center gap-1.5 font-mono text-[10px] text-[#FF9F1C] uppercase tracking-wider font-semibold">
                <Award className="w-4 h-4" />
                <span>{reviews[current].cert}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Reviewer Details */}
        <div className="space-y-1">
          <span className="font-display font-medium text-[#FF9F1C] text-sm block">
            {reviews[current].name}
          </span>
          <span className="text-[10px] sm:text-xs font-mono text-slate-400 block tracking-wider uppercase font-semibold">
            {reviews[current].title} · {reviews[current].org}
          </span>
        </div>

        {/* Navigation block controls */}
        <div className="flex items-center justify-center gap-6 pt-2">
          <button
            onClick={handlePrev}
            className="p-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
            aria-label="Previous testimonial"
            id="testimonial-prev-btn"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === current ? 'w-6 bg-[#FF9F1C]' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${i + 1}`}
                id={`testimonial-slide-dot-${i}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
            aria-label="Next testimonial"
            id="testimonial-next-btn"
          >
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
