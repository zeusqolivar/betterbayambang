export interface Hotline {
  id: string;
  label: string;
  office: string;
  number: string;
  telHref: string;
  category: 'emergency' | 'administrative' | 'health';
  notes?: string;
}

export interface Recognition {
  title: string;
  issuer: string;
  year: string;
  category: 'Governance' | 'Health & Nutrition' | 'Safety & Environment' | 'Competitiveness';
}

export const MUNICIPALITY_INFO = {
  portalName: 'BetterBayambang',
  municipality: 'Municipality of Bayambang',
  province: 'Province of Pangasinan',
  region: 'Region I (Ilocos Region)',
  classification: '1st-Class Municipality',
  congressionalDistrict: '3rd Congressional District of Pangasinan',
  zipCode: '2423',
  population2020: '129,011',
  populationNote: '2020 PSA Census (77 Barangays: 11 Urban, 66 Rural)',
  landArea: '143.94 km²',
  landAreaNote: 'Approx. 18,305 hectares along the Agno River basin',
  foundationDate: 'April 5, 1614',
  foundationProclamation: 'Presidential Proclamation No. 131 (March 24, 2011)',
  historicalTitle: '5th Capital of the First Philippine Republic (Nov. 12, 1899)',
  address: 'Municipal Hall, Roxas St., Zone II, Bayambang, Pangasinan 2423',
  trunkline: '(075) 633-0000',
  email: 'info@bayambang.gov.ph',
  officialWebsite: 'https://bayambang.gov.ph',
  officialFacebook: 'https://www.facebook.com/BalonBayambang',
  eServices: {
    onlineBusinessPermit: 'https://bpbc.ibpls.com/bayambangpangasinan/login',
    documentManagement: 'https://moderndms.bayambang.gov.ph',
    citizensCharter: 'https://bayambang.gov.ph/citizens-charter/',
  },
  betterGov: {
    directoryUrl: 'https://lgu.bettergov.ph',
    guideUrl: 'https://lgu.bettergov.ph/guide',
    repoSlug: 'betterbayambang',
    domainStatus: 'No custom domain configured yet (deployable on Vercel, Netlify, or GitHub Pages)',
    recommendedFutureDomain: 'betterbayambang.org',
  },
} as const;

export const HOTLINES: Hotline[] = [
  {
    id: 'emergency-short',
    label: 'Municipal Emergency Shortcode',
    office: 'LGU Emergency Dispatch (Smart/PLDT/Sun)',
    number: '#4357',
    telHref: 'tel:#4357',
    category: 'emergency',
    notes: 'Local emergency hotline routing to rescue and safety units',
  },
  {
    id: 'mdrrmo',
    label: 'MDRRMO Rescue & Disaster Desk',
    office: 'Municipal Disaster Risk Reduction & Management Office',
    number: '(075) 633-1004',
    telHref: 'tel:+63756331004',
    category: 'emergency',
    notes: 'Flood, typhoon, and emergency response coordination',
  },
  {
    id: 'bpso',
    label: 'Public Safety & Traffic (BPSO)',
    office: 'Bayambang Public Safety Office',
    number: '(075) 633-1003',
    telHref: 'tel:+63756331003',
    category: 'emergency',
    notes: 'Traffic enforcement, public safety, and ordinance compliance',
  },
  {
    id: 'trunkline',
    label: 'Municipal Hall Trunkline',
    office: 'Municipal Government of Bayambang',
    number: '(075) 633-0000',
    telHref: 'tel:+63756330000',
    category: 'administrative',
    notes: 'General switchboard · Mon–Fri, 8:00 AM – 5:00 PM',
  },
  {
    id: 'mayor-office',
    label: 'Office of the Mayor',
    office: 'Local Chief Executive',
    number: '(075) 633-1001',
    telHref: 'tel:+63756331001',
    category: 'administrative',
  },
  {
    id: 'mac',
    label: "Mayor's Action Center",
    office: 'Citizen Assistance & AICS Desk',
    number: '(075) 633-1007',
    telHref: 'tel:+63756331007',
    category: 'administrative',
    notes: 'Medical, burial, and crisis assistance referrals',
  },
  {
    id: 'lcro',
    label: 'Local Civil Registry (LCRO)',
    office: 'Birth, Marriage & Death Certificates',
    number: '(075) 633-1018',
    telHref: 'tel:+63756331018',
    category: 'administrative',
  },
  {
    id: 'bplo',
    label: 'Business Permits & Licensing (BPLO)',
    office: 'Business Permits & Renewal',
    number: '(075) 633-1011',
    telHref: 'tel:+63756331011',
    category: 'administrative',
  },
  {
    id: 'rhu2',
    label: 'Rural Health Unit II (Wawa)',
    office: 'Municipal Health Services',
    number: '(075) 634-6763',
    telHref: 'tel:+63756346763',
    category: 'health',
  },
];

export const RECOGNITIONS: Recognition[] = [
  {
    title: 'ISO 9001:2015 Recertification (Quality Management System)',
    issuer: 'Certification International / 2nd Surveillance Audit',
    year: '2026',
    category: 'Governance',
  },
  {
    title: 'Silver Award — GSIS Seal of Protection',
    issuer: 'Government Service Insurance System (GSIS)',
    year: '2026',
    category: 'Governance',
  },
  {
    title: 'Seal of Good Local Governance (SGLG) Awardee',
    issuer: 'Department of the Interior and Local Government (DILG)',
    year: '2024',
    category: 'Governance',
  },
  {
    title: 'COA Unmodified Opinion (Clean Audit)',
    issuer: 'Commission on Audit (COA)',
    year: '2024',
    category: 'Governance',
  },
  {
    title: 'Full Disclosure Policy (FDP) & Good Financial Housekeeping',
    issuer: 'DILG',
    year: '2024',
    category: 'Governance',
  },
  {
    title: 'CROWN Award (Consistent Regional Outstanding Winner in Nutrition)',
    issuer: 'National Nutrition Council (NNC)',
    year: '2025',
    category: 'Health & Nutrition',
  },
  {
    title: '5-Time Gawad KALASAG Awardee',
    issuer: 'National Disaster Risk Reduction and Management Council',
    year: '2025',
    category: 'Safety & Environment',
  },
  {
    title: 'Solid Waste Enforcement & Green Governance Excellence Awards',
    issuer: 'DENR–EMB Ilocos Region',
    year: '2025',
    category: 'Safety & Environment',
  },
  {
    title: 'Top 5 Most Business-Friendly & Economically Competitive LGU (1st–2nd Class)',
    issuer: 'Philippine Chamber of Commerce and Industry (PCCI) / DTI CMCI',
    year: '2024',
    category: 'Competitiveness',
  },
];
