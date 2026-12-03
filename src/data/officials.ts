export interface ExecutiveOfficial {
  name: string;
  role: string;
  office: string;
  term: string;
  phone?: string;
  email?: string;
  bio: string;
}

export interface SangguniangBayanMember {
  name: string;
  role: string;
  category: 'Elected Councilor' | 'Ex-Officio Councilor';
  term: string;
  committees: string[];
}

export interface DepartmentHead {
  abbr: string;
  name: string;
  title: string;
  office: string;
  phone?: string;
  email?: string;
}

export const EXECUTIVE_OFFICIALS: ExecutiveOfficial[] = [
  {
    name: 'Hon. Mary Clare Judith Phyllis "Niña" Jose-Quiambao',
    role: 'Municipal Mayor (Local Chief Executive)',
    office: 'Office of the Mayor',
    term: '2025–2028',
    phone: '(075) 633-1001',
    email: 'mayorsoffice@bayambang.gov.ph',
    bio: 'Leads the executive branch of LGU Bayambang under the Bayambang Poverty Reduction Action Plan (2018–2028) and Total Quality Service framework.',
  },
  {
    name: 'Hon. Ian Camille C. Sabangan, DPA',
    role: 'Municipal Vice Mayor & Presiding Officer',
    office: 'Office of the Vice Mayor / Sangguniang Bayan',
    term: '2025–2028',
    phone: '(075) 633-1014',
    bio: 'Presides over the Sangguniang Bayan legislative sessions and oversees local ordinance and budget deliberations.',
  },
  {
    name: 'Atty. Rodelynn Rajini Sagarino-Vidad',
    role: 'Municipal Administrator',
    office: 'Office of the Administrator',
    term: 'Appointed',
    phone: '(075) 633-1001',
    email: 'adminsofficestaff@bayambang.gov.ph',
    bio: 'Coordinates day-to-day municipal operations, administrative departments, and ISO 9001:2015 service compliance.',
  },
];

export const SANGGUNIANG_BAYAN_MEMBERS: SangguniangBayanMember[] = [
  {
    name: 'Hon. Jose "Joseboy" S. Ramos',
    role: 'Sangguniang Bayan Member',
    category: 'Elected Councilor',
    term: '2025–2028',
    committees: [
      'Committee on Laws, Rules, Ordinances and Privileges',
      'Committee on Finance, Budget, and Appropriations',
      'Committee on Franchising and Games and Amusement',
      'Committee on Civil Services and Personnel',
    ],
  },
  {
    name: 'Hon. Gerardo Flores',
    role: 'Sangguniang Bayan Member',
    category: 'Elected Councilor',
    term: '2025–2028',
    committees: ['Committee on Land Use, Zoning, and Land Utilization'],
  },
  {
    name: 'Hon. Zerex Terrado',
    role: 'Sangguniang Bayan Member',
    category: 'Elected Councilor',
    term: '2025–2028',
    committees: [
      'Committee on Infrastructure, Public Services and Utilities',
      'Committee on Transportation and Communication',
    ],
  },
  {
    name: 'Hon. Levinson Nessus M. Uy',
    role: 'Sangguniang Bayan Member',
    category: 'Elected Councilor',
    term: '2025–2028',
    committees: [
      'Committee on Commerce, Market Trade and Industry',
      'Committee on Ways and Means',
    ],
  },
  {
    name: 'Hon. Jocelyn Espejo',
    role: 'Sangguniang Bayan Member',
    category: 'Elected Councilor',
    term: '2025–2028',
    committees: [
      'Committee on Women, Children, Elderly, Family Relations, Indigents, Persons with Disability and Social Services',
      'Committee on Labor, Employment and OFW Concerns',
    ],
  },
  {
    name: 'Hon. Raymund "Kuya" Camacho',
    role: 'Sangguniang Bayan Member',
    category: 'Elected Councilor',
    term: '2025–2028',
    committees: ['Committee on Disaster Risk Reduction and Management and Climate Change'],
  },
  {
    name: 'Hon. Rhyan De Vera',
    role: 'Sangguniang Bayan Member',
    category: 'Elected Councilor',
    term: '2025–2028',
    committees: [
      'Committee on Health, Sanitation, and Nutrition',
      'Committee on Environment and Natural Resources',
    ],
  },
  {
    name: 'Hon. Mylvin Junio',
    role: 'Sangguniang Bayan Member',
    category: 'Elected Councilor',
    term: '2026–2028',
    committees: ['Committee on Education', 'Committee on Tourism, Culture and Arts'],
  },
  {
    name: 'Hon. Raul R. Sabangan',
    role: 'ABC President and Provincial Board Member',
    category: 'Ex-Officio Councilor',
    term: '2025–2028',
    committees: ['Liga ng mga Barangay Representative'],
  },
  {
    name: 'Hon. Rodelito F. Bautista',
    role: 'Liga ng mga Barangay Vice President',
    category: 'Ex-Officio Councilor',
    term: '2025–2028',
    committees: ['Committee on Barangay Affairs'],
  },
  {
    name: 'Hon. Jonn Roy Jalac',
    role: 'SK Federation President',
    category: 'Ex-Officio Councilor',
    term: '2025–2028',
    committees: [
      "Committee on People's Participation",
      'Committee on Livelihood and Cooperatives',
      'Committee on Youth and Sports Development',
    ],
  },
];

