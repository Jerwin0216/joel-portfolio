export interface Demographics {
  rank: { name: string; count: number; percentage: number }[];
  age: { name: string; count: number; percentage: number }[];
  nationality: { name: string; count: number; percentage: number }[];
}

export interface HeatmapItem {
  category: string;
  seniorOfficer: number;
  juniorOfficer: number;
  ratings: number;
  cadet: number;
  overall: number;
  trend: string; // e.g. "▲ +7%"
}

export interface FreeTextTheme {
  rank: number;
  theme: string;
  percentage: number;
  mentions: number;
  description: string;
}

export interface ValidationRecord {
  id: string;
  vessel: string;
  company: string;
  respondents: number;
  extremeAnswerConcentration: number; // percentage (0 to 100)
  adjStdDev: number; // variance measure (0 to 5.4)
  qpm: number; // Questions Per Minute (speed)
  verdict: 'Sound' | 'Needs Review' | 'Unsound';
  remarks: string;
}

export const DEMOGRAPHICS_DATA: Demographics = {
  rank: [
    { name: 'Ratings', count: 587, percentage: 35 },
    { name: 'Junior officer', count: 499, percentage: 30 },
    { name: 'Senior officer', count: 445, percentage: 27 },
    { name: 'Cadet', count: 131, percentage: 8 }
  ],
  age: [
    { name: 'Less than 20', count: 16, percentage: 1 },
    { name: '21-30', count: 452, percentage: 27 },
    { name: '31-40', count: 579, percentage: 35 },
    { name: '41-50', count: 392, percentage: 24 },
    { name: '51-60', count: 201, percentage: 12 },
    { name: '61 and above', count: 19, percentage: 1 }
  ],
  nationality: [
    { name: 'Indian subcontinent', count: 783, percentage: 47 },
    { name: 'Southeast Asia', count: 691, percentage: 42 },
    { name: 'Europe', count: 131, percentage: 8 },
    { name: 'Eastern Europe', count: 37, percentage: 2 },
    { name: 'Other', count: 18, percentage: 1 }
  ]
};

export const HEATMAP_DATA: HeatmapItem[] = [
  {
    category: 'Relationship with the company',
    seniorOfficer: 49,
    juniorOfficer: 48,
    ratings: 65,
    cadet: 65,
    overall: 57,
    trend: '▲ +7%'
  },
  {
    category: 'Relationship with your nearest supervisor',
    seniorOfficer: 73,
    juniorOfficer: 53,
    ratings: 66,
    cadet: 70,
    overall: 66,
    trend: '▲ +4%'
  },
  {
    category: 'Relationship with your team',
    seniorOfficer: 74,
    juniorOfficer: 60,
    ratings: 69,
    cadet: 69,
    overall: 68,
    trend: '▲ +3%'
  },
  {
    category: 'Your job and daily work',
    seniorOfficer: 54,
    juniorOfficer: 53,
    ratings: 66,
    cadet: 65,
    overall: 59,
    trend: '▼ −1%'
  },
  {
    category: 'General well-being',
    seniorOfficer: 44,
    juniorOfficer: 38,
    ratings: 51,
    cadet: 52,
    overall: 46,
    trend: '▲ +6%'
  }
];

