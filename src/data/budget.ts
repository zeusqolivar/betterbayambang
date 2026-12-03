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

export const ANNUAL_BUDGETS: AnnualBudget[] = [
  {
    fiscalYear: 2026,
    totalAmount: 711381782.69,
    generalFund: 637691050.92,
    specialEconomicEnterprise: 73690731.77,
    legalBasis: 'Approved by Sangguniang Bayan & declared operative by Sangguniang Panlalawigan of Pangasinan (Feb 23, 2026)',
    status: 'Operative (FY 2026)',
    sourceUrl: 'https://bayambang.gov.ph/',
  },
  {
    fiscalYear: 2025,
    totalAmount: 651584937.22,
    legalBasis: 'Sangguniang Panlalawigan Resolution No. 43-2025 (General Fund + Special Economic Enterprise)',
    status: 'Enacted (FY 2025)',
    sourceUrl: 'https://bayambang.gov.ph/',
  },
];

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

export const PROCUREMENT_ITEMS: ProcurementItem[] = [
  {
    id: 'itb-2026-12-22',
    type: 'Invitation to Bid',
    date: '2026-12-02',
    title: 'Invitation to Bid for the Month of December 22, 2026',
    officeOrScope: 'Bids and Awards Committee (BAC)',
    sourceUrl: 'https://bayambang.gov.ph/invitation_to_bid/invitation-to-bid-for-the-month-of-december-22-2026/',
  },
  {
    id: 'noa-36130',
    type: 'Notice of Award',
    date: '2026-11-12',
    title: 'Supply, Delivery, Installation, and Commissioning of Inverter Type Air Conditioning Units (IAS, Agriculture Office, and Engineering Office) (Re-bid)',
    officeOrScope: 'IAS, Agriculture & Engineering Offices',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/supply-delivery-installation-and-commissioning-of-inverter-type-air-conditioning-units-ias-agriculture-office-and-engineering-office-re-bid/',
  },
  {
    id: 'noa-36111',
    type: 'Notice of Award',
    date: '2026-11-12',
    title: 'Delivery of Supplies & Installation of CCTV Cameras for MSWD/DSWD and Training Center Building',
    officeOrScope: 'MSWDO & Training Center',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/delivery-of-supplies-installation-of-cctv-cameras-for-mswd-dswd-and-training-center-building/',
  },
  {
    id: 'noa-35301',
    type: 'Notice of Award',
    date: '2026-11-09',
    title: 'Road Widening of Bonifacio Street at Brgy. Zone II (Negotiated)',
    officeOrScope: 'Infrastructure · Brgy. Zone II',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/road-widening-of-bonifacio-street-at-brgy-zone-ii-negotiated/',
  },
  {
    id: 'noa-35167',
    type: 'Notice of Award',
    date: '2026-11-09',
    title: 'Purchase of IT Equipment for Various Offices and Various Public Schools in Bayambang (Re-bid)',
    officeOrScope: 'ICTO & Public Schools',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/purchase-of-it-equipment-for-various-offices-and-various-public-school-in-bayambang-re-bid/',
  },
  {
    id: 'noa-34893',
    type: 'Notice of Award',
    date: '2026-10-29',
    title: 'Purchase of Grass Cutter (4-Stroke) and Chainsaw for 77 Barangays (Negotiated)',
    officeOrScope: 'All 77 Barangays',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/purchase-of-grass-cutter-4-stroke-and-chainsaw-for-77-barangays-negotiated/',
  },
  {
    id: 'itb-2026-11-16',
    type: 'Invitation to Bid',
    date: '2026-10-27',
    title: 'Invitation to Bid for the Month of November 16, 2026',
    officeOrScope: 'Bids and Awards Committee (BAC)',
    sourceUrl: 'https://bayambang.gov.ph/invitation_to_bid/invitation-to-bid-for-the-month-of-november-16-2026/',
  },
  {
    id: 'noa-33684',
    type: 'Notice of Award',
    date: '2026-10-15',
    title: 'Purchase of Perishable Goods for Supplementary Feeding Program (SFP) 16th Cycle Implementation (C.Y. 2026–2027)',
    officeOrScope: 'MSWDO / Child Nutrition',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/purchase-of-perishable-goods-for-sfp-16th-cycle-implementation-c-y-2026-2027-negotiated/',
  },
  {
    id: 'noa-33678',
    type: 'Notice of Award',
    date: '2026-10-15',
    title: 'Purchase of Textbooks for Bayambang Polytechnic College (BPC) (Negotiated)',
    officeOrScope: 'Bayambang Polytechnic College',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/purchase-of-text-books-for-bayambang-polytechnic-college-bpc-negotiated/',
  },
  {
    id: 'noa-33351',
    type: 'Notice of Award',
    date: '2026-10-14',
    title: 'Procurement of Premium Rice (RBL) for Assistance to Indigent Individuals or Families (AIIF) — Rice Distribution Project',
    officeOrScope: 'MSWDO / Social Welfare',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/procurement-of-premium-rice-rbl-for-the-assistance-to-indigent-individuals-or-families-aiif-food-assistance-rice-distribution-project/',
  },
  {
    id: 'itb-sagip-saka',
    type: 'Invitation to Bid',
    date: '2026-10-01',
    title: 'Invitation for Negotiated Procurement (Sagip Saka Act — R.A. 11321)',
    officeOrScope: 'Local Farmers & Cooperatives',
    sourceUrl: 'https://bayambang.gov.ph/invitation_to_bid/invitation-for-negotiated-procurement-sagip-saka-act-11321/',
  },
  {
    id: 'noa-33632',
    type: 'Notice of Award',
    date: '2026-09-29',
    title: 'Construction of Multi-Purpose Covered Court (Brgy. Sancagulis)',
    officeOrScope: 'Infrastructure · Brgy. Sancagulis',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/construction-of-multi-purpose-covered-court-brgy-sancagulis/',
  },
  {
    id: 'noa-33071',
    type: 'Notice of Award',
    date: '2026-09-23',
    title: 'Procurement of Brand New Glass Bottle Crusher Machine for ESWMO (Re-bid)',
    officeOrScope: 'Solid Waste Management (ESWMO)',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/procurement-of-brand-new-glass-bottle-crusher-machine-for-eswmo-re-bid/',
  },
  {
    id: 'noa-33065',
    type: 'Notice of Award',
    date: '2026-09-23',
    title: 'Procurement of Outboard Motor for MDRRMO',
    officeOrScope: 'Disaster Response (MDRRMO)',
    sourceUrl: 'https://bayambang.gov.ph/notice_of_award/procurement-of-outboard-motor-for-mdrrmo/',
  },
  {
    id: 'app-2026-supp2',
    type: 'Annual Procurement Plan',
    date: '2026-07-30',
    title: 'Supplemental Annual Procurement Plan (APP) No. 2 for FY 2026',
    officeOrScope: 'Municipal Government of Bayambang',
    sourceUrl: 'https://bayambang.gov.ph/app_2026/supplemental-annual-procurement-plan-no-2-for-fy-2026/',
  },
];
