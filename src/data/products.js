/**
 * Studio Stack — Product Catalog
 * Organised by roadmap phase.
 */

// ─── Phase 1: Individual Templates (Layer 3) ───────────────────────────────

export const templates = [
  {
    id: 'client-proposal',
    slug: 'client-proposal-template',
    name: 'Client Proposal Template',
    tagline: 'Win more projects with a proposal that looks as good as your work.',
    description:
      'A fully customisable proposal template covering scope, timeline, pricing, and terms. Includes a cover page, executive summary, deliverables breakdown, and payment schedule. Available in Canva and Adobe InDesign.',
    price: 35,
    phase: 1,
    category: 'client-management',
    tags: ['Proposal', 'Client', 'New Project'],
    formats: ['Canva', 'Adobe InDesign'],
    includes: [
      '10-page proposal document',
      'Customisable pricing table',
      'Contract terms boilerplate',
      'PDF guide: how to write a winning proposal',
      'Lifetime updates',
    ],
    badge: 'Bestseller',
    emoji: '📋',
  },
  {
    id: 'portfolio-presentation',
    slug: 'portfolio-presentation-template',
    name: 'Portfolio Presentation',
    tagline: 'Present your work in a way that commands premium rates.',
    description:
      'A polished, minimal presentation template for showcasing creative work to clients and agencies. Features case study layouts, full-bleed image slides, and a contact closer. Available in Canva and Google Slides.',
    price: 35,
    phase: 1,
    category: 'business-development',
    tags: ['Portfolio', 'Presentations', 'Client'],
    formats: ['Canva', 'Google Slides'],
    includes: [
      '24-slide deck template',
      '6 case study layouts',
      'Stats and results slides',
      'About me & services section',
      'PDF guide: how to structure your portfolio',
      'Lifetime updates',
    ],
    badge: null,
    emoji: '🎨',
  },
  {
    id: 'invoice-template',
    slug: 'invoice-template',
    name: 'Invoice Template',
    tagline: 'Get paid faster with a professional invoice that means business.',
    description:
      'A clean, professional invoice template that makes late payments harder to ignore. Includes tax rows, payment terms, and a late fee clause. Works for hourly, project, and retainer billing.',
    price: 25,
    phase: 1,
    category: 'finance',
    tags: ['Invoice', 'Finance', 'Admin'],
    formats: ['Canva', 'Google Docs', 'Microsoft Word'],
    includes: [
      'Invoice template (hourly + project + retainer variants)',
      'Payment terms language',
      'Late fee clause text',
      'Tax row configuration',
      'PDF guide: how to set payment terms',
      'Lifetime updates',
    ],
    badge: null,
    emoji: '💰',
  },
  // ─── Phase 2 additions ────────────────────────────────────────────────────
  {
    id: 'client-onboarding',
    slug: 'client-onboarding-kit',
    name: 'Client Onboarding Kit',
    tagline: 'Set expectations from day one and protect yourself from scope creep.',
    description:
      'Everything you need to kick off a new client project professionally. Includes a welcome email template, onboarding questionnaire, and project kick-off document.',
    price: 40,
    phase: 2,
    category: 'client-management',
    tags: ['Onboarding', 'Client', 'Process'],
    formats: ['Notion', 'Google Docs'],
    includes: [
      'Welcome email sequence (3 emails)',
      'Client onboarding questionnaire',
      'Project brief template',
      'Scope confirmation document',
      'PDF guide: onboarding best practices',
      'Lifetime updates',
    ],
    badge: 'New',
    emoji: '🤝',
  },
  {
    id: 'brand-guidelines',
    slug: 'brand-guidelines-template',
    name: 'Brand Guidelines Template',
    tagline: 'Deliver brand guides that clients actually use.',
    description:
      'A comprehensive brand guidelines template covering logo usage, colour palette, typography, tone of voice, and do/don\'t examples. Deliver client brand guides in hours, not days.',
    price: 45,
    phase: 2,
    category: 'deliverables',
    tags: ['Brand', 'Design', 'Deliverable'],
    formats: ['Canva', 'Adobe InDesign'],
    includes: [
      '40-page brand guidelines document',
      'Logo usage rules section',
      'Colour palette page',
      'Typography hierarchy layout',
      'Tone of voice worksheets',
      'Do/Don\'t example spreads',
      'PDF guide: how to present brand guidelines',
      'Lifetime updates',
    ],
    badge: null,
    emoji: '🎯',
  },
  {
    id: 'project-brief',
    slug: 'project-brief-template',
    name: 'Project Brief Template',
    tagline: 'Start every project with absolute clarity.',
    description:
      'A structured project brief that captures goals, audience, deliverables, timeline, budget, and success metrics. Stop relying on scattered emails—get it all in one document.',
    price: 25,
    phase: 2,
    category: 'client-management',
    tags: ['Brief', 'Planning', 'Client'],
    formats: ['Notion', 'Google Docs'],
    includes: [
      'Project brief template',
      'Goals & success metrics section',
      'Deliverables checklist',
      'Timeline worksheet',
      'PDF guide: how to run a kick-off call',
      'Lifetime updates',
    ],
    badge: null,
    emoji: '📝',
  },
  {
    id: 'social-media-strategy',
    slug: 'social-media-strategy-template',
    name: 'Social Media Strategy Template',
    tagline: 'Give clients a social strategy they can actually execute.',
    description:
      'A plug-and-play social media strategy template covering platform selection, content pillars, posting cadence, and 30-day content calendar. Positions you as a strategic thinker.',
    price: 40,
    phase: 2,
    category: 'strategy',
    tags: ['Social Media', 'Strategy', 'Content'],
    formats: ['Notion', 'Google Slides'],
    includes: [
      'Strategy overview document',
      'Platform audit worksheet',
      'Content pillar framework',
      '30-day content calendar',
      'KPI tracking table',
      'PDF guide: pricing social media strategy',
      'Lifetime updates',
    ],
    badge: null,
    emoji: '📱',
  },
  {
    id: 'offboarding-checklist',
    slug: 'offboarding-checklist',
    name: 'Client Offboarding Checklist',
    tagline: 'End every project on a high note and generate referrals.',
    description:
      'A structured offboarding checklist covering final deliverables, asset handover, testimonial requests, and referral asks. Turn project endings into your best business development tool.',
    price: 20,
    phase: 2,
    category: 'client-management',
    tags: ['Offboarding', 'Client', 'Process'],
    formats: ['Notion', 'Google Docs'],
    includes: [
      'Offboarding checklist (20-step process)',
      'Final handover email template',
      'Testimonial request email (3 variants)',
      'Referral ask script',
      'PDF guide: how to ask for referrals',
      'Lifetime updates',
    ],
    badge: null,
    emoji: '✅',
  },
  {
    id: 'pricing-guide',
    slug: 'pricing-guide-template',
    name: 'Services & Pricing Guide',
    tagline: 'Stop underselling yourself. Present your services with confidence.',
    description:
      'A professional services and pricing guide to send to warm leads. Covers your packages, process overview, and FAQs. Makes price conversations easier before they start.',
    price: 35,
    phase: 2,
    category: 'business-development',
    tags: ['Pricing', 'Services', 'Business Development'],
    formats: ['Canva', 'Adobe InDesign'],
    includes: [
      '16-page pricing guide template',
      'Services overview section',
      '3-tier package layout',
      'Process walkthrough pages',
      'FAQ section',
      'PDF guide: how to price your services',
      'Lifetime updates',
    ],
    badge: null,
    emoji: '💼',
  },
  {
    id: 'feedback-request',
    slug: 'client-feedback-template',
    name: 'Client Feedback Request Kit',
    tagline: 'Get better feedback, faster revisions, and happier clients.',
    description:
      'A structured feedback template that guides clients to give actionable, specific feedback instead of vague comments. Includes a presentation deck for feedback sessions.',
    price: 25,
    phase: 2,
    category: 'client-management',
    tags: ['Feedback', 'Revisions', 'Client'],
    formats: ['Notion', 'Google Docs'],
    includes: [
      'Feedback request form template',
      'Revision round tracker',
      'Feedback presentation template',
      'Out-of-scope email templates',
      'PDF guide: how to manage revisions',
      'Lifetime updates',
    ],
    badge: null,
    emoji: '🔄',
  },
]

