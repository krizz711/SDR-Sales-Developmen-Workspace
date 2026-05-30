/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Globe2, ShieldAlert, FileText, ChevronRight, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  onOpenPortal: () => void;
}

export function Header({ onNavClick, onOpenPortal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Overview', id: 'overview' },
    { name: 'Services', id: 'services' },
    { name: 'Projects', id: 'projects' },
    { name: 'Why Constrox', id: 'why-choose-us' },
    { name: 'Industries', id: 'industries' },
    { name: 'Insights', id: 'insights' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B121F]/90 backdrop-blur-md border-b border-white/5 py-4 shadow-xl'
            : 'bg-transparent py-6'
        }`}
        id="constrox-header"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group text-left select-none cursor-pointer"
            id="logo-button"
          >
            <div className="relative flex items-center justify-center w-10 h-10 bg-[#FF9F1C] text-[#0A1128] rounded-lg font-display font-extrabold text-xl shadow-lg shadow-[#FF9F1C]/20 group-hover:scale-105 transition-transform duration-200">
              C
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-white border-2 border-[#FF9F1C] rounded-full" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-tight text-white block">
                CONST<span className="text-[#FF9F1C]">ROX</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#94A3B8] uppercase block -mt-1 font-bold">
                Civil Engineering
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 font-sans">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavClick(item.id)}
                className="text-sm font-medium text-[#CFD8DC] hover:text-[#FF9F1C] transition-colors relative py-2 group select-none cursor-pointer"
                id={`nav-${item.id}`}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF9F1C] transition-all duration-200 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onOpenPortal}
              className="px-4.5 py-2 hover:bg-white/5 text-xs text-white border border-white/10 hover:border-white/25 rounded-xl transition-all font-mono font-bold uppercase tracking-wider flex items-center gap-2 select-none cursor-pointer"
              id="admin-dashboard-btn"
            >
              <LayoutDashboard className="h-4 w-4 text-[#FF9F1C]" />
              Enterprise Hub
            </button>
            <button
              onClick={() => onNavClick('contact')}
              className="px-5 py-2.5 bg-[#FF9F1C] hover:bg-[#E58F10] text-xs text-[#0A1128] font-semibold rounded-xl font-display uppercase tracking-wider shadow-lg shadow-[#FF9F1C]/10 hover:shadow-[#FF9F1C]/20 transition-all active:scale-98 select-none cursor-pointer"
              id="get-consultation-header-btn"
            >
              Get Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle Mobile Menu"
            id="mobile-menu-trigger"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile nav drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-40 bg-[#0B121F] border-b border-white/5 py-6 px-6 shadow-2xl lg:hidden flex flex-col gap-5"
            id="mobile-navigation-drawer"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavClick(item.id);
                  }}
                  className="text-left text-base font-semibold text-[#CFD8DC] hover:text-[#FF9F1C] transition-colors py-2"
                  id={`mobile-nav-${item.id}`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="h-px bg-white/5 w-full my-1" />

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPortal();
                }}
                className="w-full py-3 bg-white/5 hover:bg-white/10 text-xs text-white border border-white/10 rounded-xl transition-all font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 select-none"
              >
                <LayoutDashboard className="h-4 w-4 text-[#FF9F1C]" />
                Enterprise Hub
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavClick('contact');
                }}
                className="w-full py-3.5 bg-[#FF9F1C] hover:bg-[#E58F10] text-xs text-[#0A1128] font-bold rounded-xl font-display uppercase tracking-wider text-center"
              >
                Get Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
