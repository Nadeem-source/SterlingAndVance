export interface ServiceItem {
  ID: string;
  Order: string;
  Title: string;
  Category: string;
  Summary: string;
  Description: string;
  Deliverables: string;
  Icon: string;
  Status: string;
}

export interface ProjectItem {
  ID: string;
  Title: string;
  Client: string;
  Industry: string;
  Year: string;
  Metric: string;
  Summary: string;
  Challenge: string;
  Solution: string;
  Outcome: string;
  Status: string;
}

export interface BlogItem {
  ID: string;
  Title: string;
  Category: string;
  Author: string;
  Published_Date: string;
  Read_Time: string;
  Excerpt: string;
  Content: string;
  Status: string;
}

export interface TestimonialItem {
  ID: string;
  Client_Name: string;
  Role: string;
  Company: string;
  Quote: string;
  Outcome_Metric: string;
  Status: string;
}

export interface SettingItem {
  ID: string;
  Key: string;
  Value: string;
  Updated_At: string;
  Status: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  experience: string;
  location: string;
  bio: string;
  image?: string;
  initials: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  sectorCode: string;
  summary: string;
  focusAreas: string[];
  benchmarkOutcome: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
}

export const MALE_ASSET_PATHS = {
  heroExecutive: '/src/assets/images/hero_male_executive_1797244002762.jpg',
  consultingMeeting: '/src/assets/images/male_consulting_meeting_1797244004538.jpg',
  ceoPortrait: '/src/assets/images/male_ceo_portrait_1797244003411.jpg',
  cfoPortrait: '/src/assets/images/male_cfo_portrait_1797244004288.jpg',
  engineeringPortrait: '/src/assets/images/male_engineering_portrait_1797244004777.jpg',
} as const;

