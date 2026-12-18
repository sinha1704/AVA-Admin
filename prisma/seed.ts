import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const SOLUTIONS = [
  // Pillar 1: Agentic AI & Voice (7)
  {
    number: 1,
    slug: 'autonomous-ai-voice-receptionists',
    title: '24/7 Autonomous AI Voice Receptionists',
    pillar: 'p1',
    pillarLabel: '01. Agentic AI & Voice',
    category: 'Agentic Voice',
    deploymentWindow: '7–10 Days',
    description: 'Natural, interruption-aware voice agents handling inbound triage, outbound qualification, and instant calendar booking across global time zones.',
    stack: 'Vapi, Retell AI, Twilio SIP, Deepgram Nova-2, ElevenLabs Turbo',
  },
  {
    number: 2,
    slug: 'outbound-ai-sales-sdr-calling-engines',
    title: 'Outbound AI Sales & SDR Calling Engines',
    pillar: 'p1',
    pillarLabel: '01. Agentic AI & Voice',
    category: 'Outbound SDR',
    deploymentWindow: '10–14 Days',
    description: 'High-concurrency outbound AI SDRs with real-time CRM sync, objection handling, and automated DNC/TCPA compliance.',
    stack: 'Retell Outbound, HubSpot/Salesforce Sync, DNC/TCPA Compliance Engine',
  },
  {
    number: 3,
    slug: 'official-whatsapp-business-api-concierges',
    title: 'Official WhatsApp Business API Concierges',
    pillar: 'p1',
    pillarLabel: '01. Agentic AI & Voice',
    category: 'Conversational',
    deploymentWindow: '7–12 Days',
    description: 'End-to-end WhatsApp Flows for enterprise customer onboarding, payment collection, and automated order/support triage.',
    stack: 'Meta Cloud API, WhatsApp Flows, Stripe/Razorpay, Zoho/HubSpot',
  },
  {
    number: 4,
    slug: 'multi-agent-cognitive-workflow-orchestration',
    title: 'Multi-Agent Cognitive Workflow Orchestration',
    pillar: 'p1',
    pillarLabel: '01. Agentic AI & Voice',
    category: 'Orchestration',
    deploymentWindow: '2–3 Weeks',
    description: 'Connect WhatsApp Business API, CRM, ERP, and Vision OCR pipelines into self-healing agent swarms that eliminate manual back-office bottlenecks.',
    stack: 'LangGraph, Model Context Protocol (MCP), n8n Enterprise, Python',
  },
  {
    number: 5,
    slug: 'omnichannel-ai-support-ticket-resolution',
    title: 'Omnichannel AI Support & Ticket Resolution',
    pillar: 'p1',
    pillarLabel: '01. Agentic AI & Voice',
    category: 'Support AI',
    deploymentWindow: '10–14 Days',
    description: 'Autonomous Tier-1 & Tier-2 ticket resolution with 84% containment rate and seamless human-in-the-loop escalation.',
    stack: 'Zendesk/Intercom AI, Omnichannel Router, Human-in-the-Loop SLA',
  },
  {
    number: 6,
    slug: 'ai-real-estate-healthcare-intake-systems',
    title: 'AI Real Estate & Healthcare Intake Systems',
    pillar: 'p1',
    pillarLabel: '01. Agentic AI & Voice',
    category: 'Vertical AI',
    deploymentWindow: '2 Weeks',
    description: 'HIPAA-compliant clinic appointment triage and luxury real estate concierge systems with direct EHR and PropertyFinder/Bayut CRM hooks.',
    stack: 'HIPAA BAA Voice Stack, PropertyFinder/Bayut CRM Sync, EHR Hooks',
  },
  {
    number: 7,
    slug: 'interactive-ai-video-digital-twin-avatars',
    title: 'Interactive AI Video & Digital Twin Avatars',
    pillar: 'p1',
    pillarLabel: '01. Agentic AI & Voice',
    category: 'Digital Twins',
    deploymentWindow: '2–3 Weeks',
    description: 'Real-time WebRTC multilingual digital twin avatars for executive briefings, onboarding, and interactive enterprise kiosks.',
    stack: 'LivePortrait/HeyGen Enterprise API, Multilingual Lip-Sync, WebRTC',
  },
  // Pillar 2: Sovereign LLMs & Data (6)
  {
    number: 8,
    slug: 'sovereign-private-llm-deployment',
    title: 'Sovereign Private LLM Deployment',
    pillar: 'p2',
    pillarLabel: '02. Sovereign LLMs & Data',
    category: 'Sovereign AI',
    deploymentWindow: '3–4 Weeks',
    description: 'Deploy fine-tuned open-weight models inside your private cloud VPC with zero data leakage, PII redaction, and strict regulatory audit trails.',
    stack: 'Llama 3.3 / Qwen / Mistral, vLLM, AWS Bedrock / Private VPC',
  },
  {
    number: 9,
    slug: 'air-gapped-enterprise-rag-knowledge-bases',
    title: 'Air-Gapped Enterprise RAG Knowledge Bases',
    pillar: 'p2',
    pillarLabel: '02. Sovereign LLMs & Data',
    category: 'Air-Gapped RAG',
    deploymentWindow: '2–3 Weeks',
    description: 'Citation-backed hybrid semantic + BM25 search over millions of internal documents with strict RBAC and zero external API calls.',
    stack: 'Qdrant / pgvector, Hybrid Semantic + BM25 Search, Citation Guard',
  },
  {
    number: 10,
    slug: 'ai-document-intelligence-ocr-extraction',
    title: 'AI Document Intelligence & OCR Extraction',
    pillar: 'p2',
    pillarLabel: '02. Sovereign LLMs & Data',
    category: 'Document AI',
    deploymentWindow: '2 Weeks',
    description: 'High-accuracy Vision-Language OCR for invoices, KYC, contracts, and manifests with strict JSON schema validation and SAP/ERP push.',
    stack: 'Vision-Language OCR, JSON Schema Validator, SAP/ERP Push',
  },
  {
    number: 11,
    slug: 'predictive-revenue-churn-analytics',
    title: 'Predictive Revenue & Churn Analytics',
    pillar: 'p2',
    pillarLabel: '02. Sovereign LLMs & Data',
    category: 'Predictive ML',
    deploymentWindow: '3–4 Weeks',
    description: 'Executive BI forecasting, customer churn scoring, and dynamic pricing models built on your warehouse data.',
    stack: 'XGBoost / Temporal Transformers, Snowflake/BigQuery, Executive BI',
  },
  {
    number: 12,
    slug: 'ai-governance-guardrails-red-teaming',
    title: 'AI Governance, Guardrails & Red-Teaming',
    pillar: 'p2',
    pillarLabel: '02. Sovereign LLMs & Data',
    category: 'Zero-Trust AI',
    deploymentWindow: '2 Weeks',
    description: 'Automated PII redaction, prompt-injection defense, and continuous compliance auditing for GDPR, HIPAA, and India DPDP.',
    stack: 'NeMo Guardrails, Presidio PII Redaction, GDPR/HIPAA/DPDP Audit',
  },
  {
    number: 13,
    slug: 'enterprise-data-warehouse-vector-pipelines',
    title: 'Enterprise Data Warehouse & Vector Pipelines',
    pillar: 'p2',
    pillarLabel: '02. Sovereign LLMs & Data',
    category: 'Data Pipelines',
    deploymentWindow: '3–5 Weeks',
    description: 'Real-time ETL/ELT and vector embedding pipelines powering low-latency AI applications and analytics.',
    stack: 'Apache Airflow, dbt, ClickHouse / Snowflake, Real-Time Embeddings',
  },
  // Pillar 3: Enterprise SaaS & Cloud (6)
  {
    number: 14,
    slug: 'ava-proprietary-multi-tenant-saas-platforms',
    title: 'AVA Proprietary Multi-Tenant SaaS Platforms',
    pillar: 'p3',
    pillarLabel: '03. Enterprise SaaS & Cloud',
    category: 'AVA SaaS',
    deploymentWindow: '4–8 Weeks',
    description: 'Full-cycle B2B AI SaaS platforms with PostgreSQL Row-Level Security, Stripe billing, SSO/RBAC, and sub-50ms edge portals.',
    stack: 'Next.js, FastAPI/Node, PostgreSQL RLS, Stripe Billing, SSO/RBAC',
  },
  {
    number: 15,
    slug: 'ava-micro-saas-reputation-engines',
    title: 'AVA Micro-SaaS & Reputation Engines',
    pillar: 'p3',
    pillarLabel: '03. Enterprise SaaS & Cloud',
    category: 'Micro-SaaS',
    deploymentWindow: '7 Days',
    description: 'Automated Google Business Profile review generation, sentiment routing, and local SEO authority engines.',
    stack: 'Google Business Profile API, Automated SMS/WhatsApp Review Flows',
  },
  {
    number: 16,
    slug: 'custom-enterprise-web-cloud-portals',
    title: 'Custom Enterprise Web & Cloud Portals',
    pillar: 'p3',
    pillarLabel: '03. Enterprise SaaS & Cloud',
    category: 'Edge Cloud',
    deploymentWindow: '2–4 Weeks',
    description: 'High-converting, globally distributed Next.js web portals with zero-downtime CI/CD and edge caching.',
    stack: 'React, Next.js App Router, Cloudflare Workers Edge, Zero-Downtime CI/CD',
  },
  {
    number: 17,
    slug: 'ios-android-ai-native-mobile-apps',
    title: 'iOS & Android AI-Native Mobile Apps',
    pillar: 'p3',
    pillarLabel: '03. Enterprise SaaS & Cloud',
    category: 'AI Mobile',
    deploymentWindow: '4–6 Weeks',
    description: 'Cross-platform AI-native mobile applications featuring on-device Whisper voice, biometric auth, and offline sync.',
    stack: 'React Native / Flutter, On-Device Whisper Voice, Biometric Auth',
  },
  {
    number: 18,
    slug: 'legacy-erp-crm-ai-modernization',
    title: 'Legacy ERP & CRM AI Modernization',
    pillar: 'p3',
    pillarLabel: '03. Enterprise SaaS & Cloud',
    category: 'Modernization',
    deploymentWindow: '2–4 Weeks',
    description: 'Wrap legacy SAP, Salesforce, HubSpot, and Zoho One instances with intelligent AI copilots and event-driven webhooks.',
    stack: 'Salesforce, HubSpot, SAP S/4HANA, Zoho One, Custom Webhooks',
  },
  {
    number: 19,
    slug: 'cloud-finops-zero-trust-devsecops',
    title: 'Cloud FinOps & Zero-Trust DevSecOps',
    pillar: 'p3',
    pillarLabel: '03. Enterprise SaaS & Cloud',
    category: 'DevSecOps',
    deploymentWindow: '2–3 Weeks',
    description: 'FinOps-optimized AWS/GCP infrastructure, Terraform IaC, and automated SOC2 / ISO-27001 security controls.',
    stack: 'AWS / GCP / Cloudflare, Terraform IaC, SOC2 / ISO-27001 Controls',
  },
  // Pillar 4: Global Pods & Advisory (6)
  {
    number: 20,
    slug: 'dedicated-global-ai-talent-leasing-pods',
    title: 'Dedicated Global AI Talent Leasing (Pods)',
    pillar: 'p4',
    pillarLabel: '04. Global Pods & Advisory',
    category: 'Talent Pods',
    deploymentWindow: '5 Business Days',
    description: 'Scale faster with senior AI Architects and Python/LLM Engineers operating from our Salt Lake Sector V, Kolkata hub.',
    stack: 'Senior AI Architects, Python/LLM Engineers, Dedicated Kolkata Pod',
  },
  {
    number: 21,
    slug: 'white-label-ai-agency-fulfillment',
    title: 'White-Label AI Agency Fulfillment',
    pillar: 'p4',
    pillarLabel: '04. Global Pods & Advisory',
    category: 'Agency Partner',
    deploymentWindow: 'Immediate',
    description: '100% NDA white-label engineering fulfillment for global consultancies and agencies with co-branded demos.',
    stack: '100% NDA White-Label Delivery, Co-Branded Demos, Slack/Linear Sync',
  },
  {
    number: 22,
    slug: 'fractional-chief-ai-officer-caio-advisory',
    title: 'Fractional Chief AI Officer (CAIO) Advisory',
    pillar: 'p4',
    pillarLabel: '04. Global Pods & Advisory',
    category: 'CAIO Advisory',
    deploymentWindow: 'Retainer / Sprint',
    description: 'Boardroom AI strategy, build-vs-buy architecture audits, and enterprise vendor & ROI governance.',
    stack: 'Boardroom AI Strategy, Build-vs-Buy Audit, Vendor & ROI Governance',
  },
  {
    number: 23,
    slug: 'b2b-outbound-revenue-funnel-engineering',
    title: 'B2B Outbound Revenue & Funnel Engineering',
    pillar: 'p4',
    pillarLabel: '04. Global Pods & Advisory',
    category: 'Revenue Engine',
    deploymentWindow: '14 Days',
    description: 'Automated multi-domain outbound infrastructure with SPF/DKIM/DMARC warmup and AI-personalized sequences.',
    stack: 'Apollo.io, LinkedIn Sales Nav, Multi-Domain SPF/DKIM/DMARC Warmup',
  },
  {
    number: 24,
    slug: 'enterprise-cybersecurity-vapt-audits',
    title: 'Enterprise Cybersecurity & VAPT Audits',
    pillar: 'p4',
    pillarLabel: '04. Global Pods & Advisory',
    category: 'Cyber Defense',
    deploymentWindow: '1–2 Weeks',
    description: 'Comprehensive OWASP LLM Top-10 red-teaming, API hardening, and executive VAPT penetration audit reports.',
    stack: 'OWASP LLM Top-10, API Hardening, VAPT Penetration Audit Report',
  },
  {
    number: 25,
    slug: 'managed-ai-noc-sla-support',
    title: '24/7 Managed AI NOC & SLA Support',
    pillar: 'p4',
    pillarLabel: '04. Global Pods & Advisory',
    category: '24/7 NOC',
    deploymentWindow: '24/7 Continuous',
    description: 'Round-the-clock AI system monitoring, Prometheus/Grafana telemetry, and strict enterprise SLA guarantees.',
    stack: '24/7 Kolkata NOC, Prometheus/Grafana Telemetry, Strict SLA Guarantees',
  },
];

