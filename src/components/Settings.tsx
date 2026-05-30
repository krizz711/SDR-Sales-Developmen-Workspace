/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppSettings } from '../types';
import { Shield, Key, Mail, Calendar, Link, Globe, Percent, Sliders } from 'lucide-react';

interface SettingsProps {
  settings: AppSettings;
  onUpdateSettings: (s: AppSettings) => void;
}

export function Settings({ settings, onUpdateSettings }: SettingsProps) {
  
  const [elevenApiKey, setElevenApiKey] = useState(settings.elevenLabsApiKey);
  const [webhook, setWebhook] = useState(settings.webhookUrl);
  const [commRate, setCommRate] = useState(settings.commissionRate);
  const [monthlyTarg, setMonthlyTarg] = useState(settings.monthlyTarget);
  const [activeTerrs, setActiveTerrs] = useState<('UK' | 'US' | 'AU')[]>(settings.territories);
  const [gdpr, setGdpr] = useState(settings.gdprMode);
  const [canSpam, setCanSpam] = useState(settings.canSpamMode);

  // Simulated state selectors
  const [gmailActive, setGmailActive] = useState(settings.gmailConnected);
  const [calendarActive, setCalendarActive] = useState(settings.calendarConnected);

  const toggleTerr = (t: 'UK' | 'US' | 'AU') => {
    let updated: ('UK' | 'US' | 'AU')[];
    if (activeTerrs.includes(t)) {
      updated = activeTerrs.filter(item => item !== t);
    } else {
      updated = [...activeTerrs, t];
    }
    setActiveTerrs(updated);
    saveSettingsChange({ territories: updated });
  };

  const saveSettingsChange = (partial: Partial<AppSettings>) => {
    const updated: AppSettings = {
      ...settings,
      elevenLabsApiKey: elevenApiKey,
      webhookUrl: webhook,
      commissionRate: commRate,
      monthlyTarget: monthlyTarg,
      territories: activeTerrs,
      gdprMode: gdpr,
      canSpamMode: canSpam,
      gmailConnected: gmailActive,
      calendarConnected: calendarActive,
      ...partial
    };
    onUpdateSettings(updated);
  };

  return (
    <div className="space-y-6" id="settings-tab">
      
      {/* Settings Grid layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: API configs & Toggles */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Sourcing credentials */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-4">
            <div className="border-b border-[#E5E5E5] pb-2 flex items-center gap-2">
              <Key className="h-4 w-4 text-[#1A1A1A]" />
              <h3 className="text-xs uppercase font-mono text-[#1a1a1a] font-semibold">Integrations & API Secrets</h3>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-[10px] uppercase text-[#6B6B6B] mb-1.5">ElevenLabs API Secret Key</label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    placeholder="Enter your EleventhLabs key to synthesize voices..."
                    value={elevenApiKey}
                    onChange={(e) => {
                      setElevenApiKey(e.target.value);
                      saveSettingsChange({ elevenLabsApiKey: e.target.value });
                    }}
                    className="flex-1 text-xs px-3 py-1.5 bg-white border border-[#E5E5E5] focus:outline-none"
                    id="settings-elevenlabs-key"
                  />
                  {elevenApiKey && (
                    <button
                      onClick={() => {
                        setElevenApiKey('');
                        saveSettingsChange({ elevenLabsApiKey: '' });
                      }}
                      className="px-3 py-1 text-xs text-red-600 bg-red-50 border border-red-100 hover:bg-white"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-[#9B9B9B] mt-1">
                  Enables regional voice call synthesis (Rachel, Josh, Nicole). If blank, browser-native Text-To-Speech is loaded.
                </p>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#6B6B6B] mb-1.5">External CRM Webhook Endpoint URL</label>
                <input
                  type="text"
                  placeholder="https://hooks.yourcrm.com/incoming/..."
                  value={webhook}
                  onChange={(e) => {
                    setWebhook(e.target.value);
                    saveSettingsChange({ webhookUrl: e.target.value });
                  }}
                  className="w-full text-xs px-3 py-1.5 bg-white border border-[#E5E5E5] focus:outline-none"
                  id="settings-webhook-url"
                />
                <p className="text-[10px] text-[#9B9B9B] mt-1">
                  Triggers outgoing webhook payloads for CRM operations (create_contact, update_deal_stage).
                </p>
              </div>
            </div>
          </div>

          {/* Connected OAuth Channels */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-4">
            <div className="border-b border-[#E5E5E5] pb-2 flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#1A1A1A]" />
              <h3 className="text-xs uppercase font-mono text-[#1a1a1a] font-semibold">OAuth Channel Connections</h3>
            </div>

            <p className="text-xs text-[#6B6B6B] leading-relaxed">
              Connect workspace tools directly to support mailers and automated calendar locks. If disconnected, manual fallback copying is active.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              
              {/* Gmail Connection */}
              <div className="p-4 border border-[#E5E5E5] space-y-3 bg-[#FAFAFA]">
                <div>
                  <span className="block font-semibold text-[#1A1A1A]">Gmail Mailbox API</span>
                  <span className="text-[10px] text-[#9B9B9B] uppercase">Day 1 / Day 4 automatic mail dispatch</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className={`px-1.5 py-0.5 text-[10px] ${gmailActive ? 'bg-[#F0FDF4] text-[#16A34A]' : 'bg-gray-100 text-gray-500'}`}>
                    {gmailActive ? "Active & Authorized" : "Disconnected"}
                  </span>

                  <button
                    onClick={() => {
                      const next = !gmailActive;
                      setGmailActive(next);
                      saveSettingsChange({ gmailConnected: next });
                    }}
                    className={`px-3 py-1 border text-xs leading-none ${
                      gmailActive ? 'bg-red-50 text-red-600 border-red-100 hover:bg-white' : 'bg-white text-black border-[#E5E5E5] hover:border-black'
                    }`}
                  >
                    {gmailActive ? "Revoke Auth" : "Connect Gmail"}
                  </button>
                </div>
              </div>

              {/* Google calendar */}
              <div className="p-4 border border-[#E5E5E5] space-y-3 bg-[#FAFAFA]">
                <div>
                  <span className="block font-semibold text-[#1A1A1A]">Google Calendar Sync</span>
                  <span className="text-[10px] text-[#9B9B9B] uppercase">Demos & invitations management</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className={`px-1.5 py-0.5 text-[10px] ${calendarActive ? 'bg-[#F0FDF4] text-[#16A34A]' : 'bg-gray-100 text-gray-500'}`}>
                    {calendarActive ? "Authorized ✓" : "Offline"}
                  </span>

                  <button
                    onClick={() => {
                      const next = !calendarActive;
                      setCalendarActive(next);
                      saveSettingsChange({ calendarConnected: next });
                    }}
                    className={`px-3 py-1 border text-xs leading-none ${
                      calendarActive ? 'bg-red-50 text-red-600 border-red-100 hover:bg-white' : 'bg-white text-black border-[#E5E5E5] hover:border-black'
                    }`}
                  >
                    {calendarActive ? "Disconnect" : "Authorize"}
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column: Dialect territories, targets, and Slider metrics */}
        <div className="space-y-6">
          
          {/* Territories toggles */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-4">
            <div className="border-b border-[#E5E5E5] pb-2 flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#1A1A1A]" />
              <h3 className="text-xs uppercase font-mono text-[#1a1a1a] font-semibold">Active Territory Boundaries</h3>
            </div>

            <div className="space-y-2.5 text-xs font-mono">
              {[
                { code: 'US' as const, label: '🇺🇸 United States', dialect: 'ROI Focused Standard American' },
                { code: 'UK' as const, label: '🇬🇧 United Kingdom', dialect: 'Direct Polite English (Tender focus)' },
                { code: 'AU' as const, label: '🇦🇺 Australia', dialect: 'Warm Relationship Outbound Aussie' }
              ].map(item => (
                <label 
                  key={item.code} 
                  className={`flex items-start gap-3 p-3 border transition-all cursor-pointer ${
                    activeTerrs.includes(item.code) 
                      ? 'border-[#1A1A1A] bg-[#FAFAFA]' 
                      : 'border-[#E5E5E5] hover:border-[#D0D0D0]'
                  }`}
                  id={`settings-territory-label-${item.code.toLowerCase()}`}
                >
                  <input
                    type="checkbox"
                    checked={activeTerrs.includes(item.code)}
                    onChange={() => toggleTerr(item.code)}
                    className="mt-0.5 accent-[#111111]"
                  />
                  <div>
                    <span className="font-semibold block">{item.label}</span>
                    <span className="text-[10px] text-[#9B9B9B] mt-0.5 block">{item.dialect}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Commissions Multiplier & target boundary */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-4">
            <div className="border-b border-[#E5E5E5] pb-2 flex items-center gap-2">
              <Percent className="h-4 w-4 text-[#1A1A1A]" />
              <h3 className="text-xs uppercase font-mono text-[#1a1a1a] font-semibold">Targets & Remunerations</h3>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div>
                <label className="block text-[10px] uppercase text-[#6B6B6B] mb-1">Monthly Release Goal</label>
                <input
                  type="number"
                  min="5000"
                  step="5000"
                  value={monthlyTarg}
                  onChange={(e) => {
                    const val = Math.max(5000, Number(e.target.value));
                    setMonthlyTarg(val);
                    saveSettingsChange({ monthlyTarget: val });
                  }}
                  className="w-full text-xs px-3 py-1.5 bg-white border border-[#E5E5E5] focus:outline-none"
                  id="settings-target-input"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#6B6B6B] mb-1">Base Commission Cut: {(commRate * 100).toFixed(1)}%</label>
                <input
                  type="range"
                  min="0.07"
                  max="0.13"
                  step="0.005"
                  value={commRate}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setCommRate(val);
                    saveSettingsChange({ commissionRate: val });
                  }}
                  className="w-full accent-[#111111] cursor-pointer"
                  id="settings-commission-slider"
                />
                <div className="flex justify-between text-[9px] text-[#9B9B9B]">
                  <span>7% Base</span>
                  <span>10% standard</span>
                  <span>13% Max Cap</span>
                </div>
              </div>
            </div>
          </div>

          {/* Compliance Safeguards */}
          <div className="bg-white border border-[#E5E5E5] p-5 space-y-4">
            <div className="border-b border-[#E5E5E5] pb-2 flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#1A1A1A]" />
              <h3 className="text-xs uppercase font-mono text-[#1a1a1a] font-semibold">Compliance Safeguards</h3>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <label className="flex items-center gap-2.5 cursor-pointer leading-none">
                <input
                  type="checkbox"
                  checked={gdpr}
                  onChange={(e) => {
                    setGdpr(e.target.checked);
                    saveSettingsChange({ gdprMode: e.target.checked });
                  }}
                  className="accent-[#111111]"
                />
                <div>
                  <span className="font-semibold block text-xs">GDPR Compliance Filters</span>
                  <p className="text-[10px] text-[#9B9B9B] leading-none mt-0.5">Enforces opt-out footers and blacklists on DND triggers.</p>
                </div>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer leading-none pt-2.5 border-t border-[#FAFAFA]">
                <input
                  type="checkbox"
                  checked={canSpam}
                  onChange={(e) => {
                    setCanSpam(e.target.checked);
                    saveSettingsChange({ canSpamMode: e.target.checked });
                  }}
                  className="accent-[#111111]"
                />
                <div>
                  <span className="font-semibold block text-xs">CAN-SPAM Postmaster Rules</span>
                  <p className="text-[10px] text-[#9B9B9B] leading-none mt-0.5">Includes Physical Sender footers for all US output channels.</p>
                </div>
              </label>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