export const DEFAULT_STATS = [
  { label: 'Years of Experience', value: '10+', detail: 'Advisory & Systems Delivery' },
  { label: 'Projects Completed', value: '250+', detail: 'Across 18 Global Markets' },
  { label: 'Happy Clients', value: '150+', detail: 'Enterprise & Mid-Market' },
  { label: 'Professional Experts', value: '25+', detail: 'Senior Partners & Engineers' },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    ID: 'SRV-01',
    Order: '01',
    Title: 'Business Consulting',
    Category: 'Advisory',
    Summary: 'Board-level operational diagnostics, market entry architecture, and EBITDA expansion programs.',
    Description:
      'We partner with executive leadership to diagnose margin leakage, restructure underperforming business units, and build disciplined quarterly execution roadmaps across domestic and international subsidiaries.',
    Deliverables: '90-Day Diagnostic Audit | Operating Model Redesign | KPI Governance Framework',
    Icon: 'Briefcase',
    Status: 'Active',
  },
  {
    ID: 'SRV-02',
    Order: '02',
    Title: 'Corporate Management',
    Category: 'Governance',
    Summary: 'Executive governance frameworks, cross-department alignment, and multi-entity operational oversight.',
    Description:
      'Strengthen leadership cadence with clear accountability matrices, board reporting standards, and executive risk registers designed for multi-site organizations.',
    Deliverables: 'Board Reporting Suite | Departmental SLA Charter | Executive Risk Matrix',
    Icon: 'Building2',
    Status: 'Active',
  },
  {
    ID: 'SRV-03',
    Order: '03',
    Title: 'IT Solutions',
    Category: 'Technology',
    Summary: 'Resilient cloud infrastructure, zero-trust enterprise networking, and modernization governance.',
    Description:
      'End-to-end architecture and migration of legacy corporate workloads onto high-availability cloud infrastructure with strict access controls and disaster recovery guarantees.',
    Deliverables: 'Cloud Migration Blueprint | Zero-Trust Access Audit | Infrastructure Continuity Plan',
    Icon: 'Server',
    Status: 'Active',
  },
  {
    ID: 'SRV-04',
    Order: '04',
    Title: 'Web Development',
    Category: 'Digital',
    Summary: 'High-conversion corporate platforms, B2B client portals, and accessible enterprise web systems.',
    Description:
      'Custom React and TypeScript web applications engineered for sub-second response times, international SEO discoverability, and seamless CRM or Google Workspace synchronization.',
    Deliverables: 'Enterprise Web Architecture | Design System | Technical SEO Implementation',
    Icon: 'Globe',
    Status: 'Active',
  },
  {
    ID: 'SRV-05',
    Order: '05',
    Title: 'Digital Marketing',
    Category: 'Growth',
    Summary: 'B2B demand generation, executive search positioning, and measurable pipeline attribution.',
    Description:
      'Data-backed acquisition funnels tailored for high-ticket B2B service providers, connecting search intent directly to qualified sales meetings and CRM pipeline tracking.',
    Deliverables: 'B2B Search Strategy | Funnel Attribution Dashboard | Paid Acquisition Playbook',
    Icon: 'TrendingUp',
    Status: 'Active',
  },
  {
    ID: 'SRV-06',
    Order: '06',
    Title: 'Software Development',
    Category: 'Engineering',
    Summary: 'Bespoke ERP integrations, internal operations portals, and scalable API platforms.',
    Description:
      'Full-lifecycle custom software engineering with automated test suites, strict code review gates, and clean modular APIs tailored to proprietary corporate workflows.',
    Deliverables: 'Custom API & Microservices | ERP Connector Modules | Automated QA Suite',
    Icon: 'Code2',
    Status: 'Active',
  },
  {
    ID: 'SRV-07',
    Order: '07',
    Title: 'Business Automation',
    Category: 'Operations',
    Summary: 'Google Apps Script workflows, automated approval pipelines, and spreadsheet-to-ERP bridges.',
    Description:
      'Eliminate manual data re-entry by automating finance reconciliations, lead routing, client onboarding, and executive reporting directly inside Google Workspace and enterprise APIs.',
    Deliverables: 'Apps Script Workflow Engine | Automated Lead Routing | Scheduled Executive Digests',
    Icon: 'Workflow',
    Status: 'Active',
  },
  {
    ID: 'SRV-08',
    Order: '08',
    Title: 'Financial Consulting',
    Category: 'Finance',
    Summary: 'Capital allocation modeling, cash-flow forecasting, and M&A readiness advisory.',
    Description:
      'Rigorous financial modeling, unit-economics restructuring, and working-capital optimization built for CFO offices preparing for expansion or institutional financing.',
    Deliverables: '13-Week Cash Flow Model | Unit Economics Audit | Capital Allocation Memo',
    Icon: 'Landmark',
    Status: 'Active',
  },
  {
    ID: 'SRV-09',
    Order: '09',
    Title: 'Project Management',
    Category: 'Delivery',
    Summary: 'PMO leadership, critical-path governance, and on-budget enterprise program delivery.',
    Description:
      'Dedicated senior program directors who establish milestone governance, vendor accountability, and transparent executive reporting for high-stakes corporate transformations.',
    Deliverables: 'PMO Governance Charter | Critical-Path Schedule | Weekly SteerCo Briefings',
    Icon: 'ClipboardCheck',
    Status: 'Active',
  },
  {
    ID: 'SRV-10',
    Order: '10',
    Title: 'Strategic Planning',
    Category: 'Strategy',
    Summary: 'Three-year corporate roadmaps, competitive moats, and disciplined capital deployment.',
    Description:
      'Facilitated executive strategy cycles translating market intelligence into concrete annual operating plans, resource budgets, and measurable quarterly milestones.',
    Deliverables: '3-Year Corporate Plan | Competitive Landscape Brief | Quarterly OKR Cascade',
    Icon: 'Compass',
    Status: 'Active',
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    ID: 'PRJ-01',
    Title: 'Global Supply Chain ERP & Automation',
    Client: 'Nordic Freight Holdings',
    Industry: 'Logistics & Supply Chain',
    Year: '2026',
    Metric: '38% Faster Order Cycle',
    Summary: 'Unified procurement tracking across 14 regional warehouses using custom APIs and automated Google Workspace dispatch.',
    Challenge: 'Regional depots relied on disconnected spreadsheets, causing 72-hour reconciliation delays and duplicate purchase orders.',
    Solution: 'Engineered a centralized middleware API paired with automated Google Sheets exception queues and executive dashboards.',
    Outcome: 'Reduced order cycle time by 38% within two quarters and eliminated manual invoice entry across 14 sites.',
    Status: 'Active',
  },
  {
    ID: 'PRJ-02',
    Title: 'Enterprise FinTech Core Modernization',
    Client: 'Alderwood Capital Partners',
    Industry: 'Financial Services',
    Year: '2025',
    Metric: '$2.4M Annual Cost Savings',
    Summary: 'Re-architected legacy client portfolio portals and automated quarterly compliance reporting.',
    Challenge: 'Manual quarterly reporting consumed 420 analyst hours per cycle and delayed partner distributions.',
    Solution: 'Delivered a modern React investor portal backed by automated financial validation pipelines and role-scoped access.',
    Outcome: 'Cut compliance assembly time by 84% and saved $2.4M in annual operational overhead.',
    Status: 'Active',
  },
  {
    ID: 'PRJ-03',
    Title: 'B2B Revenue Engine & Corporate Replatform',
    Client: 'Bramwell Industrial Group',
    Industry: 'Manufacturing',
    Year: '2026',
    Metric: '+140% Qualified Leads in 6 Months',
    Summary: 'Rebuilt global web presence and integrated instant RFQ routing directly into regional sales sheets.',
    Challenge: 'High-value industrial RFQs were lost in generic email inboxes without response SLA tracking.',
    Solution: 'Launched a conversion-engineered corporate portal with structured quote capture and automated regional routing.',
    Outcome: 'Increased qualified enterprise RFQs by 140% in 6 months with average initial response under 2 hours.',
    Status: 'Active',
  },
  {
    ID: 'PRJ-04',
    Title: 'Multi-Hospital IT Governance & Cloud Consolidation',
    Client: 'Crestline Medical Network',
    Industry: 'Healthcare Operations',
    Year: '2025',
    Metric: '99.98% Service Availability',
    Summary: 'Consolidated 9 disparate clinical administrative portals under a single zero-trust governance layer.',
    Challenge: 'Fragmented identity systems created administrative bottlenecks and inconsistent audit trails.',
    Solution: 'Implemented unified identity governance, automated vendor onboarding, and real-time operational reporting.',
    Outcome: 'Achieved 99.98% uptime and passed annual external compliance audit with zero findings.',
    Status: 'Active',
  },
];

