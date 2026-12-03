export interface MajorProject {
  title: string;
  sector: 'Infrastructure' | 'Education' | 'Agriculture' | 'Health & Social' | 'Clean Energy & Environment' | 'Tourism & Economy';
  status: 'Completed' | 'Ongoing' | 'Pipeline';
  location: string;
  funding: string;
  impact: string;
}

export interface NewsItem {
  date: string;
  title: string;
  excerpt: string;
  sourceUrl: string;
  tag: string;
}

export const BPRP_METRICS = {
  title: 'Bayambang Poverty Reduction Action Plan (BPRP 2018–2028)',
  baseline2015: '24.5%',
  latestPsa2021: '19.4%',
  reduction: '−5.1 percentage points',
  fourPsGraduated2022to2025: '4,821 families',
  fourPsGraduatedLatestYear: '2,804 beneficiaries (Highest in Region I)',
  ksbTotalBeneficiariesSince2022: '66,564 residents across all 77 barangays',
};

export const MAJOR_PROJECTS: MajorProject[] = [
  {
    title: 'Bayambang Polytechnic College (BPC) New Campus',
    sector: 'Education',
    status: 'Ongoing',
    location: 'Bayambang, Pangasinan',
    funding: '₱308,000,000 (DBP Loan)',
    impact: 'Expands tuition-free college access for 1,085+ students from low-income Bayambangueño families, including BS Agribusiness.',
  },
  {
    title: 'San Gabriel II – Pantol Farm-to-Market Road (Phase 2)',
    sector: 'Agriculture',
    status: 'Ongoing',
    location: 'Brgy. San Gabriel 2nd to Brgy. Pantol',
    funding: '₱319,180,000 (80% World Bank Grant, 10% DA-PRDP, 10% LGU)',
    impact: 'Modernizes agricultural transport corridor and cuts post-harvest travel time for southern rice and vegetable farms.',
  },
  {
    title: '442-Meter Wawa Bridge',
    sector: 'Infrastructure',
    status: 'Ongoing',
    location: 'Brgy. Wawa',
    funding: '~₱300,000,000 (DPWH National Grant)',
    impact: 'Strengthens inter-barangay connectivity across the Agno River basin at zero cost to municipal taxpayers.',
  },
  {
    title: 'BYB Metro (Bayambang Commercial-Residential Township & Blue Sky Theme Park)',
    sector: 'Tourism & Economy',
    status: 'Ongoing',
    location: 'Brgy. Bani (67 hectares)',
    funding: '₱2,500,000,000 Township Investment',
    impact: 'Positions southern Pangasinan as a commercial, tourism, and employment hub alongside St. Vincent Ferrer Prayer Park.',
  },
  {
    title: 'Onion Cold Storage Facilities',
    sector: 'Agriculture',
    status: 'Ongoing',
    location: 'Brgy. Nalsian Norte & Brgy. Amancosiling Sur',
    funding: '₱40,000,000 (Department of Agriculture)',
    impact: 'Prevents post-harvest spoilage and stabilizes farm-gate prices for Bayambang onion growers.',
  },
  {
    title: '10MW Solar Power Plant Partnership',
    sector: 'Clean Energy & Environment',
    status: 'Pipeline',
    location: 'Bayambang, Pangasinan',
    funding: 'CS First Green AID & CENPELCO Partnership',
    impact: 'Advances renewable energy capacity and lower carbon footprint for local households and businesses.',
  },
  {
    title: 'New Bayambang Central Terminal & Bagsakan Center',
    sector: 'Infrastructure',
    status: 'Completed',
    location: 'Poblacion Area',
    funding: 'Municipal Capital Outlay',
    impact: 'Decongests town center traffic and centralizes agricultural wholesale trading.',
  },
  {
    title: 'MSWDO & ECCD Building + Public Market & Plaza Modernization',
    sector: 'Health & Social',
    status: 'Completed',
    location: 'Brgy. Magsaysay & Public Market',
    funding: 'Municipal Infrastructure Fund',
    impact: 'Improves social welfare intake space, early childhood development facilities, and adds 70 MSME kiosks + parking.',
  },
  {
    title: 'Komprehensibong Serbisyo sa Bayan (KSB) Year 9 Caravan',
    sector: 'Health & Social',
    status: 'Ongoing',
    location: 'All 77 Barangays',
    funding: 'Municipal General Fund & RHU Network',
    impact: 'Delivered free medical, dental, civil registry, and social services directly to 66,564+ residents since 2022.',
  },
];

