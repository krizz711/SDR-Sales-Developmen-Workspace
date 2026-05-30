/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Search, Mail, Layers, PhoneCall, BarChart2, Settings, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export type SidebarTab = 
  | 'home' 
  | 'prospects' 
  | 'outreach' 
  | 'pipeline' 
  | 'calls' 
  | 'reports' 
  | 'settings';

interface SidebarProps {
  activeTab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
  agentActive: boolean;
  activeTerritories: string[];
}

export function Sidebar({ activeTab, onTabChange, agentActive, activeTerritories }: SidebarProps) {
  const menuItems = [
    { id: 'home' as const, label: 'Workspace Home', icon: Home },
    { id: 'prospects' as const, label: 'Prospect Engine', icon: Search },
    { id: 'outreach' as const, label: 'Outreach Generator', icon: Mail },
    { id: 'pipeline' as const, label: 'CRM Pipeline', icon: Layers },
    { id: 'calls' as const, label: 'Live Outbound Calls', icon: PhoneCall },
    { id: 'reports' as const, label: 'Weekly Reports', icon: BarChart2 },
    { id: 'settings' as const, label: 'Agent Settings', icon: Settings },
  ];

  return (
    <aside className="w-[230px] h-screen bg-white border-r border-[#EBEBEB] flex flex-col shrink-0 select-none sticky top-0" id="sidebar-container">
      {/* Brand logo container */}
      <div className="p-5 border-b border-[#F0F0F0] flex items-center gap-3">
        <div className="h-7 w-7 bg-[#1A1A1A] flex items-center justify-center text-xs font-mono font-black text-white rounded-lg shadow-sm">
          C
        </div>
        <div className="flex flex-col">
          <span className="text-[13px] font-display font-bold uppercase tracking-wider text-[#1A1A1A] leading-none mb-1">Constrox CI</span>
          <span className="text-[9px] font-mono tracking-widest uppercase text-[#9B9B9B] leading-none">AI SDR PLATFORM</span>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 py-5 space-y-1 relative px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs text-left rounded-lg relative transition-all ${
                isActive 
                  ? 'text-[#1A1A1A] font-semibold bg-[#F5F5F4]' 
                  : 'text-[#6B6B6B] hover:text-[#1A1A1A] hover:bg-[#FAFAFA]'
              }`}
              id={`sidebar-link-${item.id}`}
            >
              {/* Dynamic layoutId bar animates transition between links */}
              {isActive && (
                <motion.div 
                  layoutId="sidebarActiveBackground"
                  className="absolute left-0 right-0 top-0 bottom-0 bg-[#F4F4F3] rounded-lg -z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              
              {isActive && (
                <motion.div 
                  layoutId="sidebarActiveIndicator"
                  className="absolute left-1 top-2 bottom-2 w-1 bg-[#1A1A1A] rounded-full z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}

              <Icon className={`h-4 w-4 shrink-0 transition-colors duration-150 z-10 ${isActive ? 'text-[#1A1A1A]' : 'text-[#9B9B9B]'}`} />
              <span className="font-medium z-10 transition-colors duration-150">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Workspace Footer status */}
      <div className="p-5 border-t border-[#F0F0F0] bg-[#FCFCFA] space-y-3.5 text-[11px] font-mono rounded-b-xl">
        <div className="flex items-center justify-between">
          <span className="text-[#9B9B9B]">SDR Host Status:</span>
          <div className="flex items-center gap-1.5">
            <span className={`inline-block h-1.5 w-1.5 rounded-full ${agentActive ? 'bg-[#16A34A] animate-pulse shadow-md shadow-[#16A34A]/50' : 'bg-[#9B9B9B]'}`}></span>
            <span className={`font-semibold ${agentActive ? 'text-[#16A34A]' : 'text-[#6B6B6B]'}`}>
              {agentActive ? 'Live & Sourcing' : 'Offline'}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[#9B9B9B]">Active Markets:</span>
          <div className="flex items-center gap-1.5">
            {activeTerritories.includes('UK') && <span title="United Kingdom" className="text-sm">🇬🇧</span>}
            {activeTerritories.includes('US') && <span title="United States" className="text-sm">🇺🇸</span>}
            {activeTerritories.includes('AU') && <span title="Australia" className="text-sm">🇦🇺</span>}
          </div>
        </div>

        <div className="pt-2.5 border-t border-[#F0F0F0] flex items-center gap-1.5 text-[10px] text-[#9B9B9B]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
          <span className="leading-tight">GDPR & CAN-SPAM compliant</span>
        </div>
      </div>
    </aside>
  );
}