// ─── Phase 2: Template Bundles (Layer 4) ──────────────────────────────────

export const bundles = [
  {
    id: 'starter-bundle',
    slug: 'starter-bundle',
    name: 'Starter Bundle',
    tagline: 'Everything a new freelancer needs to look professional from day one.',
    description:
      'The three most essential templates for any creative freelancer. Get your client process sorted before you land your first project.',
    price: 69,
    originalPrice: 95,
    savings: '27%',
    phase: 2,
    badge: 'Most Popular',
    templateIds: ['client-proposal', 'invoice-template', 'client-onboarding'],
    bonuses: ['Quick-start guide: your first 30 days freelancing'],
    emoji: '🚀',
  },
  {
    id: 'professional-bundle',
    slug: 'professional-bundle',
    name: 'Professional Bundle',
    tagline: 'The complete client lifecycle — from first contact to final invoice.',
    description:
      'Eight templates covering every stage of the client journey. Stop making things up as you go — run a consistent, professional process every time.',
    price: 149,
    originalPrice: 225,
    savings: '34%',
    phase: 2,
    badge: 'Best Value',
    templateIds: [
      'client-proposal',
      'invoice-template',
      'client-onboarding',
      'project-brief',
      'feedback-request',
      'offboarding-checklist',
      'brand-guidelines',
      'pricing-guide',
    ],
    bonuses: [
      'Freelance SOP workbook',
      'Email script library (15 templates)',
      'Pricing calculator spreadsheet',
    ],
    emoji: '⚡',
  },
  {
    id: 'complete-bundle',
    slug: 'complete-bundle',
    name: 'Complete Bundle',
    tagline: 'Every template in the Studio Stack library, plus exclusive bonuses.',
    description:
      'The full Studio Stack template library — all 10 templates plus exclusive bonus resources not available anywhere else. One purchase, complete creative business infrastructure.',
    price: 199,
    originalPrice: 345,
    savings: '42%',
    phase: 2,
    badge: 'Complete Library',
    templateIds: templates.map((t) => t.id),
    bonuses: [
      'Freelance SOP workbook',
      'Email script library (15 templates)',
      'Pricing calculator spreadsheet',
      'Client acquisition playbook',
      'Rate-setting worksheet',
      'Lifetime access to all future templates',
    ],
    emoji: '🏆',
  },
]

