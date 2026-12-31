/**
 * Structured content for the six core practice areas.
 * NOTE: The six master DOCX files were not present in the workspace.
 * Replace or enrich these entries once the verified DOCX files are supplied,
 * or migrate them into a backend ServicesModule when added.
 */

export const SERVICES_DATA = [
  {
    slug: 'audit-assurance',
    icon: 'ShieldCheck',
    category: 'Audit & Assurance',
    title: 'Audit & Assurance',
    subtitle: 'Independent examination, regulatory assurance, and internal control evaluation.',
    shortDescription:
      'Statutory, internal, tax, GST, management, concurrent, stock, due diligence, and forensic audits.',
    overview:
      'Audit and assurance engagements provide stakeholders with reliable financial reporting, strengthened internal controls, and timely identification of operational or compliance risks. Our structured methodology balances statutory requirements with practical business insight.',
    valueProposition:
      'An independent audit strengthens credibility with lenders, investors, boards, and regulators while helping management improve financial discipline and process consistency.',
    offerings: [
      { title: 'Statutory Audit', description: 'Independent examination of financial statements under applicable accounting standards and statutory mandates.' },
      { title: 'Internal Audit', description: 'Risk-based review of internal controls, governance processes, and operational efficiencies.' },
      { title: 'Tax Audit', description: 'Verification and reporting of books of account under Section 44AB and related Income Tax provisions.' },
      { title: 'GST Audit & Compliance Review', description: 'Detailed reconciliation of outward supplies, input tax credit, returns, and statutory records.' },
      { title: 'Management Audit', description: 'Objective evaluation of management systems, policy execution, and resource utilization.' },
      { title: 'Due Diligence Audit', description: 'Financial and compliance review supporting mergers, acquisitions, investments, and restructuring.' },
      { title: 'Concurrent Audit', description: 'Continuous transaction review designed to detect errors, leakages, and control exceptions promptly.' },
      { title: 'Stock & Inventory Audit', description: 'Physical verification, valuation review, and reconciliation of inventory records and movement.' },
      { title: 'Forensic Audit', description: 'Investigative examination of financial anomalies, irregularities, and disputed transactions.' },
    ],
    benefits: [
      'Reliable, stakeholder-ready financial statements',
      'Early detection of internal control gaps and compliance risks',
      'Structured documentation for regulatory assessments',
      'Actionable management recommendations for process improvement',
    ],
    whoNeedsIt: [
      'Private and public limited companies',
      'LLPs and partnership firms',
      'Growing MSMEs preparing for institutional finance',
      'Trusts, NGOs, and regulated entities',
    ],
    industries: ['Manufacturing', 'IT & Software', 'E-commerce', 'Healthcare', 'Real Estate', 'Logistics'],
    process: [
      { step: '01', title: 'Engagement Scoping', description: 'Understand entity structure, applicable standards, and risk areas.' },
      { step: '02', title: 'Planning & Checklist', description: 'Define audit timeline, materiality thresholds, and documentation requirements.' },
      { step: '03', title: 'Fieldwork & Testing', description: 'Perform substantive testing, analytical procedures, and control walkthroughs.' },
      { step: '04', title: 'Observations & Discussion', description: 'Discuss preliminary findings and clarifications with management.' },
      { step: '05', title: 'Reporting', description: 'Issue formal audit report and management letter with prioritized observations.' },
      { step: '06', title: 'Follow-Up Support', description: 'Support remediation tracking and future compliance readiness.' },
    ],
    faqs: [
      {
        question: 'What is the difference between a Statutory Audit and an Internal Audit?',
        answer: 'A Statutory Audit is mandated by law to express an independent opinion on financial statements for shareholders and regulators. An Internal Audit focuses on evaluating internal controls, risk management, and operational effectiveness for management.',
      },
      {
        question: 'When should a business consider a GST compliance review?',
        answer: 'Periodic GST reviews help businesses reconcile GSTR-1, GSTR-3B, and books of account before annual filings or departmental scrutiny, reducing the likelihood of mismatches and notices.',
      },
    ],
  },
  {
    slug: 'taxation-advisory',
    icon: 'Calculator',
    category: 'Taxation',
    title: 'Taxation Advisory',
    subtitle: 'Direct and indirect tax planning, compliance management, and representation.',
    shortDescription:
      'Income tax, corporate tax, GST advisory, TDS compliance, startup tax planning, and tax representation.',
    overview:
      'Taxation plays a central role in cash flow management and regulatory standing. We assist individuals, professionals, startups, and corporates with accurate filings, structured tax planning, and timely responses to notices and assessments.',
    valueProposition:
      'Proactive tax planning within the framework of applicable law minimizes avoidable interest, penalties, and compliance surprises while supporting long-term business decisions.',
    offerings: [
      { title: 'Income Tax Advisory', description: 'Comprehensive tax computation, regime evaluation, and return filing for individuals, HUFs, and firms.' },
      { title: 'Corporate Tax Advisory', description: 'End-to-end corporate tax compliance, deferred tax review, and strategic structuring.' },
      { title: 'GST Advisory & Compliance', description: 'Registration, monthly/quarterly returns, ITC reconciliation, and advisory on place of supply.' },
      { title: 'Startup Tax Planning', description: 'Structuring support for emerging businesses aligned with applicable statutory provisions.' },
      { title: 'International Tax Advisory', description: 'Guidance on cross-border transactions, withholding tax, and treaty considerations.' },
      { title: 'Tax Compliance Management', description: 'Structured calendars and tracking for advance tax, returns, and statutory disclosures.' },
      { title: 'TDS Advisory & Compliance', description: 'Deduction applicability review, monthly deposit tracking, quarterly returns, and certificates.' },
      { title: 'Tax Dispute & Representation', description: 'Assistance with notice analysis, documentation preparation, and assessment submissions.' },
      { title: 'Individual & Business Tax Planning', description: 'Annual review of income streams, deductions, and capital gains implications.' },
    ],
    benefits: [
      'Timely, reconciled direct and indirect tax filings',
      'Reduced risk of interest, late fees, and procedural notices',
      'Clear visibility on upcoming tax cash outflows',
      'Well-documented support during departmental reviews',
    ],
    whoNeedsIt: [
      'Salaried individuals, professionals, and HUFs',
      'MSMEs and trading/manufacturing enterprises',
      'Startups and corporate entities',
      'Businesses with multi-state GST or cross-border transactions',
    ],
    industries: ['IT & Software', 'E-commerce', 'Manufacturing', 'Professional Services', 'Hospitality', 'Real Estate'],
    process: [
      { step: '01', title: 'Tax Position Review', description: 'Evaluate current filings, structure, and open compliance items.' },
      { step: '02', title: 'Obligation Mapping', description: 'Map applicable Income Tax, GST, and TDS obligations and due dates.' },
      { step: '03', title: 'Planning & Advisory', description: 'Outline lawful planning options and cash-flow timing considerations.' },
      { step: '04', title: 'Filing & Reconciliation', description: 'Prepare, verify, and file returns with reconciled supporting schedules.' },
      { step: '05', title: 'Notice & Query Handling', description: 'Support timely, fact-based responses to statutory communications.' },
      { step: '06', title: 'Annual Review', description: 'Reassess tax strategy as business revenue and laws evolve.' },
    ],
    faqs: [
      {
        question: 'Can you help evaluate the Old vs New Tax Regime?',
        answer: 'Yes. We compare projected tax liability under both regimes based on your actual income, exemptions, and eligible deductions so you can make an informed choice.',
      },
      {
        question: 'Do you provide a tool to estimate GST amounts quickly?',
        answer: 'Yes. Use our frontend GST Calculator under Financial Tools to estimate GST-exclusive and GST-inclusive values along with CGST, SGST/UTGST, and IGST splits.',
      },
    ],
  },
  {
    slug: 'financial-advisory',
    icon: 'TrendingUp',
    category: 'Financial Advisory',
    title: 'Financial Advisory',
    subtitle: 'Data-driven financial planning, valuation, reporting, and capital advisory.',
    shortDescription:
      'Business financial planning, cash flow management, financial analysis, valuation, and risk advisory.',
    overview:
      'Sound financial advisory transforms accounting records into actionable decision-making tools. We work with leadership teams to strengthen liquidity, evaluate growth investments, assess business value, and manage financial risk.',
    valueProposition:
      'Clear financial models, structured reporting, and objective analysis help owners and boards commit capital thoughtfully and navigate uncertainty.',
    offerings: [
      { title: 'Business Financial Planning', description: 'Long-term financial roadmaps aligned with operational goals and capital constraints.' },
      { title: 'Financial Analysis & Reporting', description: 'Variance analysis, profitability tracking, margin reviews, and KPI dashboards.' },
      { title: 'Cash Flow Management', description: 'Working capital cycle analysis, receivable/payable tracking, and liquidity planning.' },
      { title: 'Investment Advisory Support', description: 'Financial evaluation and scenario modeling for capital expenditure and expansion decisions.' },
      { title: 'Fundraising & Capital Advisory', description: 'Financial model preparation, capital structuring, and lender/investor documentation support.' },
      { title: 'Business Valuation', description: 'Structured valuation analysis for strategic transactions, equity events, and reporting needs.' },
      { title: 'Risk Management', description: 'Identification and mitigation planning for financial, liquidity, and concentration risks.' },
    ],
    benefits: [
      'Improved visibility into margins, unit economics, and cash runway',
      'Stronger financial documentation for strategic decisions',
      'Structured evaluation of expansion and capital allocation',
      'Proactive risk identification before liquidity pressure builds',
    ],
    whoNeedsIt: [
      'Growing family-owned businesses and MSMEs',
      'Companies evaluating new projects or acquisitions',
      'Leadership teams seeking structured financial reporting',
      'Entities preparing for capital raises or restructuring',
    ],
    industries: ['Manufacturing', 'Real Estate', 'Hospitality', 'Healthcare', 'Education', 'Logistics'],
    process: [
      { step: '01', title: 'Discovery & Objectives', description: 'Clarify strategic priorities, constraints, and decision timelines.' },
      { step: '02', title: 'Financial Assessment', description: 'Analyze historical statements, ratios, margins, and working capital.' },
      { step: '03', title: 'Model & Scenario Building', description: 'Develop structured projections and sensitivity analyses.' },
      { step: '04', title: 'Recommendation Brief', description: 'Present practical options with trade-offs and risk factors.' },
      { step: '05', title: 'Execution Support', description: 'Coordinate with internal teams, lenders, or transaction advisors.' },
      { step: '06', title: 'Periodic Review', description: 'Track actual performance against planned assumptions.' },
    ],
    faqs: [
      {
        question: 'Do you guarantee investment returns or valuation outcomes?',
        answer: 'No. Financial advisory provides objective analysis, modeling, and decision support based on available data and assumptions. Actual market and business outcomes depend on external conditions and execution.',
      },
    ],
  },
  {
    slug: 'virtual-cfo',
    icon: 'Briefcase',
    category: 'Virtual CFO',
    title: 'Virtual CFO',
    subtitle: 'Part-time strategic finance leadership for scaling businesses and startups.',
    shortDescription:
      'Budgeting, forecasting, MIS reporting, cash flow governance, investor readiness, and cost control.',
    overview:
      'Many growing companies need senior financial oversight long before hiring a full-time CFO becomes viable. Our Virtual CFO practice embeds structured planning, monthly reporting, compliance governance, and financial discipline into your organization.',
    valueProposition:
      'Gain executive-level financial perspective, reliable monthly MIS, and stronger governance at a flexible engagement model suited to your stage of growth.',
    offerings: [
      { title: 'Financial Planning & Strategy', description: 'Align annual operating plans and multi-year financial targets with business strategy.' },
      { title: 'Budgeting & Forecasting', description: 'Rolling forecasts, departmental budgets, and budget-vs-actual variance reviews.' },
      { title: 'Cash Flow Management', description: 'Weekly/monthly cash forecasting, collection discipline, and runway visibility.' },
      { title: 'Management Reporting & MIS', description: 'Structured monthly MIS packs covering P&L, balance sheet, ratios, and key drivers.' },
      { title: 'Financial Analysis', description: 'Segment profitability, pricing analysis, and unit economics monitoring.' },
      { title: 'Fundraising & Investor Readiness', description: 'Data room organization, financial projections, and support during investor discussions.' },
      { title: 'Compliance & Governance', description: 'Oversight of statutory calendars, audit readiness, and board reporting.' },
      { title: 'Cost Control & Profitability', description: 'Systematic expense review and working capital optimization.' },
    ],
    benefits: [
      'Consistent monthly financial visibility without full-time executive overhead',
      'Disciplined budgeting and cash-flow forecasting',
      'Better readiness for lenders, investors, and statutory audits',
      'Clear accountability across finance and accounting teams',
    ],
    whoNeedsIt: [
      'Funded and scaling startups',
      'Mid-sized MSMEs transitioning to structured governance',
      'Founder-led businesses preparing for institutional capital',
      'Distributed companies needing centralized finance reporting',
    ],
    industries: ['Startups', 'IT & Software', 'E-commerce', 'MSMEs', 'Manufacturing', 'Professional Services'],
    process: [
      { step: '01', title: 'Initial Discussion', description: 'Understand business model, current finance team, and key pain points.' },
      { step: '02', title: 'Diagnostic Assessment', description: 'Review books, chart of accounts, reporting gaps, and compliance status.' },
      { step: '03', title: 'Governance Setup', description: 'Establish MIS templates, KPIs, budgeting cadence, and compliance tracker.' },
      { step: '04', title: 'Implementation Support', description: 'Coordinate closing processes and train internal bookkeeping staff.' },
      { step: '05', title: 'Monthly Monitoring', description: 'Deliver regular MIS reviews, cash-flow updates, and variance insights.' },
      { step: '06', title: 'Ongoing Advisory', description: 'Participate in strategic planning, lender meetings, and board reviews.' },
    ],
    faqs: [
      {
        question: 'How does a Virtual CFO work alongside our existing accountant?',
        answer: 'Your internal accountant or bookkeeping team handles day-to-day voucher entry and reconciliations, while the Virtual CFO provides review, strategic planning, MIS reporting, compliance oversight, and executive guidance.',
      },
    ],
  },
  {
    slug: 'msme-funding-advisory',
    icon: 'Landmark',
    category: 'MSME Funding',
    title: 'MSME Funding Advisory',
    subtitle: 'Structured debt advisory, project finance, and working capital readiness.',
    shortDescription:
      'Business loan advisory, working capital funding, CGTMSE guidance, project finance, and equipment financing.',
    overview:
      'Securing appropriate business finance requires realistic projections, clean financial statements, and clear presentation of repayment capacity. We guide MSMEs in preparing lender-ready documentation and evaluating suitable financing structures.',
    valueProposition:
      'Well-prepared credit proposals and realistic cash-flow modeling improve the clarity and efficiency of bank and institutional financing discussions.',
    offerings: [
      { title: 'Business Loan Advisory', description: 'Financial assessment and documentation structuring for term loans and expansion capital.' },
      { title: 'Working Capital Funding', description: 'Assessment of cash credit, overdraft, and working capital limits aligned to operating cycles.' },
      { title: 'MSME Registration & Scheme Advisory', description: 'Guidance on Udyam registration and review of applicable central/state scheme documentation.' },
      { title: 'CGTMSE Loan Advisory', description: 'Support in evaluating eligibility criteria and preparing financial projections for scheme applications.' },
      { title: 'Startup Funding Readiness', description: 'Financial modeling and proposal readiness for early-stage debt or institutional discussions.' },
      { title: 'Project Finance', description: 'Detailed Project Reports (DPR), CMA data, and DSCR/breakeven analysis.' },
      { title: 'Machinery & Equipment Financing', description: 'Capex appraisal, repayment scheduling, and proposal preparation.' },
    ],
    benefits: [
      'Lender-ready CMA data and Detailed Project Reports',
      'Realistic evaluation of debt capacity and servicing ratios',
      'Clearer comparison of financing structures and terms',
      'Reduced documentation back-and-forth with lenders',
    ],
    whoNeedsIt: [
      'Micro, small, and medium enterprises',
      'Manufacturing units planning capacity expansion',
      'Trading and distribution businesses managing working capital',
      'Service businesses seeking structured term finance',
    ],
    industries: ['Manufacturing', 'MSMEs', 'Logistics', 'Healthcare', 'Hospitality', 'Real Estate'],
    process: [
      { step: '01', title: 'Funding Need Assessment', description: 'Quantify capital requirement, purpose, and repayment horizon.' },
      { step: '02', title: 'Financial Health Check', description: 'Review historical financials, ratios, and existing debt obligations.' },
      { step: '03', title: 'Structure Evaluation', description: 'Identify suitable facility types and scheme frameworks to evaluate.' },
      { step: '04', title: 'DPR & CMA Preparation', description: 'Prepare detailed financial projections and supporting documentation.' },
      { step: '05', title: 'Application Support', description: 'Assist with lender queries and financial clarifications.' },
      { step: '06', title: 'Post-Sanction Tracking', description: 'Support ongoing drawing power, stock statements, and renewal compliance.' },
    ],
    faqs: [
      {
        question: 'Do you guarantee loan approval, interest rates, or collateral-free eligibility?',
        answer: 'No. Credit decisions, interest rates, collateral requirements, and scheme approvals are determined solely by the lending institution and applicable guidelines. We assist with advisory, financial modeling, and documentation readiness.',
      },
    ],
  },
  {
    slug: 'startup-advisory',
    icon: 'Rocket',
    category: 'Startup Advisory',
    title: 'Startup Advisory',
    subtitle: 'Incorporation, structuring, compliance, valuation, and finance support for founders.',
    shortDescription:
      'Entity structuring, incorporation, DPIIT recognition support, fundraising readiness, accounting, and compliance.',
    overview:
      'Early decisions around entity structure, equity, taxation, and compliance affect a startup long after launch. We support founders from incorporation through growth with clear regulatory workflows and practical financial planning.',
    valueProposition:
      'Build on a compliant, investor-ready foundation so founders can focus on product and customers while maintaining clean financial governance.',
    offerings: [
      { title: 'Business Incorporation', description: 'Guidance on incorporating Private Limited Companies, LLPs, and OPCs under MCA procedures.' },
      { title: 'Entity Structuring', description: 'Comparative evaluation of entity structures based on liability, fundraising, and tax considerations.' },
      { title: 'Startup India & DPIIT Recognition', description: 'Documentation assistance for Startup India registration and DPIIT recognition applications.' },
      { title: 'Financial Planning & Budgeting', description: 'Cash burn tracking, runway modeling, and milestone-based financial budgets.' },
      { title: 'Fundraising Advisory', description: 'Financial model support, cap table review, and due-diligence readiness.' },
      { title: 'Business Plan Development', description: 'Structured financial narratives and operating assumptions for stakeholders.' },
      { title: 'Taxation & Regulatory Advisory', description: 'GST, TDS, Income Tax, and applicable ROC filing guidance.' },
      { title: 'Accounting & Bookkeeping', description: 'Clean monthly accounting aligned with startup reporting needs.' },
      { title: 'Virtual CFO for Startups', description: 'Ongoing MIS, board reporting, and financial oversight as teams scale.' },
      { title: 'Startup Valuation', description: 'Structured valuation support for equity issuance and compliance requirements.' },
      { title: 'Compliance Management', description: 'Annual ROC filings, statutory registers, and event-based MCA compliance.' },
    ],
    benefits: [
      'Clean incorporation and statutory compliance from day one',
      'Investor-ready financial records and projections',
      'Clear visibility into burn rate, runway, and key metrics',
      'Integrated tax, accounting, and advisory support',
    ],
    whoNeedsIt: [
      'First-time and repeat founders launching new ventures',
      'DPIIT-recognized startups scaling operations',
      'SaaS, D2C, and tech-enabled businesses preparing for due diligence',
      'Bootstrapped startups seeking structured financial discipline',
    ],
    industries: ['Startups', 'IT & Software', 'E-commerce', 'Healthcare', 'Education', 'NGOs & Trusts'],
    process: [
      { step: '01', title: 'Founder Consultation', description: 'Understand business vision, co-founder setup, and capital plans.' },
      { step: '02', title: 'Structure & Setup', description: 'Recommend suitable entity structure and complete incorporation steps.' },
      { step: '03', title: 'Registrations', description: 'Assist with applicable GST, PAN/TAN, Udyam, or DPIIT applications.' },
      { step: '04', title: 'Accounting & Compliance', description: 'Set up bookkeeping workflows and statutory filing calendars.' },
      { step: '05', title: 'Growth & Capital Support', description: 'Support budgeting, valuation, and fundraising documentation.' },
      { step: '06', title: 'Ongoing Advisory', description: 'Adapt compliance and financial strategy as the company matures.' },
    ],
    faqs: [
      {
        question: 'Private Limited Company vs LLP — how should founders decide?',
        answer: 'Private Limited Companies are typically preferred when raising equity investment or issuing employee stock options, while LLPs offer simpler compliance for closely held service businesses. We review your specific goals before recommending a structure.',
      },
    ],
  },
];

export function getServiceBySlug(slug) {
  return SERVICES_DATA.find((service) => service.slug === slug) || null;
}

export function getRelatedServices(currentSlug, limit = 3) {
  return SERVICES_DATA.filter((service) => service.slug !== currentSlug).slice(0, limit);
}
