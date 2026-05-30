/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ScoreBreakdown {
  companyFit: number;       // max 4
  intentSignals: number;    // max 3
  engagementPotential: number; // max 3
}

export type PipelineStage = 
  | 'Prospect' 
  | 'Contacted' 
  | 'Qualified' 
  | 'Demo Scheduled' 
  | 'Proposal Sent' 
  | 'Negotiation' 
  | 'Closed Won' 
  | 'Closed Lost';

export interface CallUtterance {
  date: string;
  speaker: 'Agent' | 'Prospect' | 'System';
  text: string;
}

export interface Prospect {
  id: string;
  name: string; // Contact name (Decision maker)
  title: string; // Job title
  company: string;
  industry: string;
  size: number; // employee count
  revenue: number; // estimated annual USD
  email: string;
  linkedin: string;
  territory: 'UK' | 'US' | 'AU';
  news: string; // Trigger events
  painPoints: string[];
  score: number; // 1-10
  scoreBreakdown: ScoreBreakdown;
  stage: PipelineStage;
  dealValue: number; // estimated USD
  lastContactDate: string | null;
  lastContactChannel: string | null;
  nextActionDate: string | null;
  nextActionLabel: string | null;
  daysInStage: number;
  notes: string;
  callTranscripts: CallUtterance[];
  invoiceNumber: string | null;
  invoicePaid: boolean;
  sequenceStatus: 'not_started' | 'active' | 'completed' | 'dnc';
  sequenceStep: number; // Current sequence touchpoint (1-7)
}

export interface ActivityLog {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'email' | 'call' | 'linkedin' | 'system' | 'deal';
  prospectName: string;
  companyName: string;
}

export interface AppSettings {
  elevenLabsApiKey: string;
  gmailConnected: boolean;
  calendarConnected: boolean;
  webhookUrl: string;
  territories: ('UK' | 'US' | 'AU')[];
  commissionRate: number; // e.g. 0.07 to 0.13
  gdprMode: boolean;
  canSpamMode: boolean;
  monthlyTarget: number;
  initialized: boolean;
}

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
}

export interface OutreachTouchpoint {
  day: number;
  channel: 'email' | 'linkedin' | 'call';
  title: string;
  subject?: string;
  body: string;
  charCount: number;
}