export const DEFAULT_BLOGS: BlogItem[] = [
  {
    ID: 'BLG-01',
    Title: 'Structuring Capital Allocation During High-Rate Expansion Cycles',
    Category: 'Financial Strategy',
    Author: 'Arthur Sterling, Managing Partner',
    Published_Date: '2026-11-18',
    Read_Time: '6 min read',
    Excerpt: 'Why disciplined working-capital velocity outperforms top-line-only growth mandates in mid-market enterprises.',
    Content:
      'High-performing executive teams treat working capital as a strategic weapon rather than a passive accounting metric. Across 40+ engagements over the past decade, our advisory partners consistently observe that shortening receivables cycles by 12 days unlocks more predictable expansion capital than external debt facilities.\n\nBegin by auditing customer-level gross margin after fulfillment and support overhead. Eliminate hidden discounting authority in field sales, tie quarterly bonuses to cash collection milestones, and automate weekly variance alerts so CFOs spot margin drift in days rather than quarters.',
    Status: 'Published',
  },
  {
    ID: 'BLG-02',
    Title: 'Google Workspace & Apps Script as an Enterprise Operations Backbone',
    Category: 'Business Automation',
    Author: 'David Vance, Head of Enterprise Systems',
    Published_Date: '2026-11-04',
    Read_Time: '5 min read',
    Excerpt: 'How mid-market leadership teams deploy structured Google Sheets and Apps Script endpoints to launch internal workflows in weeks.',
    Content:
      'Not every operational workflow requires a six-month ERP customization project. When structured with strict column schemas, server-side validation, and LockService concurrency guards, Google Sheets backed by Google Apps Script provides an auditable, zero-infrastructure operations database.\n\nBy pairing a modern React executive portal with protected Apps Script endpoints, teams gain instant spreadsheet transparency for finance and operations managers while preserving clean user experiences for clients and applicants.',
    Status: 'Published',
  },
  {
    ID: 'BLG-03',
    Title: 'Five PMO Governance Habits That Keep Software Modernization On Budget',
    Category: 'Project Management',
    Author: 'Marcus Thorne, Chief Strategy Officer',
    Published_Date: '2026-10-22',
    Read_Time: '7 min read',
    Excerpt: 'Practical milestone controls and vendor accountability frameworks used across 250+ corporate deliveries.',
    Content:
      'Enterprise software overruns rarely stem from coding complexity alone; they originate from ambiguous scope ownership and delayed stakeholder sign-off. Our PMO directors enforce bi-weekly production increments, single-owner decision logs, and explicit non-goals before Sprint 1 begins.\n\nWhen every milestone links directly to a measurable operational outcome—such as invoice cycle reduction or lead response time—executive sponsors maintain complete clarity from kickoff to handover.',
    Status: 'Published',
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    ID: 'TST-01',
    Client_Name: 'Richard Halstead',
    Role: 'Chief Executive Officer',
    Company: 'Nordic Freight Holdings',
    Quote:
      'Before Sterling & Vance, our regional directors spent Mondays reconciling conflicting inventory sheets. Their automation architecture unified 14 warehouses and cut our order cycle by 38% in two quarters.',
    Outcome_Metric: '38% faster fulfillment',
    Status: 'Active',
  },
  {
    ID: 'TST-02',
    Client_Name: 'Jonathan Mercer',
    Role: 'Managing Director',
    Company: 'Alderwood Capital Partners',
    Quote:
      'Their financial consulting and engineering teams speak the same language. We replaced brittle legacy reporting with an automated compliance portal that saved $2.4M annually.',
    Outcome_Metric: '$2.4M annual savings',
    Status: 'Active',
  },
  {
    ID: 'TST-03',
    Client_Name: 'Thomas Kensington',
    Role: 'VP of Global Operations',
    Company: 'Bramwell Industrial Group',
    Quote:
      'Our digital replatform and quote routing overhaul delivered a 140% surge in qualified B2B inquiries within six months, with every lead tracked cleanly in our sheets pipeline.',
    Outcome_Metric: '+140% qualified RFQs',
    Status: 'Active',
  },
];