const SETTINGS = [
  {
    key: 'skydo_usd_ach',
    value: 'Routing: 026073150 • Account: 884019283741 (Community Federal Savings Bank, NY)',
    label: 'Skydo USD ACH Routing & Account',
    category: 'TREASURY',
  },
  {
    key: 'skydo_eur_iban',
    value: 'IBAN: DE89 3704 0044 0532 0130 00 • BIC: COBADEFFXXX',
    label: 'Skydo GBP / EUR SEPA IBAN',
    category: 'TREASURY',
  },
  {
    key: 'hdfc_swift_wire',
    value: 'HDFC Bank EEFC • SWIFT: HDFCINBB • RBI Purpose Code: P0802 • 0% GST Export LUT',
    label: 'HDFC EEFC / SWIFT & RBI Purpose Code',
    category: 'TREASURY',
  },
  {
    key: 'pilot_checkout_url',
    value: '/?pilot=checkout',
    label: '$499 7-Day Pilot Checkout URL',
    category: 'TREASURY',
  },
  {
    key: 'gcc_whatsapp_url',
    value: 'https://wa.me/971500000000',
    label: 'GCC WhatsApp Concierge Link',
    category: 'GENERAL',
  },
  {
    key: 'edge_latency_ms',
    value: '312ms',
    label: 'AVA Core Edge Latency',
    category: 'TELEMETRY',
  },
];

