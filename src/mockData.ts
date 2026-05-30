/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Prospect, ActivityLog } from "./types";

export const INITIAL_PROSPECTS: Prospect[] = [
  {
    id: "p1",
    name: "Edward Collins",
    title: "Director of Construction Operations",
    company: "Prestige Homes Ltd",
    industry: "Residential Property Development",
    size: 140,
    revenue: 22000000,
    email: "e.collins@prestigehomes.co.uk",
    linkedin: "https://linkedin.com/in/edward-collins-prestige",
    territory: "UK",
    news: "Recently won a £12M green housing development project in Bristol.",
    painPoints: [
      "Heavy reliance on legacy excel sheets for material tracking.",
      "Delays in communication between Birmingham headquarters and Bristol sites."
    ],
    score: 8,
    scoreBreakdown: {
      companyFit: 3,
      intentSignals: 3,
      engagementPotential: 2
    },
    stage: "Contacted",
    dealValue: 24000,
    lastContactDate: "2026-05-28",
    lastContactChannel: "email",
    nextActionDate: "2026-06-01",
    nextActionLabel: "Follow-up email #1 (Day 4)",
    daysInStage: 2,
    notes: "Emailed Edward with personalized Bristol green development reference. He hasn't clicked yet but fit points are extremely high.",
    callTranscripts: [],
    invoiceNumber: null,
    invoicePaid: false,
    sequenceStatus: "active",
    sequenceStep: 1
  },
  {
    id: "p2",
    name: "Sarah Jenkins",
    title: "Head of Procurement & Materials",
    company: "Apex Commercial Builders",
    industry: "Commercial Infrastructure",
    size: 280,
    revenue: 45000000,
    email: "sjenkins@apexbuilders.com",
    linkedin: "https://linkedin.com/in/sarah-jenkins-apex",
    territory: "US",
    news: "Expanding state-wide operations into North Carolina; hiring 15 heavy ops officers.",
    painPoints: [
      "Outdated on-site material coordination software resulting in 8% order waste.",
      "Vague pricing models which do not match project estimates."
    ],
    score: 9,
    scoreBreakdown: {
      companyFit: 4,
      intentSignals: 3,
      engagementPotential: 2
    },
    stage: "Qualified",
    dealValue: 38000,
    lastContactDate: "2026-05-26",
    lastContactChannel: "call",
    nextActionDate: "2026-05-31",
    nextActionLabel: "Schedule core demonstration",
    daysInStage: 4,
    notes: "Conducted initial discovery call. Walked through the SPIN framework. Sarah is frustrated with material variance. Deal size upgraded.",
    callTranscripts: [
      {
        date: "2026-05-26T14:30:00Z",
        speaker: "Agent",
        text: "Hi Sarah, my name is Alex from Constrox. I saw you're expanding operations to North Carolina. What are your biggest project coordination headaches during site scaling?"
      },
      {
        date: "2026-05-26T14:31:00Z",
        speaker: "Prospect",
        text: "Honestly, we are currently losing thousands due to double-ordering. Teams on-site are using an old system that doesn't sync with HQ in Dallas."
      }
    ],
    invoiceNumber: null,
    invoicePaid: false,
    sequenceStatus: "active",
    sequenceStep: 3
  },
  {
    id: "p3",
    name: "Marcus Gidley",
    title: "Project Delivery Team Lead",
    company: "Vertex Construction Group",
    industry: "Industrial Warehousing",
    size: 75,
    revenue: 12000000,
    email: "m.gidley@vertexgroup.com.au",
    linkedin: "https://linkedin.com/in/marcus-gidley-vertex",
    territory: "AU",
    news: "Struggling with labor supply issues on regional Australian highway hubs.",
    painPoints: [
      "Safety auditing lags due to lack of a unified digital safety ledger.",
      "High variance between bid plans and actual handoffs."
    ],
    score: 6,
    scoreBreakdown: {
      companyFit: 3,
      intentSignals: 1,
      engagementPotential: 2
    },
    stage: "Prospect",
    dealValue: 12000,
    lastContactDate: null,
    lastContactChannel: null,
    nextActionDate: "2026-06-01",
    nextActionLabel: "Send cold outreach email (Day 1)",
    daysInStage: 8, // Stuck >7 days!
    notes: "Added to target nurture list. High fit but intent score is light because they are currently reviewing their budget limits.",
    callTranscripts: [],
    invoiceNumber: null,
    invoicePaid: false,
    sequenceStatus: "not_started",
    sequenceStep: 0
  },
  {
    id: "p4",
    name: "Alistair Finch",
    title: "Chief Operating Officer",
    company: "London Thameside Devs",
    industry: "Urban Redevelopment & Engineering",
    size: 210,
    revenue: 31000000,
    email: "afinch@thamesidedevs.co.uk",
    linkedin: "https://linkedin.com/in/alistair-finch-thameside",
    territory: "UK",
    news: "Relocating central operations to Southwark. Transitioning project managers to digitize document control.",
    painPoints: [
      "Massive lag in sub-contractor invoice approvals.",
      "Inability to verify drawing revisions dynamically on-site."
    ],
    score: 10,
    scoreBreakdown: {
      companyFit: 4,
      intentSignals: 3,
      engagementPotential: 3
    },
    stage: "Demo Scheduled",
    dealValue: 45000,
    lastContactDate: "2026-05-29",
    lastContactChannel: "email",
    nextActionDate: "2026-06-02",
    nextActionLabel: "Deliver custom blueprint migration demo",
    daysInStage: 2,
    notes: "Alistair rescheduled our call but remains highly committed. He wants his lead site engineers to attend.",
    callTranscripts: [],
    invoiceNumber: null,
    invoicePaid: false,
    sequenceStatus: "completed",
    sequenceStep: 7
  },
  {
    id: "p5",
    name: "Gavin Roy",
    title: "Head of Project Delivery",
    company: "Texas Frontier Roads",
    industry: "Heavy Highway & Infrastructure",
    size: 450,
    revenue: 85000000,
    email: "gavin.roy@texfrontroads.com",
    linkedin: "https://linkedin.com/in/gavin-roy-texfront",
    territory: "US",
    news: "Sourced a massive US federal highway subcontract. Hiring heavily for project coordinators.",
    painPoints: [
      "Unable to coordinate daily safety briefings across 12 simultaneous highway zones.",
      "Old desktop-bound estimating software causes on-site data friction."
    ],
    score: 9,
    scoreBreakdown: {
      companyFit: 4,
      intentSignals: 3,
      engagementPotential: 2
    },
    stage: "Proposal Sent",
    dealValue: 75000,
    lastContactDate: "2026-05-27",
    lastContactChannel: "email",
    nextActionDate: "2026-06-03",
    nextActionLabel: "Negotiation meeting regarding multi-seat terms",
    daysInStage: 3,
    notes: "Sent proposal of $75,000 for unlimited seats. Subcontract news is our key leverage point.",
    callTranscripts: [],
    invoiceNumber: null,
    invoicePaid: false,
    sequenceStatus: "completed",
    sequenceStep: 7
  },
  {
    id: "p6",
    name: "Megan Carter",
    title: "General Manager",
    company: "West Coast EcoBuilds",
    industry: "Green Commercial Contracting",
    size: 110,
    revenue: 18000000,
    email: "mcarter@wcecobuilds.com",
    linkedin: "https://linkedin.com/in/megan-carter-ecobuilds",
    territory: "US",
    news: "Committed to 100% zero-emissions logistics materials tracker software by end of year.",
    painPoints: [
      "No telemetry to report supply-chain carbon profiles to regional boards.",
      "Project delay variance of 14% on complex structures."
    ],
    score: 8,
    scoreBreakdown: {
      companyFit: 3,
      intentSignals: 3,
      engagementPotential: 2
    },
    stage: "Negotiation",
    dealValue: 28000,
    lastContactDate: "2026-05-28",
    lastContactChannel: "call",
    nextActionDate: "2026-06-01",
    nextActionLabel: "Final contract signature session",
    daysInStage: 9, // Stuck >7 days!
    notes: "Megan is happy with the $28,000 yearly contract but needs approval from the senior sustainability panel.",
    callTranscripts: [],
    invoiceNumber: null,
    invoicePaid: false,
    sequenceStatus: "completed",
    sequenceStep: 7
  },
  {
    id: "p7",
    name: "Lachlan Ross",
    title: "Group General Manager",
    company: "Sydney Skyways Contractors",
    industry: "Commercial Skyscrapers & Core Structs",
    size: 320,
    revenue: 78000000,
    email: "lross@sydskys.com.au",
    linkedin: "https://linkedin.com/in/lachlan-ross-skyways",
    territory: "AU",
    news: "Successfully completed construction on the circular tower. Transitioning onto next-phase project launches.",
    painPoints: [
      "Needed instant subcontractor document sign-off in high-wind conditions."
    ],
    score: 8,
    scoreBreakdown: {
      companyFit: 4,
      intentSignals: 2,
      engagementPotential: 2
    },
    stage: "Closed Won",
    dealValue: 32000,
    lastContactDate: "2026-05-25",
    lastContactChannel: "email",
    nextActionDate: null,
    nextActionLabel: "Onboarding kicks off",
    daysInStage: 5,
    notes: "Deal closed! Invoice issued and officially marked as paid. Issued license codes directly to their IT division.",
    callTranscripts: [],
    invoiceNumber: "INV-2026-8902",
    invoicePaid: true,
    sequenceStatus: "completed",
    sequenceStep: 7
  },
  {
    id: "p8",
    name: "Derek Miller",
    title: "Regional Contracting Lead",
    company: "Midwest Logistics Centers",
    industry: "Industrial Warehousing",
    size: 400,
    revenue: 90000000,
    email: "dmiller@midwestlogistics.com",
    linkedin: "https://linkedin.com/in/derek-miller-midwest",
    territory: "US",
    news: "Suffering massive supply chain setbacks; halting peripheral soft construction software audits.",
    painPoints: [
      "Lacking local tech alignment teams."
    ],
    score: 5,
    scoreBreakdown: {
      companyFit: 4,
      intentSignals: 1,
      engagementPotential: 0
    },
    stage: "Closed Lost",
    dealValue: 48000,
    lastContactDate: "2026-05-18",
    lastContactChannel: "call",
    nextActionDate: null,
    nextActionLabel: "Nurture list re-audit",
    daysInStage: 12,
    notes: "Closed Lost. Derek stated they are currently operating in a freeze mode and cannot approve any new systems.",
    callTranscripts: [],
    invoiceNumber: null,
    invoicePaid: false,
    sequenceStatus: "dnc",
    sequenceStep: 7
  }
];

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: "act1",
    date: "2026-05-30T14:40:00Z",
    title: "New Lead Created",
    description: "Added prestige Homes Ltd to UK targeted research pool",
    type: "system",
    prospectName: "Edward Collins",
    companyName: "Prestige Homes Ltd"
  },
  {
    id: "act2",
    date: "2026-05-29T11:05:00Z",
    title: "Email Touchpoint Scheduled",
    description: "Personalized cold email Day 1 sent successfully",
    type: "email",
    prospectName: "Edward Collins",
    companyName: "Prestige Homes Ltd"
  },
  {
    id: "act3",
    date: "2026-05-28T16:15:00Z",
    title: "Deal Moved to Negotiation",
    description: "Contract values finalized and advanced to final approvals",
    type: "deal",
    prospectName: "Megan Carter",
    companyName: "West Coast EcoBuilds"
  },
  {
    id: "act4",
    date: "2026-05-27T09:30:00Z",
    title: "Discovery Call Logged",
    description: "Conducted live qualification using SPIN framework",
    type: "call",
    prospectName: "Sarah Jenkins",
    companyName: "Apex Commercial Builders"
  }
];