export const DEFAULT_SETTINGS: SettingItem[] = [
  { ID: 'SET-01', Key: 'Years_Experience', Value: '10+', Updated_At: '2026-12-01', Status: 'Active' },
  { ID: 'SET-02', Key: 'Projects_Completed', Value: '250+', Updated_At: '2026-12-01', Status: 'Active' },
  { ID: 'SET-03', Key: 'Happy_Clients', Value: '150+', Updated_At: '2026-12-01', Status: 'Active' },
  { ID: 'SET-04', Key: 'Professional_Experts', Value: '25+', Updated_At: '2026-12-01', Status: 'Active' },
  { ID: 'SET-05', Key: 'Corporate_Email', Value: 'advisory@sterlingvance.example', Updated_At: '2026-12-01', Status: 'Active' },
  { ID: 'SET-06', Key: 'Corporate_Phone', Value: '+1 (212) 555-0194', Updated_At: '2026-12-01', Status: 'Active' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Arthur Sterling',
    role: 'Managing Partner & Chief Executive Officer',
    division: 'Executive Leadership',
    experience: '18 Years',
    location: 'New York',
    bio: 'Leads corporate turnaround mandates, cross-border M&A strategy, and board advisory for Fortune 1000 and mid-market enterprises.',
    image: MALE_ASSET_PATHS.ceoPortrait,
    initials: 'AS',
  },
  {
    id: 'tm-2',
    name: 'Marcus Thorne',
    role: 'Chief Strategy & Financial Officer',
    division: 'Financial Advisory',
    experience: '15 Years',
    location: 'London',
    bio: 'Former investment director specializing in capital structuring, working-capital acceleration, and multi-entity P&L governance.',
    image: MALE_ASSET_PATHS.cfoPortrait,
    initials: 'MT',
  },
  {
    id: 'tm-3',
    name: 'David Vance',
    role: 'Partner & Head of Enterprise Systems',
    division: 'Technology & Automation',
    experience: '16 Years',
    location: 'Toronto',
    bio: 'Architects cloud-native corporate platforms, ERP bridges, and Google Workspace automation engines for distributed operations.',
    image: MALE_ASSET_PATHS.engineeringPortrait,
    initials: 'DV',
  },
  {
    id: 'tm-4',
    name: 'Oliver Caldwell',
    role: 'Director of Corporate Management & PMO',
    division: 'Program Delivery',
    experience: '12 Years',
    location: 'Chicago',
    bio: 'Oversees critical-path delivery governance and enterprise change management across complex multi-quarter transformations.',
    initials: 'OC',
  },
  {
    id: 'tm-5',
    name: 'Henrik Lindqvist',
    role: 'Principal Architect, Software & Web Platforms',
    division: 'Software Engineering',
    experience: '11 Years',
    location: 'Zurich',
    bio: 'Directs full-stack TypeScript engineering, security architecture, and high-availability enterprise API integrations.',
    initials: 'HL',
  },
  {
    id: 'tm-6',
    name: 'Sebastian Grant',
    role: 'Director of B2B Digital Growth',
    division: 'Digital Marketing',
    experience: '10 Years',
    location: 'Singapore',
    bio: 'Builds data-driven B2B demand generation systems, executive search visibility, and revenue attribution frameworks.',
    initials: 'SG',
  },
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'ind-finance',
    name: 'Financial Services & Private Equity',
    sectorCode: 'Sector 01',
    summary: 'Portfolio value creation, compliance automation, and institutional investor portals.',
    focusAreas: ['Due Diligence IT Audits', 'Automated Fund Reporting', 'Zero-Trust Access Governance'],
    benchmarkOutcome: 'Up to 80% reduction in quarterly reporting cycles',
  },
  {
    id: 'ind-manufacturing',
    name: 'Industrial & Precision Manufacturing',
    sectorCode: 'Sector 02',
    summary: 'Supply chain visibility, RFQ quoting engines, and multi-plant operational dashboards.',
    focusAreas: ['ERP-to-Sheets Synchronization', 'Procurement Automation', 'B2B Dealer Portals'],
    benchmarkOutcome: '+140% qualified distributor inquiries within 6 months',
  },
  {
    id: 'ind-logistics',
    name: 'Global Logistics & Freight',
    sectorCode: 'Sector 03',
    summary: 'Dispatch automation, warehouse inventory reconciliation, and SLA tracking.',
    focusAreas: ['Real-Time Fleet Telemetry', 'Automated Customs Documentation', 'Margin-per-Lane Analytics'],
    benchmarkOutcome: '38% faster fulfillment & invoice reconciliation',
  },
  {
    id: 'ind-healthcare',
    name: 'Healthcare Systems & Life Sciences',
    sectorCode: 'Sector 04',
    summary: 'Administrative system consolidation, vendor compliance, and high-uptime cloud hosting.',
    focusAreas: ['Multi-Site Identity Consolidation', 'Audit Trail Automation', 'Procurement Governance'],
    benchmarkOutcome: '99.98% operational platform availability',
  },
  {
    id: 'ind-technology',
    name: 'Enterprise Software & SaaS',
    sectorCode: 'Sector 05',
    summary: 'Go-to-market scaling, RevOps automation, and technical architecture advisory.',
    focusAreas: ['Pipeline Attribution', 'Custom API Ecosystems', 'Executive Board Dashboards'],
    benchmarkOutcome: '2.4x faster enterprise sales onboarding',
  },
  {
    id: 'ind-realestate',
    name: 'Commercial Real Estate & Infrastructure',
    sectorCode: 'Sector 06',
    summary: 'Capital project PMO governance, asset performance tracking, and investor communications.',
    focusAreas: ['Capital Expenditure Controls', 'Tenant Portal Engineering', 'Portfolio Cash-Flow Modeling'],
    benchmarkOutcome: '100% real-time capex visibility across active sites',
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'job-1',
    title: 'Senior Corporate Strategy Consultant',
    department: 'Management Advisory',
    location: 'New York / Hybrid',
    type: 'Full-Time',
    experience: '5+ Years',
    summary: 'Lead operational diagnostics, financial modeling, and executive C-suite alignment engagements.',
  },
  {
    id: 'job-2',
    title: 'Full-Stack Enterprise Software Engineer',
    department: 'Technology & Systems',
    location: 'Toronto / Remote',
    type: 'Full-Time',
    experience: '4+ Years',
    summary: 'Build React, TypeScript, Node.js, and Google Workspace API integrations for enterprise clients.',
  },
  {
    id: 'job-3',
    title: 'Google Apps Script & Automation Specialist',
    department: 'Business Automation',
    location: 'London / Remote',
    type: 'Full-Time',
    experience: '3+ Years',
    summary: 'Design high-reliability Google Sheets data pipelines, webhook bridges, and automated reporting workflows.',
  },
  {
    id: 'job-4',
    title: 'Enterprise Program Manager (PMO)',
    department: 'Project Delivery',
    location: 'Chicago / Hybrid',
    type: 'Full-Time',
    experience: '6+ Years',
    summary: 'Govern multi-workstream digital transformation schedules, budgets, and executive steering committees.',
  },
];
