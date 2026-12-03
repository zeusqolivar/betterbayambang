export interface MunicipalService {
  id: string;
  title: string;
  category: 'Business & Tax' | 'Civil Registry' | 'Health & Nutrition' | 'Social Assistance' | 'Employment & Education' | 'Safety & Documents';
  office: string;
  officeHead: string;
  contact: string;
  processingTime: string;
  feeNote: string;
  summary: string;
  requirements: string[];
  steps: string[];
  onlineUrl?: string;
  onlineLabel?: string;
}

export const MUNICIPAL_SERVICES: MunicipalService[] = [
  {
    id: 'business-permit-ibpls',
    title: 'Business Permit Application & Renewal (iBPLS)',
    category: 'Business & Tax',
    office: 'Business Permit and Licensing Office (BPLO)',
    officeHead: 'Atty. Mary Grace Agas',
    contact: '(075) 633-1011',
    processingTime: '1–2 working days (online via iBPLS)',
    feeNote: 'Per Local Revenue Code; GCash e-payment supported',
    summary:
      'Apply for a new Mayor’s Business Permit or renew an existing permit online via the DICT Integrated Business Permits and Licensing System (iBPLS), with GCash payment integration.',
    requirements: [
      'DTI Business Name / SEC / CDA Registration',
      'Barangay Business Clearance from host barangay',
      'Contract of Lease or Proof of Property Ownership',
      'Fire Safety Inspection Certificate (BFP) & Sanitary Permit (RHU)',
      'Prior year Gross Sales / Income Declaration (for renewals)',
    ],
    steps: [
      'Register or log in to the Bayambang iBPLS Online Portal.',
      'Submit application details and upload scanned supporting clearances.',
      'Wait for BPLO online assessment and Tax Order of Payment.',
      'Pay fees via Municipal Treasury Office or integrated GCash channel.',
      'Download or claim printed Mayor’s Permit at Municipal Hall.',
    ],
    onlineUrl: 'https://bpbc.ibpls.com/bayambangpangasinan/login',
    onlineLabel: 'Open iBPLS Business Permit Portal',
  },
  {
    id: 'document-management-system',
    title: 'Official Document Tracking & Records Request (ModernDMS)',
    category: 'Safety & Documents',
    office: 'Information & Communications Technology Office (ICTO)',
    officeHead: 'Ricky Bulalakaw',
    contact: 'ict@bayambang.gov.ph · (075) 633-0000',
    processingTime: 'Real-time online tracking',
    feeNote: 'Free online tracking',
    summary:
      'Track incoming and outgoing municipal communications, requests, permits, and endorsement letters routed across LGU Bayambang departments.',
    requirements: [
      'Document Tracking / Reference Number',
      'Valid ID (when claiming physical released documents)',
    ],
    steps: [
      'Open the Bayambang ModernDMS portal.',
      'Sign in or enter your assigned document tracking code.',
      'Monitor real-time routing status across offices.',
    ],
    onlineUrl: 'https://moderndms.bayambang.gov.ph',
    onlineLabel: 'Open ModernDMS Portal',
  },
  {
    id: 'civil-registry-lcro',
    title: 'Birth, Marriage & Death Certificates / Marriage License',
    category: 'Civil Registry',
    office: 'Local Civil Registry Office (LCRO)',
    officeHead: 'Ismael Malicdem Jr.',
    contact: '(075) 633-1018 · malicdemi@bayambang.gov.ph',
    processingTime: '15–30 minutes (certified true copy); 10-day posting for marriage license',
    feeNote: 'Standard municipal certification fees apply',
    summary:
      'Registration of vital events, issuance of local certified true copies, delayed registration, correction of clerical errors (R.A. 9048 / 10172), and marriage license processing.',
    requirements: [
      'Valid government-issued ID of requester or authorization letter',
      'Certificate of Live Birth / Marriage / Death details (full name, date, parents)',
      'Pre-Marriage Counseling Certificate & CENOMAR (for marriage license)',
    ],
    steps: [
      'Proceed to LCRO Window at Municipal Hall with complete details.',
      'Fill out request or registration verification slip.',
      'Pay assessed certification fee at the Municipal Treasury Office.',
      'Claim certified copy or registration receipt at LCRO.',
    ],
  },
  {
    id: 'real-property-treasury',
    title: 'Real Property Tax (Amilyar), Community Tax (Cedula) & GCash e-Payments',
    category: 'Business & Tax',
    office: 'Municipal Treasury Office (MTO)',
    officeHead: 'Charmaine Campos-Bulalakaw',
    contact: '(075) 633-1012',
    processingTime: '15–20 minutes',
    feeNote: 'As assessed; first Pangasinan LGU with GCash integration for permits, market stalls & violation tickets',
    summary:
      'Assessment and collection of Real Property Tax (RPT), Community Tax Certificate (Cedula), public market stall rentals, and traffic violation tickets.',
    requirements: [
      'Tax Declaration Number or latest Official Receipt (for RPT)',
      'Valid ID and gross income declaration (for Cedula)',
    ],
    steps: [
      'Request assessment at MTO or Municipal Assessor’s window.',
      'Settle payment at Treasury cashier or via LGU GCash payment channel.',
      'Receive official municipal receipt (OR).',
    ],
  },
  {
    id: 'aics-medical-social',
    title: 'AICS Crisis Assistance (Medical, Burial, Shelter & Transport)',
    category: 'Social Assistance',
    office: "Mayor's Action Center (MAC) & MSWDO",
    officeHead: 'Josie Niverba / Kimberly Basco-Barcello',
    contact: '(075) 633-1007 · bascol@bayambang.gov.ph',
    processingTime: 'Same-day intake & social worker assessment',
    feeNote: 'Free public service (no fees)',
    summary:
      'Financial, medical, surgical, burial, and emergency crisis assistance for indigent Bayambangueño residents, senior citizens, solo parents, and PWDs.',
    requirements: [
      'Barangay Certificate of Indigency',
      'Valid ID of claimant and beneficiary',
      'Medical Abstract / Hospital Bill / Prescriptions (for medical aid)',
      'Death Certificate & Funeral Contract (for burial aid)',
    ],
    steps: [
      "Submit requirements to the Mayor's Action Center or MSWDO intake desk.",
      'Undergo brief social case interview with MSWDO personnel.',
      'Wait for approval and disbursement schedule.',
    ],
  },
  {
    id: 'rhu-health-services',
    title: 'Primary Healthcare, Maternal Care, Immunization & Dental Services',
    category: 'Health & Nutrition',
    office: 'Rural Health Units I, II (Wawa) & III (Carungay)',
    officeHead: 'Dr. Paz Vallo / Dr. Adrienne Estrada / Dr. Roland Agbuya',
    contact: 'RHU II (Wawa): (075) 634-6763 · vallop@bayambang.gov.ph',
    processingTime: 'Walk-in / Scheduled Clinic Hours',
    feeNote: 'Free consultations, immunizations & PhilHealth-accredited services',
    summary:
      'PhilHealth-accredited primary care consultations, prenatal/maternal care, child immunization, nutrition monitoring, dental care, and barangay outreach via Komprehensibong Serbisyo sa Bayan (KSB).',
    requirements: [
      'PhilHealth Member Data Record (MDR), if applicable',
      'Patient Record Card / Mother-and-Child Booklet',
    ],
    steps: [
      'Visit nearest Rural Health Unit (RHU I Poblacion, RHU II Wawa, or RHU III Carungay) or scheduled KSB caravan in your barangay.',
      'Register at triage and consult with municipal physician/midwife.',
      'Avail free prescribed medicines when in stock.',
    ],
  },
  {
    id: 'peso-employment-bpc',
    title: 'Job Placement (PESO), TUPAD/SPES & Bayambang Polytechnic College',
    category: 'Employment & Education',
    office: 'Municipal Employment Services Office (MESO/PESO) & BPC',
    officeHead: 'Gernalyn Santos / Dr. Rafael Limueco Saygo',
    contact: '(075) 633-1008 · BPC/MTICAO: (075) 633-1010',
    processingTime: 'Walk-in & periodic recruitment schedules',
    feeNote: 'Free placement services; tuition-free BPC scholarship slots for qualified indigent students',
    summary:
      'Local and overseas job matching, DOLE TUPAD/GIP/SPES facilitation, livelihood referrals, and tuition-free degree programs (including BS Agribusiness) at Bayambang Polytechnic College.',
    requirements: [
      'Updated Resume / Bio-data and Valid ID',
      'School credentials & proof of family income (for BPC / SPES)',
    ],
    steps: [
      'Register at MESO/PESO office or attend Municipal Job Fairs.',
      'For BPC scholarships, inquire at Bayambang Polytechnic College admissions desk.',
    ],
  },
  {
    id: 'mdrrmo-safety-response',
    title: 'Disaster Preparedness, Rescue Dispatch & Flood Advisories',
    category: 'Safety & Documents',
    office: 'Municipal Disaster Risk Reduction & Management Office (MDRRMO)',
    officeHead: 'Genevieve N. Uy',
    contact: '(075) 633-1004 · Emergency #4357',
    processingTime: '24/7 Emergency Response',
    feeNote: 'Free emergency public service',
    summary:
      '24/7 emergency medical transport, flood monitoring along the Agno River & San Roque Dam releases, rescue operations, and barangay disaster training.',
    requirements: ['Direct call with exact barangay, landmark, and nature of emergency'],
    steps: [
      'Dial #4357 or (075) 633-1004 immediately during emergencies.',
      'Coordinate with your Barangay DRRMC and follow forced evacuation advisories when issued.',
    ],
  },
];