export const FREE_TEXT_THEMES: FreeTextTheme[] = [
  {
    rank: 1,
    theme: 'Operational and resource standards',
    percentage: 52.7,
    mentions: 422,
    description: 'Crew report concerns regarding availability and consistency of tools, spare parts, PPE, and connectivity. These gaps impact operational efficiency, safety, and daily work onboard.'
  },
  {
    rank: 2,
    theme: 'Crew management and communication',
    percentage: 41.9,
    mentions: 336,
    description: 'Delays in communication from crewing teams, unclear planning around sign-on/off, and lack of timely updates. These contribute to onboard uncertainty and reduced confidence in shore support.'
  },
  {
    rank: 3,
    theme: 'Leadership and workplace culture',
    percentage: 33.6,
    mentions: 269,
    description: 'Concerns about leadership behavior inconsistency, lack of respect, and professionalism. Feedback signals a need for alignment with core company values and a more supportive environment.'
  },
  {
    rank: 4,
    theme: 'Promotion delays and inequality',
    percentage: 22.8,
    mentions: 183,
    description: 'Promotion processes perceived as slow and lacking transparency, with concerns around fairness, potential favoritism, and limited correlation between performance and upward pathways.'
  },
  {
    rank: 5,
    theme: 'Training and development',
    percentage: 22.6,
    mentions: 181,
    description: 'Clear demand for structured training programs, technical upskilling, and defined career pathways, emphasizing hands-on learning on-the-job.'
  },
  {
    rank: 6,
    theme: 'Health benefits and welfare',
    percentage: 22.0,
    mentions: 176,
    description: 'Requests for improvements in medical coverage, HMO usability, overall welfare support, and clearer guidance for handling medical-related issues.'
  },
  {
    rank: 7,
    theme: 'Salary concerns',
    percentage: 19.6,
    mentions: 157,
    description: 'Compensation remains key, with feedback highlighting the need for more competitive pay, clearer structures, and better alignment with market benchmarks.'
  },
  {
    rank: 8,
    theme: 'Rest-hour violations and workloads',
    percentage: 19.1,
    mentions: 153,
    description: 'Workload pressure and challenges with rest-hour compliance, creating fatigue, under-manning concerns, and long-term sustainability risks.'
  },
  {
    rank: 9,
    theme: 'Equality and inclusivity',
    percentage: 13.2,
    mentions: 106,
    description: 'Perceived differences in treatment across nationalities, calling for stronger inclusivity, fairness, and improved cultural integration onboard.'
  },
  {
    rank: 10,
    theme: 'Provisioning and food quality',
    percentage: 9.6,
    mentions: 77,
    description: 'Food quality, variety, and consistency across vessels impact morale. Crew requests higher provisioning standards and fresh-produce consistency.'
  }
];

export const VALIDATION_MOCK_DATA: ValidationRecord[] = [
  { id: 'V-101', vessel: 'Torm Agnes', company: 'TORM A/S', respondents: 26, extremeAnswerConcentration: 24, adjStdDev: 1.8, qpm: 12.4, verdict: 'Sound', remarks: 'Normal distribution. High variation and consistent timing indicate honest, organic response patterns.' },
  { id: 'V-102', vessel: 'Torm Agnete', company: 'TORM A/S', respondents: 32, extremeAnswerConcentration: 35, adjStdDev: 1.4, qpm: 10.1, verdict: 'Sound', remarks: 'Good variance. Satisfies all baseline statistical integrity checks.' },
  { id: 'V-103', vessel: 'Torm Alexandra', company: 'TORM A/S', respondents: 28, extremeAnswerConcentration: 41, adjStdDev: 1.2, qpm: 8.5, verdict: 'Sound', remarks: 'No validation alerts. Strong reliability coefficient.' },
  { id: 'V-104', vessel: 'Torm Alice', company: 'TORM A/S', respondents: 30, extremeAnswerConcentration: 29, adjStdDev: 1.9, qpm: 9.8, verdict: 'Sound', remarks: 'Highly reliable dataset. Consistent answer duration observed.' },
  { id: 'V-105', vessel: 'Torm Anabel', company: 'TORM A/S', respondents: 22, extremeAnswerConcentration: 91, adjStdDev: 0.22, qpm: 28.5, verdict: 'Unsound', remarks: 'Extremely high extreme-answers (91% strongly agree) paired with near-zero variation (0.22 AdjStdDev). High speed suggests non-participative copying or forced submission.' },
  { id: 'V-106', vessel: 'Torm Diana', company: 'TORM A/S', respondents: 24, extremeAnswerConcentration: 86, adjStdDev: 0.31, qpm: 32.1, verdict: 'Unsound', remarks: 'Flagged for pattern duplication. 86% extreme concentration and AdjStdDev is 0.31, below the 0.5 threshold. Responses submitted in rapid sequence (32 QPM).' },
  { id: 'V-107', vessel: 'Torm Astrid', company: 'TORM A/S', respondents: 35, extremeAnswerConcentration: 61, adjStdDev: 0.72, qpm: 16.4, verdict: 'Needs Review', remarks: 'Marginal alert. Elevated extreme concentration (61%) but variation is still above the absolute critical limit. Worth checking for local facilitator influence.' },
  { id: 'V-108', vessel: 'Torm Daphne', company: 'TORM A/S', respondents: 41, extremeAnswerConcentration: 58, adjStdDev: 0.68, qpm: 18.2, verdict: 'Needs Review', remarks: 'Slightly high agreement. Standard deviation is acceptable, but average response speed is higher than average.' },
  { id: 'V-109', vessel: 'Torm Dagmar', company: 'TORM A/S', respondents: 19, extremeAnswerConcentration: 83, adjStdDev: 0.28, qpm: 25.4, verdict: 'Unsound', remarks: 'Low variation (0.28 AdjStdDev) combined with high extreme answers (83%). Typical sign of straight-lining.' },
  { id: 'V-110', vessel: 'Berge Kuju', company: 'Berge Bulk', respondents: 222, extremeAnswerConcentration: 16, adjStdDev: 2.1, qpm: 7.2, verdict: 'Sound', remarks: 'Large population with perfectly organic distribution and high variation (2.1 AdjStdDev). No validation concerns.' }
];