export const DEPARTMENT_HEADS: DepartmentHead[] = [
  {
    abbr: 'MO',
    name: 'Hon. Mary Clare Judith Phyllis Jose-Quiambao',
    title: 'Local Chief Executive',
    office: 'Office of the Mayor',
    phone: '(075) 633-1001',
    email: 'mayorsoffice@bayambang.gov.ph',
  },
  {
    abbr: 'ADMIN',
    name: 'Atty. Rodelynn Rajini Sagarino-Vidad',
    title: 'Municipal Administrator',
    office: 'Office of the Administrator',
    phone: '(075) 633-1001',
    email: 'adminsofficestaff@bayambang.gov.ph',
  },
  {
    abbr: 'LEGAL',
    name: 'Atty. Bayani Brillante, Jr.',
    title: 'Municipal Legal Officer',
    office: 'Legal Office',
    email: 'brillanteb@bayambang.gov.ph',
  },
  {
    abbr: 'SB',
    name: 'Joel Camacho',
    title: 'Sangguniang Bayan Secretary',
    office: 'Sangguniang Bayan',
    phone: '(075) 633-1014',
    email: 'camachoj@bayambang.gov.ph',
  },
  {
    abbr: 'ACCTG',
    name: 'Flexner De Vera',
    title: 'Municipal Accountant',
    office: 'Municipal Accounting Office',
    phone: '(075) 633-1030',
    email: 'deveraf@bayambang.gov.ph',
  },
  {
    abbr: 'MBO',
    name: 'Marie Christine Terrado',
    title: 'Municipal Budget Officer',
    office: 'Municipal Budget Office',
  },
  {
    abbr: 'BRGY ACCTG',
    name: 'Mary Rose Aquino',
    title: 'Accountant for Barangay Financial Affairs',
    office: 'Barangay Accounting',
    email: 'aquinoa@bayambang.gov.ph',
  },
  {
    abbr: 'ICTO',
    name: 'Ricky Bulalakaw',
    title: 'Head, Information and Communications Technology Office',
    office: 'Information and Communication Technology Office',
    email: 'ict@bayambang.gov.ph',
  },
  {
    abbr: 'GSO',
    name: 'Chinita S. De Vera',
    title: 'Head, General Services Office',
    office: 'General Services Office',
    email: 'deverac@bayambang.gov.ph',
  },
  {
    abbr: 'IAS',
    name: 'Veronica Gellido',
    title: 'OIC, Internal Audit Service',
    office: 'Internal Audit Services',
    email: 'gellidov@bayambang.gov.ph',
  },
  {
    abbr: 'LIBRARY',
    name: 'Atty. Melinda Rose Fernandez',
    title: 'Officer in Charge',
    office: 'Municipal Library',
  },
  {
    abbr: 'LCRO',
    name: 'Ismael Malicdem Jr.',
    title: 'Head',
    office: 'Local Civil Registry Office',
    phone: '+63 75 633-1018',
    email: 'malicdemi@bayambang.gov.ph',
  },
  {
    abbr: 'MAC',
    name: 'Josie Niverba',
    title: 'Head',
    office: "Mayor's Action Center",
    phone: '+63 75 633-1007',
  },
  {
    abbr: 'ESWMO',
    name: 'Ma-lene Torio',
    title: 'Head',
    office: 'Ecological Solid Waste and Management Office',
    email: 'toriom@bayambang.gov.ph',
  },
  {
    abbr: 'SEE',
    name: 'Atty. Justin Alvarez',
    title: 'Officer in Charge',
    office: 'Special Economic Enterprise',
    email: 'alvarezj@bayambang.gov.ph',
  },
  {
    abbr: 'MEO',
    name: 'Bernadette D. Mangande',
    title: 'Head',
    office: 'Municipal Engineering Office',
    email: 'mangandeb@bayambang.gov.ph',
  },
  {
    abbr: 'MDRRMO',
    name: 'Genevieve N. Uy',
    title: 'Head',
    office: 'Municipal Disaster Risk Reduction and Management Office',
    phone: '(075) 633-1004',
  },
  {
    abbr: 'MPDO',
    name: 'Ryan James Nicholai L. Dizon',
    title: 'Head',
    office: 'Municipal Planning and Development Office',
    phone: '+63 75 633-1009',
  },
  {
    abbr: 'MSWDO',
    name: 'Kimberly Basco-Barcello',
    title: 'Head',
    office: 'Municipal Social Welfare and Development Office',
    email: 'bascol@bayambang.gov.ph',
  },
  {
    abbr: 'MNAO',
    name: 'Venus M. Bueno',
    title: 'Head',
    office: 'Municipal Nutrition Action Office',
    email: 'buenov@bayambang.gov.ph',
  },
  {
    abbr: 'MESO',
    name: 'Gernalyn Santos',
    title: 'Officer in Charge',
    office: 'Municipal Employment Services Office (PESO)',
    phone: '+63 75 633-1008',
  },
  {
    abbr: 'BPSO',
    name: 'Amory Junio',
    title: 'Head',
    office: 'Bayambang Public Safety Office',
    phone: '+63 75 633-1003',
  },
  {
    abbr: 'MTICAO',
    name: 'Resty Odon',
    title: 'Public Information Officer',
    office: 'Municipal Tourism, Information and Cultural Affairs Office',
    phone: '+63 75 633-1010',
  },
  {
    abbr: 'RHU I',
    name: 'Dr. Paz Vallo',
    title: 'Head',
    office: 'Rural Health Unit I',
    email: 'vallop@bayambang.gov.ph',
  },
  {
    abbr: 'RHU II',
    name: 'Dr. Adrienne Estrada',
    title: 'Head',
    office: 'Rural Health Unit II (Wawa)',
    phone: '+63 75 634-6763',
  },
  {
    abbr: 'RHU III',
    name: 'Dr. Roland Agbuya',
    title: 'Head',
    office: 'Rural Health Unit III (Carungay)',
    email: 'agbuyar@bayambang.gov.ph',
  },
  {
    abbr: 'MTICAO & BPC',
    name: 'Dr. Rafael Limueco Saygo',
    title: 'President and Head',
    office: 'Bayambang Polytechnic College | MTICAO',
    phone: '(075) 633-1010',
  },
  {
    abbr: 'MTO',
    name: 'Charmaine Campos-Bulalakaw',
    title: 'Acting Head',
    office: 'Municipal Treasury Office',
    phone: '+63 75 633-1012',
  },
  {
    abbr: 'BPLO',
    name: 'Atty. Mary Grace Agas',
    title: 'Business Permit and Licensing Officer',
    office: 'Business Permit and Licensing Office',
    phone: '+63 75 633-1011',
  },
  {
    abbr: 'BAC',
    name: 'Stephanie Caragan',
    title: 'Bids and Awards Committee Secretariat',
    office: 'Bids and Awards Committee',
    email: 'caragans@bayambang.gov.ph',
  },
];
