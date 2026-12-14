import annualBudgetRecords from './live/budgets.json';
import procurementRecords from './live/procurement.json';

export interface AnnualBudget {
  fiscalYear: number;
  totalAmount: number;
  generalFund?: number;
  specialEconomicEnterprise?: number;
  legalBasis: string;
  status: string;
  sourceUrl: string;
}

export interface SomaAllocation {
  program: string;
  sector: 'Education' | 'Health' | 'Social Protection' | 'Agriculture' | 'Infrastructure' | 'Safety & DRRM';
  amountLabel: string;
  amountValue: number;
  fundingSource: string;
  details: string;
}

export interface ProcurementItem {
  id: string;
  type: 'Notice of Award' | 'Invitation to Bid' | 'Annual Procurement Plan';
  date: string;
  title: string;
  officeOrScope: string;
  sourceUrl: string;
}

function isProcurementType(value: string): value is ProcurementItem['type'] {
  return value === 'Notice of Award' || value === 'Invitation to Bid' || value === 'Annual Procurement Plan';
}

export const ANNUAL_BUDGETS: AnnualBudget[] = annualBudgetRecords.map((budget) => ({
  fiscalYear: budget.fiscalYear,
  totalAmount: budget.totalAmount,
  generalFund: 'generalFund' in budget ? budget.generalFund : undefined,
  specialEconomicEnterprise: 'specialEconomicEnterprise' in budget ? budget.specialEconomicEnterprise : undefined,
  legalBasis: budget.legalBasis,
  status: budget.status,
  sourceUrl: budget.sourceUrl,
}));

export const PROCUREMENT_ITEMS: ProcurementItem[] = procurementRecords.map((item) => {
  if (!isProcurementType(item.type)) {
    throw new Error(`Unknown procurement type in live data: ${item.type}`);
  }
  return {
    id: item.id,
    type: item.type,
    date: item.date,
    title: item.title,
    officeOrScope: item.officeOrScope,
    sourceUrl: item.sourceUrl,
  };
});

// Verified figures directly from Bayambang SOMA 2026 & Municipal Ordinances
export const SOMA_HIGHLIGHT_FUNDING: SomaAllocation[] = [
  {
    program: 'Bayambang Polytechnic College (BPC) New Campus & Site Acquisition',
    sector: 'Education',
    amountLabel: '₱308,000,000',
    amountValue: 308000000,
    fundingSource: 'Development Bank of the Philippines (DBP) Loan Agreement (Ratified by Ordinance)',
    details: 'Design-and-build construction of expanded BPC campus supporting 1,085+ tuition-free scholars from low-income Bayambangueño families.',
  },
  {
    program: 'San Gabriel II–Pantol Farm-to-Market Road (Phase 2 & Road Concreting)',
    sector: 'Agriculture',
    amountLabel: '₱319,180,000',
    amountValue: 319180000,
    fundingSource: '80% World Bank Grant (₱126.478M) · 10% DA-PRDP · 10% LGU Counterpart',
    details: 'Flagship agricultural connectivity corridor serving southern farming barangays without municipal debt.',
  },
  {
    program: '442-Meter Wawa Bridge Construction',
    sector: 'Infrastructure',
    amountLabel: '₱300,000,000',
    amountValue: 300000000,
    fundingSource: 'Department of Public Works and Highways (DPWH) National Grant',
    details: 'Major river crossing connecting western barangays at zero direct municipal expenditure.',
  },
  {
    program: 'Onion Cold Storage Facilities (Nalsian Norte & Amancosiling Sur)',
    sector: 'Agriculture',
    amountLabel: '₱40,000,000',
    amountValue: 40000000,
    fundingSource: 'Department of Agriculture (DA)',
    details: 'Post-harvest preservation infrastructure for Bayambang onion and high-value crop farmers.',
  },
  {
    program: 'Hybrid & Inbred Palay Seeds Distribution (7,483 Bags)',
    sector: 'Agriculture',
    amountLabel: '₱36,738,000',
    amountValue: 36738000,
    fundingSource: 'DA / LGU Agricultural Modernization Convergence',
    details: 'Direct input support benefiting 6,400 local rice farmers across Bayambang.',
  },
  {
    program: 'Employment Assistance (TUPAD, GIP, SPES & SLP)',
    sector: 'Social Protection',
    amountLabel: '₱26,300,000+',
    amountValue: 26300000,
    fundingSource: 'DOLE / DSWD / LGU Counterpart Programs',
    details: 'Emergency employment, youth internship, and sustainable livelihood grants for Bayambangueño families.',
  },
  {
    program: 'Peace & Order Operations (MPS & BPATs)',
    sector: 'Safety & DRRM',
    amountLabel: '₱19,870,000',
    amountValue: 19870000,
    fundingSource: 'FY 2025 Municipal General Fund (up from ₱14.98M in 2024)',
    details: 'Supports Municipal Police Station operations, BPATs, and community-oriented policing.',
  },
  {
    program: 'Special Education Fund (SEF) & School Modernization',
    sector: 'Education',
    amountLabel: '₱8,400,000',
    amountValue: 8400000,
    fundingSource: 'SEF + Mayor Personal Salary Donation (₱7,308,000)',
    details: '57 Smart TVs, photocopiers, Brigada Eskwela supplies across 57 public schools, plus ₱2.3M/yr free school supplies for 51,000+ pupils.',
  },
  {
    program: 'Free Medical Services & Surgical Assistance (KSB + RHUs + MAC)',
    sector: 'Health',
    amountLabel: '₱10,492,590',
    amountValue: 10492590,
    fundingSource: 'Municipal Health & MSWDO/MAC Programs',
    details: '₱7.028M in free consultations, immunizations & missions across 6 RHUs + ₱3.464M direct surgical/medical aid for 340 patients.',
  },
  {
    program: 'AICS Crisis Assistance (Medical, Burial, Shelter & Transport)',
    sector: 'Social Protection',
    amountLabel: '₱4,183,000',
    amountValue: 4183000,
    fundingSource: "Mayor's Action Center & MSWDO (Jul 2024 – Jun 2025)",
    details: 'Direct social protection assistance delivered to 3,080 Bayambangueño beneficiaries.',
  },
];