export const LATEST_NEWS: NewsItem[] = [
  {
    date: '2026-11-21',
    title: 'ISO 9001:2015 Recertification: “ISO Certification Is Our Quiet Revolution”',
    excerpt:
      'Bayambang retains its ISO 9001:2015 Quality Management System certification, affirming standardized frontline public service across municipal departments.',
    sourceUrl: 'https://bayambang.gov.ph/iso-90012015-recertification-mayor-nina-iso-certification-is-our-quiet-revolution/',
    tag: 'Governance',
  },
  {
    date: '2026-11-21',
    title: 'Bayambang Receives Silver Award at 2026 GSIS Seal of Protection',
    excerpt:
      'Recognized through the General Services Office for safeguarding municipal public assets and ensuring transparent asset insurance coverage.',
    sourceUrl: 'https://bayambang.gov.ph/bayambang-tumanggap-ng-silver-award-sa-2026-gsis-seal-of-protection/',
    tag: 'Awards',
  },
  {
    date: '2026-11-21',
    title: 'KSB Year 9 Brings Free Municipal Services to Manambong Norte, Sur, and Parte',
    excerpt:
      'Komprehensibong Serbisyo sa Bayan continues its 9th year of bringing medical consultations, civil registry, and social welfare desks directly to barangays.',
    sourceUrl: 'https://bayambang.gov.ph/ksb-year-9-muling-nagbigay-ng-serbisyo-sa-manambong-norte-sur-at-parte/',
    tag: 'Public Service',
  },
  {
    date: '2026-11-21',
    title: 'Corn-Onion-Rice Farmers Associations Train on Nursery Operations',
    excerpt:
      'Municipal Agriculture Office conducts technical nursery management orientation to boost resilience and yield for local crop clusters.',
    sourceUrl: 'https://bayambang.gov.ph/corn-onion-rice-farmers-assoc-sumabak-sa-orientation-sa-pagpapatakbo-ng-nursery/',
    tag: 'Agriculture',
  },
];

export const HERITAGE_HIGHLIGHTS = [
  {
    title: 'Pre-Spanish Settlement & 1614 Foundation',
    detail:
      'Originally known as Malunguey (or Balunguey) along the fertile Agno River, Bayambang became a visita in 1614 and was officially declared founded April 5, 1614 via Presidential Proclamation No. 131.',
  },
  {
    title: '5th Capital of the First Philippine Republic',
    detail:
      'On November 12, 1899, President Emilio Aguinaldo declared Bayambang the fifth capital of the First Philippine Republic. Its railway station also served as the printing site of Antonio Luna’s La Independencia, while Jose Palma penned the lyrics of the Philippine National Anthem in then-barrio Bautista.',
  },
  {
    title: 'St. Vincent Ferrer Prayer Park (World’s Tallest Bamboo Sculpture)',
    detail:
      'Located in Barangay Bani, the 50.23-meter statue of Bayambang’s patron saint holds a Guinness World Record as the tallest bamboo sculpture in the world.',
  },
  {
    title: 'Malangsi Fish-tival & Longest Barbecue (8 km)',
    detail:
      'Celebrated every April with Kalutan ed Dalan honoring freshwater fish (malangsi), Bayambang set the 2014 Guinness World Record for the Longest Barbecue Grill spanning 8 kilometers.',
  },
];
