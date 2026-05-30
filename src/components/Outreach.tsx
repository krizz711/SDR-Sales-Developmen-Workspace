/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Prospect, OutreachTouchpoint, ActivityLog } from '../types';
import { Mail, Linkedin, PhoneCall, Copy, Check, Edit2, Save, Send, AlertCircle, RotateCw } from 'lucide-react';

interface OutreachProps {
  prospects: Prospect[];
  onUpdateProspect: (p: Prospect) => void;
  onLogActivity: (log: ActivityLog) => void;
  selectedProspect: Prospect | null;
  onSelectProspect: (p: Prospect | null) => void;
}

export function Outreach({ 
  prospects, 
  onUpdateProspect, 
  onLogActivity, 
  selectedProspect, 
  onSelectProspect 
}: OutreachProps) {
  
  const [sequence, setSequence] = useState<OutreachTouchpoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editBody, setEditBody] = useState('');
  const [editSubject, setEditSubject] = useState('');
  const [warningMsg, setWarningMsg] = useState('');

  // Clear or load sequences when active prospect changes
  useEffect(() => {
    if (selectedProspect) {
      triggerOutreachGeneration(selectedProspect);
    } else {
      setSequence([]);
    }
  }, [selectedProspect]);

  const triggerOutreachGeneration = async (prospect: Prospect) => {
    setLoading(true);
    setWarningMsg('');
    setSequence([]);
    
    try {
      const response = await fetch('/api/generate-outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prospect })
      });

      if (!response.ok) {
        throw new Error("Unable to contact outreach generator API.");
      }

      const resData = await response.json();
      if (resData && resData.sequence) {
        setSequence(resData.sequence);
        if (resData.isMock) {
          setWarningMsg("Using high-quality offline compliance synthesis engine fallback templates.");
        }
      } else {
        throw new Error("Invalid structure returned.");
      }
    } catch (err: any) {
      setWarningMsg("Failed to generate custom AI sequence. Please verify servers are active. Loading offline backup details.");
      // Render simulated backup
      generateFallbackSequence(prospect);
    } finally {
      setLoading(false);
    }
  };

  const generateFallbackSequence = (p: Prospect) => {
    // Basic local fallback if server-side is totally blocked
    const salutation = `Hi ${p.name},`;
    setSequence([
      {
        day: 1,
        channel: 'email',
        title: 'Day 1: Personalized Cold Email',
        subject: `Mitigating coordination variances at ${p.company}`,
        body: `${salutation}\n\nI was reviewing operations at ${p.company}. I thought we should benchmark your material inventory and site delays.\n\nAt Constrox, we help contractors in ${p.territory} reduce jobsite variance. Given your recent news (${p.news}), keeping drawing indices aligned is key.\n\nDo you have 10 minutes next week?\n\nCheers,\nSDR Agent, Constrox`,
        charCount: 380
      },
      {
        day: 2,
        channel: 'linkedin',
        title: 'Day 2: Connection Request & Value Hook',
        body: `Hi ${p.name}, I see you're scaling operations at ${p.company} as ${p.title}. Would love to join your professional network to keep aligned on modern site management in ${p.territory}. Cheers!`,
        charCount: 185
      },
      {
        day: 4,
        channel: 'email',
        title: 'Day 4: Follow-up #1 (Value & Specific Pain Point)',
        subject: `Quick insight on resolving ${p.painPoints?.[0] || 'site delays'}`,
        body: `${salutation}\n\nHope your week is going great.\n\nSince you manage projects at ${p.company}, I wanted to share a workflow on preventing "${p.painPoints?.[0] || 'double material audits'}". Most Project Managers cut down administrative handovers by 15% through a single live cloud ledger.\n\nLet me know if you would like me to email over the full PDF.\n\nWarmly,\nSDR Coordinator, Constrox`,
        charCount: 390
      },
      {
        day: 6,
        channel: 'call',
        title: 'Day 6: Direct Call Script & SPIN Qualifier',
        body: `“Hi ${p.name}, Alex calling from Constrox. I saw you're expanding operations. We help teams automate site coordination to reduce overruns. What system do you currently use for project tracking?”`,
        charCount: 190
      },
      {
        day: 9,
        channel: 'linkedin',
        title: 'Day 9: InMail Case Study Reference',
        body: `Hi ${p.name}, sent you an email. We just published a case study on a contractor in the ${p.territory} construction sector who cut inventory waste by 8% using our site tracking tools. Would love to send over the parameters. Let me know!`,
        charCount: 220
      },
      {
        day: 12,
        channel: 'email',
        title: 'Day 12: Follow-up #2 (Layout Conversion Offer)',
        subject: `Dynamic site trials for ${p.company}`,
        body: `${salutation}\n\nSince you're managing complex operations, we offer a free layout transition. If you send over a sample blueprint, our engineering team will convert it into a collaborative digital tracker in 4 hours.\n\nIs this something you would be open to trying?\n\nBest,\nSDR Agent`,
        charCount: 310
      },
      {
        day: 15,
        channel: 'email',
        title: 'Day 15: The Break-Up Email',
        subject: `Closing your file at Constrox`,
        body: `${salutation}\n\nSince I haven’t heard back, I'm assuming optimizing site tracking or replacing legacy spreadsheets isn’t a priority at ${p.company} right now.\n\nI’ll close your file on our end. Should anything change in the next couple of months, feel free to ping me directly. Our door is always open.\n\nThanks for your time, ${p.name}.\n\nAll the best,\nSDR Agent, Constrox`,
        charCount: 360
      }
    ]);
  };

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const startEdit = (index: number, tc: OutreachTouchpoint) => {
    setEditingIndex(index);
    setEditBody(tc.body);
    setEditSubject(tc.subject || '');
  };

  const saveEdit = (index: number) => {
    const updated = [...sequence];
    updated[index] = {
      ...updated[index],
      body: editBody,
      subject: updated[index].channel === 'email' ? editSubject : undefined,
      charCount: editBody.length + (editSubject ? editSubject.length : 0)
    };
    setSequence(updated);
    setEditingIndex(null);
  };

  const handleLaunchSequence = (p: Prospect) => {
    // Advance state in CRM to "Contacted" if in "Prospect", increase step, and log to CRM
    const newStage = p.stage === 'Prospect' ? 'Contacted' : p.stage;
    const nextStep = Math.min(7, p.sequenceStep + 1);
    
    const updatedProspect: Prospect = {
      ...p,
      stage: newStage,
      sequenceStatus: 'active',
      sequenceStep: nextStep,
      lastContactDate: new Date().toISOString().split('T')[0],
      lastContactChannel: sequence[p.sequenceStep]?.channel || 'email',
      nextActionLabel: nextStep < 7 ? `Touchpoint ${nextStep + 1} due in 48h` : 'Nurture loop completed'
    };

    onUpdateProspect(updatedProspect);
    onSelectProspect(updatedProspect);

    // Create activity logs
    const activeTouch = sequence[p.sequenceStep] || sequence[0];
    const logVal: ActivityLog = {
      id: 'act_' + Date.now(),
      date: new Date().toISOString(),
      title: `Campaign touch ${p.sequenceStep + 1} launched`,
      description: `Sent personalized ${activeTouch.channel} outreach to ${p.name} targeting: ${activeTouch.title}`,
      type: activeTouch.channel,
      prospectName: p.name,
      companyName: p.company
    };
    onLogActivity(logVal);

    alert(`Outreach Sequence touchpoint ${p.sequenceStep + 1} launched successfully! Prospect state synced to CRM: Stage upgraded to "${newStage}".`);
  };

  return (
    <div className="space-y-6" id="outreach-tab">
      
      {/* Selector and core commands */}
      <div className="bg-white border border-[#E5E5E5] p-5">
        <h2 className="text-sm font-medium uppercase tracking-tight text-[#1A1A1A] mb-1">Multi-Channel Sequence Workspace</h2>
        <p className="text-xs text-[#6B6B6B] mb-4">
          Select an researched builder to map their personalized 7-touch outbound campaign. Outbound copy dynamically references regional construction dialects.
        </p>

        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:w-[350px]">
            <label className="block text-[10px] font-mono text-[#6B6B6B] uppercase mb-1">Sourced Lead Target</label>
            <select
              value={selectedProspect?.id || ''}
              onChange={(e) => {
                const found = prospects.find(p => p.id === e.target.value);
                onSelectProspect(found || null);
              }}
              className="w-full text-xs px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#1A1A1A] focus:outline-none"
              id="outreach-prospect-selector"
            >
              <option value="">-- Choose active prospect --</option>
              {prospects.map(p => (
                <option key={p.id} value={p.id}>
                  {p.company} ({p.name} · {p.territory === 'UK' ? '🇬🇧' : p.territory === 'US' ? '🇺🇸' : '🇦🇺'})
                </option>
              ))}
            </select>
          </div>

          {selectedProspect && (
            <div className="flex items-center gap-2 self-stretch md:self-end">
              <button
                type="button"
                onClick={() => triggerOutreachGeneration(selectedProspect)}
                disabled={loading}
                className="px-4 py-2 border border-[#E5E5E5] hover:border-[#1A1A1A] font-mono text-xs text-[#1A1A1A] transition-all flex items-center gap-1.5"
                id="outreach-refresh-btn"
              >
                {loading ? <RotateCw className="h-3 w-3 animate-spin" /> : null}
                Re-Generate AI Sequence
              </button>

              <button
                type="button"
                onClick={() => handleLaunchSequence(selectedProspect)}
                disabled={loading || sequence.length === 0 || selectedProspect.sequenceStatus === 'dnc'}
                className="px-5 py-2 font-mono text-xs text-white bg-[#1A1A1A] hover:bg-[#333333] transition-all flex items-center gap-1.5 disabled:bg-[#9B9B9B]"
                id="outreach-launch-btn"
              >
                <Send className="h-3.5 w-3.5" />
                Launch Next Touchpoint (Day {sequence[selectedProspect.sequenceStep]?.day || '1'})
              </button>
            </div>
          )}
        </div>

        {selectedProspect?.sequenceStatus === 'dnc' && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-1.5 rounded-none">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <span>This prospect has been marked as Do Not Contact (DNC). Automated sequence launch is locked. Remove DNC status in Sourcing Hub to re-enable.</span>
          </div>
        )}

        {warningMsg && (
          <div className="mt-4 p-2.5 bg-amber-50 border border-amber-200 text-[#B45309] text-[11px] font-mono flex items-center gap-1.5">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{warningMsg}</span>
          </div>
        )}
      </div>

      {loading && (
        <div className="p-12 border border-[#E5E5E5] bg-white text-center text-xs text-[#9B9B9B] space-y-3" id="outreach-loading-card">
          <RotateCw className="h-6 w-6 animate-spin mx-auto text-[#1A1A1A]" />
          <p className="font-mono uppercase tracking-wider text-[#6B6B6B]">Synthesizing personalized sequence copy...</p>
          <p className="text-[11px] text-[#9B9B9B]">Integrating regional accents, trigger news, and localized pain points.</p>
        </div>
      )}

      {/* Touchpoint Card listings */}
      {!loading && sequence.length > 0 && (
        <div className="space-y-4" id="outreach-cards-list">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-2">
            <h3 className="text-xs font-mono uppercase text-[#6B6B6B]">7-Touch Interactive Sequence: {selectedProspect?.company}</h3>
            {selectedProspect && (
              <span className="text-xs font-mono bg-[#EFF6FF] text-[#1D4ED8] px-2 py-0.5 border border-[#1D4ED8]/10">
                Current State: Touchpoint #{selectedProspect.sequenceStep + 1}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4">
            {sequence.map((tc, index) => {
              const Icon = tc.channel === 'email' ? Mail : tc.channel === 'linkedin' ? Linkedin : PhoneCall;
              const isEditing = editingIndex === index;
              const isActiveStep = selectedProspect && selectedProspect.sequenceStep === index;

              return (
                <div 
                  key={index} 
                  className={`bg-white border p-5 space-y-4 rounded-none transition-all ${
                    isActiveStep 
                      ? 'border-[#1A1A1A] ring-1 ring-[#1A1A1A] bg-[#FAFAFA]' 
                      : 'border-[#E5E5E5]'
                  }`}
                  id={`touchpoint-card-${index}`}
                >
                  {/* Card Header metadata */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 bg-[#1A1A1A] text-white flex items-center justify-center rounded-none font-mono text-xs select-none">
                        D{tc.day}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#1A1A1A] flex items-center gap-1.5">
                          <span>{tc.title}</span>
                          {isActiveStep && <span className="bg-[#16A34A] text-white text-[9px] font-mono px-1">Active Target Step</span>}
                        </div>
                        <div className="text-[10px] font-mono text-[#9B9B9B] flex items-center gap-1 mt-0.5">
                          <Icon className="h-3 w-3" />
                          <span className="uppercase">{tc.channel} Channel</span>
                          <span>·</span>
                          <span>{tc.charCount} characters</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <button
                          type="button"
                          onClick={() => saveEdit(index)}
                          className="px-2.5 py-1 text-[11px] font-mono border border-emerald-500 bg-emerald-50 hover:bg-white text-emerald-600 transition-all flex items-center gap-1 rounded-none"
                          id={`save-btn-${index}`}
                        >
                          <Save className="h-3 w-3" /> Save
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startEdit(index, tc)}
                          className="px-2.5 py-1 text-[11px] font-mono border border-[#E5E5E5] hover:border-[#1A1A1A] hover:bg-white text-[#6B6B6B] transition-all flex items-center gap-1 rounded-none font-medium"
                          id={`edit-btn-${index}`}
                        >
                          <Edit2 className="h-3 w-3" /> Edit
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => copyToClipboard(tc.channel === 'email' ? `Subject: ${tc.subject}\n\n${tc.body}` : tc.body, index)}
                        className="px-2.5 py-1 text-[11px] font-mono border border-[#E5E5E5] hover:border-[#1A1A1A] hover:bg-white text-[#6B6B6B] transition-all flex items-center gap-1 rounded-none font-medium"
                        id={`copy-btn-${index}`}
                      >
                        {copiedId === index ? <Check className="h-3 w-3 text-[#16A34A]" /> : <Copy className="h-3 w-3" />}
                        {copiedId === index ? "Copied" : "Copy text"}
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="space-y-3 font-sans text-xs text-[#1A1A1A]">
                    {tc.channel === 'email' && (
                      <div className="space-y-1">
                        <label className="block text-[10px] font-mono text-[#9B9B9B] uppercase leading-none">Subject Line</label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editSubject}
                            onChange={(e) => setEditSubject(e.target.value)}
                            className="w-full text-xs font-sans px-3 py-1.5 border border-[#E5E5E5] focus:outline-none focus:border-[#1a1a1a]"
                          />
                        ) : (
                          <div className="font-medium text-[#1a1a1a] bg-[#F9F9F8] p-2 border border-[#E5E5E5] select-all">
                            {tc.subject}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-[#9B9B9B] uppercase leading-none">Message Body / Call dialogue</label>
                      {isEditing ? (
                        <textarea
                          rows={6}
                          value={editBody}
                          onChange={(e) => setEditBody(e.target.value)}
                          className="w-full text-xs font-mono p-3 border border-[#E5E5E5] focus:outline-none focus:border-[#1a1a1a]"
                        />
                      ) : (
                        <pre className="whitespace-pre-wrap font-sans text-xs bg-[#FAFAFA] border border-[#E5E5E5] p-3 text-justify select-all leading-relaxed max-h-[300px] overflow-y-auto">
                          {tc.body}
                        </pre>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!selectedProspect && !loading && (
        <div className="bg-white border border-[#E5E5E5] p-12 text-center text-xs text-[#9B9B9B] font-mono rounded-none" id="outreach-empty">
           Please select a researched construction prospect from the selector dropdown to generate their tailor-made 7-touch sequences.
        </div>
      )}
    </div>
  );
}