export interface WorkExperience {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  skills: string[];
}

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    role: 'Data Analyst & Operations Performance Analyst',
    company: 'FX Primus',
    location: 'Philippines / Cyprus HQ (Remote)',
    period: 'Mar 2020 – Mar 2025',
    bullets: [
      'Architected and maintained multi-page Power BI dashboards and KPI scorecards monitoring SLA compliance, operational throughput, and business-critical performance metrics.',
      'Engineered automated data validation and reconciliation workflows, replacing manual processes with systematic quality controls that reduced reporting error rates and analyst overhead.',
      'Designed and delivered structured executive performance reports for weekly and monthly management review cycles, ensuring consistency and alignment across remote teams.',
      'Extracted, cleansed, and transformed large-scale operational datasets using Power Query and SQL to enable trend analysis, anomaly identification, and evidence-based decision support.',
      'Developed 20+ custom DAX measures covering revenue KPIs, operational efficiency metrics, and variance analysis across Power BI reporting solutions.'
    ],
    skills: ['Power BI', 'DAX', 'SQL', 'Power Query', 'Data Governance', 'KPI Frameworks']
  },
  {
    role: 'Procurement & Inventory Data Analyst',
    company: "Shoemaker's Inc.",
    location: 'Marikina City, Philippines',
    period: 'Oct 2019 – Mar 2020',
    bullets: [
      'Analyzed procurement, inventory, and logistics data to surface operational inefficiencies, map demand patterns, and support supply chain decision-making.',
      'Built Excel-based KPI trackers and reporting dashboards for inventory control, supplier performance monitoring, and replenishment planning.',
      'Conducted root cause analysis on supply chain discrepancies using Lean Six Sigma methodology, reducing reconciliation time and improving data accuracy across records.'
    ],
    skills: ['Advanced Excel', 'Lean Six Sigma', 'Inventory Analytics', 'Root Cause Analysis']
  },
  {
    role: 'Buying & Inventory Analytics Assistant',
    company: 'Waltermart Inc. (Head Office)',
    location: 'Quezon City, Philippines',
    period: 'May 2019 – Oct 2019',
    bullets: [
      'Cleaned, structured, and analyzed large procurement and inventory datasets using Advanced Excel to enable reliable KPI reporting for the senior buying team.',
      'Identified sales velocity trends for fast-moving and slow-moving SKUs, informing data-driven promotional planning and sourcing strategies.',
      'Standardized data validation processes and reporting templates, improving data entry accuracy across the buying division.'
    ],
    skills: ['Excel 365', 'Data Cleansing', 'SKU Velocity', 'Process Standardization']
  }
];