async function main() {
  console.log('Seeding Avatek Enterprise database...');

  const adminPasswordHash = await bcrypt.hash('AvatekAdmin2026!', 10);
  await prisma.user.upsert({
    where: { email: 'admin@avatek.ai' },
    update: {},
    create: {
      name: 'Avatek Principal Admin',
      email: 'admin@avatek.ai',
      passwordHash: adminPasswordHash,
      role: 'ADMIN',
      isActive: true,
    },
  });

  for (const sol of SOLUTIONS) {
    await prisma.solution.upsert({
      where: { number: sol.number },
      update: sol,
      create: sol,
    });
  }

  for (const setting of SETTINGS) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: setting,
      create: setting,
    });
  }

  const existingLeads = await prisma.lead.count();
  if (existingLeads === 0) {
    await prisma.lead.createMany({
      data: [
        {
          type: 'PILOT',
          name: 'Marcus Vance',
          email: 'm.vance@apexhealth.io',
          phone: '+1 415 890 2211',
          company: 'Apex Health Systems',
          objective: '$499 7-Day Live Enterprise Pilot — HIPAA Voice Triage',
          status: 'QUALIFIED',
          currency: 'USD',
          amount: 499,
          notes: 'NDA signed. Provisioning HIPAA BAA sandbox.',
        },
        {
          type: 'DEMO',
          name: 'Elena Rostova',
          email: 'elena@nordicfin.eu',
          phone: '+49 30 901820',
          company: 'NordicFin GmbH',
          objective: 'Sovereign Private LLM / Air-Gapped RAG',
          status: 'NEW',
          currency: 'EUR',
          amount: 3500,
          notes: 'Requested EU AI Act compliance architecture.',
        },
      ],
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
