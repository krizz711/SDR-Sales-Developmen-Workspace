/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar, SidebarTab } from './components/Sidebar';
import { SetupWizard } from './components/SetupWizard';
import { Dashboard } from './components/Dashboard';
import { Prospects } from './components/Prospects';
import { Outreach } from './components/Outreach';
import { CRM } from './components/CRM';
import { Calls } from './components/Calls';
import { Reports } from './components/Reports';
import { Settings } from './components/Settings';

import { INITIAL_PROSPECTS, INITIAL_ACTIVITY_LOGS } from './mockData';
import { Prospect, ActivityLog, AppSettings } from './types';
import { Globe, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LOCAL_PROSPECTS_KEY = 'constrox_prospects';
const LOCAL_LOGS_KEY = 'constrox_logs';
const LOCAL_SETTINGS_KEY = 'constrox_settings';

export default function App() {
  // 1. Core State
  const [prospects, setProspects] = useState<Prospect[]>(() => {
    const saved = localStorage.getItem(LOCAL_PROSPECTS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_PROSPECTS;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem(LOCAL_LOGS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITY_LOGS;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem(LOCAL_SETTINGS_KEY);
    if (saved) return JSON.parse(saved);
    return {
      elevenLabsApiKey: '',
      gmailConnected: false,
      calendarConnected: false,
      webhookUrl: '',
      territories: ['UK', 'US', 'AU'],
      commissionRate: 0.07,
      gdprMode: true,
      canSpamMode: true,
      monthlyTarget: 30000,
      initialized: false
    };
  });

  const [activeTab, setActiveTab] = useState<SidebarTab>('home');
  const [selectedProspect, setSelectedProspect] = useState<Prospect | null>(null);

  // 2. Synchronizers
  useEffect(() => {
    localStorage.setItem(LOCAL_PROSPECTS_KEY, JSON.stringify(prospects));
  }, [prospects]);

  useEffect(() => {
    localStorage.setItem(LOCAL_LOGS_KEY, JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  // State Builders & Controllers
  const handleAddProspect = (p: Prospect) => {
    setProspects(prev => [p, ...prev]);

    const log: ActivityLog = {
      id: 'act_' + Date.now(),
      date: new Date().toISOString(),
      title: "Inbound Prospect Registered",
      description: `Target ${p.company} calculated automatic estimation: $${p.dealValue.toLocaleString()} USD under ${p.territory} guidelines.`,
      type: 'deal',
      prospectName: p.name,
      companyName: p.company
    };
    handleLogActivity(log);
  };

  const handleUpdateProspect = (p: Prospect) => {
    setProspects(prev => prev.map(item => item.id === p.id ? p : item));
  };

  const handleDeleteProspect = (id: string) => {
    setProspects(prev => prev.filter(item => item.id !== id));
  };

  const handleLogActivity = (log: ActivityLog) => {
    setActivityLogs(prev => [log, ...prev]);
  };

  const handleUpdateSettings = (s: AppSettings) => {
    setSettings(s);
  };

  const handleWizardComplete = (finalSettings: AppSettings) => {
    setSettings(finalSettings);

    const logVal: ActivityLog = {
      id: 'act_init',
      date: new Date().toISOString(),
      title: "SDR Workspace Initialized",
      description: `AI Agent parameters launched successfully. Ready for active construction targets.`,
      type: 'system',
      prospectName: "System Auditor",
      companyName: "Constrox"
    };
    setActivityLogs(prev => [logVal, ...prev]);
  };

  // Metrics
  const activePipelineValue = prospects
    .filter(p => ['Prospect', 'Contacted', 'Qualified', 'Demo Scheduled', 'Proposal Sent', 'Negotiation'].includes(p.stage))
    .reduce((sum, p) => sum + p.dealValue, 0);

  const totalPaidRevenue = prospects
    .filter(p => p.stage === 'Closed Won' && p.invoicePaid)
    .reduce((sum, p) => sum + p.dealValue, 0);

  const filteredProspects = prospects.filter(p => settings.territories.includes(p.territory));

  // Render Selector
  if (!settings.initialized) {
    return <SetupWizard onComplete={handleWizardComplete} />;
  }

  return (
    <div className="bg-[#FAF9F6] text-[#0A1128] min-h-screen" id="applet-viewport">
      <div className="flex h-screen bg-[#F9F9F8] overflow-hidden" id="internal-workspace-root">
        {/* Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
          agentActive={filteredProspects.length > 0}
          activeTerritories={settings.territories}
        />

        {/* Main Space */}
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          {/* Header / Actions Bar */}
          <header className="h-[56px] min-h-[56px] border-b border-[#E5E5E5] bg-white px-6 flex items-center justify-between shrink-0 select-none" id="internal-header">
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-[#6B6B6B] font-mono">
                <Globe className="h-3.5 w-3.5 text-[#9B9B9B]" /> Targeting: &nbsp;
                <div className="flex items-center gap-1">
                  {settings.territories.map(t => (
                    <span key={t} className="text-sm cursor-help" title={`Active Territory: ${t}`}>
                      {t === 'UK' ? '🇬🇧' : t === 'US' ? '🇺🇸' : '🇦🇺'}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CRM Yield Stats */}
            <div className="flex items-center gap-6 font-mono text-xs">
              <div className="hidden md:block text-right">
                <span className="text-[10px] text-[#9B9B9B] uppercase block">Active Pipeline</span>
                <span className="font-semibold text-[#1A1A1A] text-xs">
                  ${activePipelineValue.toLocaleString()}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-[#9B9B9B] uppercase block">Sourced Paid Rev</span>
                <span className="font-semibold text-[#16A34A] flex items-center justify-end leading-none">
                  <DollarSign className="h-3 w-3 inline shrink-0" /> {totalPaidRevenue.toLocaleString()}
                </span>
              </div>
            </div>

          </header>

          {/* Scrollable interior workspace tabs */}
          <main className="flex-1 overflow-y-auto p-6 max-w-[1240px] w-full mx-auto" id="internal-scroll-viewport">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="min-h-full"
              >
                {activeTab === 'home' && (
                  <Dashboard 
                    prospects={filteredProspects}
                    activityLogs={activityLogs}
                    commissionRate={settings.commissionRate}
                    monthlyTarget={settings.monthlyTarget}
                    onNavigateToTab={(tab) => {
                      if (tab === 'prospects') setActiveTab('prospects');
                      else if (tab === 'pipeline') setActiveTab('pipeline');
                      else if (tab === 'calls') setActiveTab('calls');
                      else if (tab === 'outreach') setActiveTab('outreach');
                    }}
                    onSelectProspect={(p) => {
                      setSelectedProspect(p);
                      setActiveTab('prospects');
                    }}
                  />
                )}

                {activeTab === 'prospects' && (
                  <Prospects
                    prospects={filteredProspects}
                    settings={settings}
                    onAddProspect={handleAddProspect}
                    onUpdateProspect={handleUpdateProspect}
                    onDeleteProspect={handleDeleteProspect}
                    onNavigateToTab={(tab) => {
                      if (tab === 'outreach') setActiveTab('outreach');
                      else if (tab === 'calls') setActiveTab('calls');
                      else if (tab === 'pipeline') setActiveTab('pipeline');
                    }}
                    selectedProspect={selectedProspect}
                    setSelectedProspect={setSelectedProspect}
                  />
                )}

                {activeTab === 'outreach' && (
                  <Outreach
                    prospects={filteredProspects}
                    onUpdateProspect={handleUpdateProspect}
                    onLogActivity={handleLogActivity}
                    selectedProspect={selectedProspect}
                    onSelectProspect={setSelectedProspect}
                  />
                )}

                {activeTab === 'pipeline' && (
                  <CRM
                    prospects={filteredProspects}
                    onUpdateProspect={handleUpdateProspect}
                    onLogActivity={handleLogActivity}
                  />
                )}

                {activeTab === 'calls' && (
                  <Calls
                    prospects={filteredProspects}
                    onUpdateProspect={handleUpdateProspect}
                    onLogActivity={handleLogActivity}
                    customElevenLabsKey={settings.elevenLabsApiKey}
                  />
                )}

                {activeTab === 'reports' && (
                  <Reports
                    prospects={filteredProspects}
                    commissionRate={settings.commissionRate}
                  />
                )}

                {activeTab === 'settings' && (
                  <Settings
                    settings={settings}
                    onUpdateSettings={handleUpdateSettings}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