// ─── Phase 2: Educational Workbook (Layer 5) ──────────────────────────────

export const workbook = {
  id: 'creative-business-workbook',
  slug: 'build-your-creative-business',
  name: 'Build Your Creative Business',
  subtitle: 'A 21-Day Workbook',
  tagline:
    'Go from scattered freelancer to structured, profitable creative business — in 21 days.',
  description:
    'A comprehensive, action-first workbook that walks you through building a creative business from scratch. 160 pages. 21 days. Zero fluff.',
  price: 29,
  originalPrice: null,
  phase: 2,
  emoji: '📖',
  weeks: [
    {
      week: 1,
      title: 'Foundations',
      days: [
        'Day 1 — Define your niche and ideal client',
        'Day 2 — Name your business and craft your positioning',
        'Day 3 — Build your brand identity system',
        'Day 4 — Set up your digital presence',
        'Day 5 — Write your first bio and about page',
        'Day 6 — Audit your existing work for portfolio material',
        'Day 7 — Week 1 review + goal setting',
      ],
    },
    {
      week: 2,
      title: 'Systems',
      days: [
        'Day 8 — Design your service packages',
        'Day 9 — Price your services confidently',
        'Day 10 — Build your client process from proposal to offboarding',
        'Day 11 — Set up your admin and finance systems',
        'Day 12 — Create your contracts and legal documents',
        'Day 13 — Write your email templates and SOPs',
        'Day 14 — Week 2 review + systems audit',
      ],
    },
    {
      week: 3,
      title: 'Growth',
      days: [
        'Day 15 — Define your content strategy',
        'Day 16 — Plan your first 30 days of content',
        'Day 17 — Set up your newsletter and first issue',
        'Day 18 — Build your referral and network strategy',
        'Day 19 — Create your lead generation system',
        'Day 20 — Map your 90-day growth plan',
        'Day 21 — Launch day checklist and celebration',
      ],
    },
  ],
  includes: [
    '160-page printable PDF workbook',
    '21 daily action modules with exercises',
    'Worksheets for every chapter',
    'Templates referenced throughout (linked)',
    'Resource list and recommended tools',
    'Private reader community access',
  ],
}

// ─── Phase 3: Flagship OS (Layer 6) ────────────────────────────────────────

export const os = {
  id: 'creative-os',
  slug: 'creative-os',
  name: 'Creative OS',
  subtitle: 'The Complete Business Operating System for Creative Professionals',
  tagline:
    'Stop running your business in your head. One Notion workspace to plan, manage, and grow everything.',
  description:
    'Creative OS is a comprehensive Notion workspace designed from the ground up for creative freelancers and studios. It replaces the chaos of scattered docs, spreadsheets, and sticky notes with a single, connected system.',
  price: 249,
  launchPrice: 149,
  phase: 3,
  emoji: '🧠',
  modules: [
    {
      name: 'Daily Planning System',
      description:
        'Task management, weekly reviews, goal tracking, and a daily dashboard to start every day with clarity.',
      icon: '📅',
    },
    {
      name: 'Client Pipeline',
      description:
        'Lead tracking, proposal management, and project status boards. Never lose track of where a client is in your process.',
      icon: '🔀',
    },
    {
      name: 'Client Process Engine',
      description:
        'Onboarding flows, feedback loops, deliverable tracking, and offboarding — the full client lifecycle, systemised.',
      icon: '⚙️',
    },
    {
      name: 'Financial Dashboard',
      description:
        'Invoice tracking, revenue goals, expense logging, and a real-time view of your business finances.',
      icon: '📊',
    },
    {
      name: 'Content Calendar',
      description:
        'Social media planning, newsletter scheduling, content ideas database, and a repurposing workflow.',
      icon: '📆',
    },
    {
      name: 'Resource Library',
      description:
        'All Studio Stack templates pre-loaded and organised for instant use — no more digging through downloads.',
      icon: '📚',
    },
    {
      name: 'Knowledge Base',
      description:
        'SOPs, pricing guides, email scripts, FAQ responses, and your personal business playbook.',
      icon: '🗄️',
    },
  ],
  includes: [
    'Complete Notion workspace (7 modules)',
    'All Studio Stack templates pre-loaded',
    '30-minute setup walkthrough video',
    'Weekly Notion update log',
    'Private Creative OS community (Discord)',
    '14-day satisfaction guarantee',
    'Lifetime updates and new module drops',
  ],
  guarantee: '14-day money-back guarantee — no questions asked.',
}

// ─── Lead Magnet (Layer 2) ─────────────────────────────────────────────────

export const leadMagnet = {
  id: 'client-process-cheat-sheet',
  name: 'The Client Process Cheat Sheet',
  tagline:
    'A 1-page visual guide to the complete client lifecycle — from first contact to final invoice.',
  description:
    'Download the free cheat sheet used by 2,000+ creative professionals to structure their client process. Covers every touchpoint from lead enquiry to project offboarding.',
  emoji: '🗺️',
}

// ─── Testimonials ──────────────────────────────────────────────────────────

export const testimonials = [
  {
    id: 1,
    quote:
      'The proposal template alone paid for the entire bundle on my next project. I won a $8,000 engagement I\'m sure I would have lost with my old Word doc.',
    name: 'Maya R.',
    role: 'Brand Designer',
    location: 'Sydney',
  },
  {
    id: 2,
    quote:
      'I used to wing every client project differently. Studio Stack gave me a process I actually follow. My clients notice the difference and so do my rates.',
    name: 'James K.',
    role: 'Freelance Copywriter',
    location: 'London',
  },
  {
    id: 3,
    quote:
      'The newsletter is the best thing in my inbox every week. Honest, useful, no BS. Bought the bundle after reading it for 3 weeks.',
    name: 'Sofia M.',
    role: 'UX Designer',
    location: 'Toronto',
  },
  {
    id: 4,
    quote:
      'Finally — a workbook that doesn\'t feel like it was written by someone who\'s never actually freelanced. 21 days and I completely restructured my business.',
    name: 'Tom H.',
    role: 'Motion Designer',
    location: 'Melbourne',
  },
  {
    id: 5,
    quote:
      'The Creative OS has replaced five different tools I was paying for. My whole business lives in one place now.',
    name: 'Priya N.',
    role: 'Creative Director',
    location: 'Singapore',
  },
  {
    id: 6,
    quote:
      'Went from charging $1,200 to $4,500 per project in six months. The pricing guide and proposal template were the turning point.',
    name: 'Leo B.',
    role: 'Graphic Designer',
    location: 'Amsterdam',
  },
]
