/**
 * One-way export of the existing Bayambang TypeScript records into the
 * Better Los Baños template data layout. Does not add facts.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { BARANGAYS } from '../src/data/barangays.ts';
import { ANNUAL_BUDGETS, PROCUREMENT_ITEMS, SOMA_HIGHLIGHT_FUNDING } from '../src/data/budget.ts';
import { HOTLINES, MUNICIPALITY_INFO, RECOGNITIONS } from '../src/data/municipality.ts';
import { DEPARTMENT_HEADS, EXECUTIVE_OFFICIALS, SANGGUNIANG_BAYAN_MEMBERS } from '../src/data/officials.ts';
import { ISSUANCES } from '../src/data/ordinances.ts';
import { BPRP_METRICS, HERITAGE_HIGHLIGHTS, LATEST_NEWS, MAJOR_PROJECTS } from '../src/data/projects.ts';
import { MUNICIPAL_SERVICES, type MunicipalService } from '../src/data/services.ts';

const root = join(import.meta.dirname, '..');

function writeJson(rel: string, data: unknown) {
  const path = join(root, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
}

function slugify(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const PLACEHOLDER = 'Placeholder — not stated in current Bayambang records';

const CATEGORY_BY_LOCAL: Record<
  MunicipalService['category'],
  { name: string; slug: string; description: string }
> = {
  'Business & Tax': {
    name: 'Business, Trade & Investment',
    slug: 'business-trade-investment',
    description: 'Business permits, licenses, and local tax payments published for Bayambang.',
  },
  'Civil Registry': {
    name: 'Certificates & Vital Records',
    slug: 'certificates-vital-records',
    description: 'Birth, marriage, and death certificates and related civil registry transactions.',
  },
  'Health & Nutrition': {
    name: 'Health & Wellness',
    slug: 'health-wellness',
    description: 'Rural health unit consultations, maternal care, immunization, and nutrition services.',
  },
  'Social Assistance': {
    name: 'Social Services & Assistance',
    slug: 'social-services-assistance',
    description: 'Crisis assistance and social welfare intake for Bayambangueño residents.',
  },
  'Employment & Education': {
    name: 'Education & Scholarship',
    slug: 'education-scholarship',
    description: 'PESO job matching and Bayambang Polytechnic College inquiries already on record.',
  },
  'Safety & Documents': {
    name: 'Public Safety & Security',
    slug: 'public-safety-security',
    description: 'Disaster response and rescue dispatch published for Bayambang.',
  },
};

function categoryFor(service: MunicipalService) {
  if (service.id === 'real-property-treasury') {
    return {
      name: 'Taxation & Payments',
      slug: 'taxation-payments',
      description: 'Real property tax, community tax, and published e-payment channels.',
    };
  }
  if (service.id === 'document-management-system') {
    return {
      name: 'Certificates & Vital Records',
      slug: 'certificates-vital-records',
      description: 'Birth, marriage, and death certificates and related civil registry transactions.',
    };
  }
  return CATEGORY_BY_LOCAL[service.category];
}

function whereToSecure(requirement: string) {
  const from = requirement.match(/from (.+)$/i);
  if (from) return from[1].replace(/\.$/, '');
  const paren = requirement.match(/\(([^)]+)\)/);
  if (paren) return paren[1];
  if (/valid id/i.test(requirement)) return 'Requesting party';
  if (/resume|bio-data/i.test(requirement)) return 'Requesting party';
  if (/philhealth/i.test(requirement)) return 'PhilHealth';
  return PLACEHOLDER;
}

function classificationFor(service: MunicipalService): 'Simple' | 'Complex' {
  const time = service.processingTime.toLowerCase();
  if (time.includes('day') || time.includes('10-day')) return 'Complex';
  return 'Simple';
}

function plainName(service: MunicipalService) {
  const names: Record<string, string> = {
    'business-permit-ibpls': 'Apply for or renew a business permit',
    'document-management-system': 'Track an official municipal document',
    'civil-registry-lcro': 'Request a civil registry certificate',
    'real-property-treasury': 'Pay real property tax or get a cedula',
    'aics-medical-social': 'Apply for crisis assistance',
    'rhu-health-services': 'Get care at a rural health unit',
    'peso-employment-bpc': 'Ask about jobs or tuition-free college',
    'mdrrmo-safety-response': 'Call rescue or check a disaster advisory',
  };
  return names[service.id] ?? service.title;
}

const categories = new Map<string, { name: string; slug: string; description: string }>();
const servicesByCategory = new Map<string, unknown[]>();
const charterServices = [];
const serviceRecords = [];

for (const service of MUNICIPAL_SERVICES) {
  const category = categoryFor(service);
  categories.set(category.slug, category);
  const office = DEPARTMENT_HEADS.find((head) => service.office.includes(head.abbr) || service.office.startsWith(head.office));
  const record = {
    service: service.title,
    slug: service.id,
    type: service.id === 'document-management-system' ? 'information' : 'transaction',
    description: service.summary,
    url: service.onlineUrl ?? null,
    onlineLabel: service.onlineLabel ?? null,
    officeSlug: [slugify(office?.office ?? service.office)],
    office: service.office,
    officeHead: service.officeHead,
    contact: service.contact,
    category: { name: category.name, slug: category.slug },
    steps: service.steps,
    requirements: service.requirements,
    faqs: [],
    relatedServices: [],
    quickInfo: {
      processingTime: service.processingTime,
      fee: service.feeNote,
      whoCanApply: PLACEHOLDER,
      appointmentType: PLACEHOLDER,
      validity: PLACEHOLDER,
      documents: String(service.requirements.length),
    },
    updatedAt: null,
    sources: [
      {
        name: 'Municipality of Bayambang official website',
        url: MUNICIPALITY_INFO.eServices.citizensCharter,
      },
    ],
  };
  serviceRecords.push(record);
  const bucket = servicesByCategory.get(category.slug) ?? [];
  bucket.push(record);
  servicesByCategory.set(category.slug, bucket);

  charterServices.push({
    service_number: `${[...categories.keys()].indexOf(category.slug) + 1}.${bucket.length}`,
    service_name: service.title,
    plain_language_name: plainName(service),
    slug: service.id,
    office_division: service.office,
    classification: classificationFor(service),
    type_of_transaction: service.id === 'business-permit-ibpls' ? 'G2B' : 'G2C',
    who_may_avail: service.summary,
    requirements: service.requirements.map((requirement) => ({
      requirement,
      where_to_secure: whereToSecure(requirement),
    })),
    website: service.onlineUrl,
    client_steps: service.steps.map((action, index) => ({
      step: index + 1,
      action,
      processing_time: index === service.steps.length - 1 ? service.processingTime : undefined,
      url: index === 0 ? service.onlineUrl : undefined,
    })),
    fees: {
      amount: service.feeNote,
      description: 'Fee note already published with this service. Itemized peso fees are not in the current records.',
    },
    processing_time: service.processingTime,
  });
}

writeJson('src/data/service_categories.json', {
  categories: [...categories.values()],
});

for (const [slug, records] of servicesByCategory) {
  writeJson(`src/data/services/categories/${slug}.json`, records);
}
writeJson('src/data/services/services.json', serviceRecords);
writeJson('src/data/citizens-charter/citizens-charter.json', { services: charterServices });

writeJson(
  'src/data/directory/departments.json',
  DEPARTMENT_HEADS.map((head) => ({
    slug: slugify(head.office),
    abbr: head.abbr,
    office_name: head.office,
    address: MUNICIPALITY_INFO.address,
    trunkline: head.phone ? [head.phone] : null,
    website: null,
    email: head.email ?? null,
    department_head: {
      name: head.name,
      title: head.title,
      contact: head.phone ?? null,
      email: head.email ?? null,
    },
  })),
);

writeJson(
  'src/data/directory/barangays.json',
  BARANGAYS.map((barangay) => ({
    slug: slugify(barangay.name),
    barangay_name: barangay.name,
    district: barangay.district,
    classification: barangay.classification,
    address: `Brgy. ${barangay.name}, Bayambang, Pangasinan`,
    trunkline: [],
    website: null,
    officials: [
      { role: 'Punong Barangay', name: barangay.captain },
      { role: 'SK Chairperson', name: barangay.skChairman },
    ],
  })),
);

writeJson(
  'src/data/directory/executive.json',
  EXECUTIVE_OFFICIALS.map((official) => ({
    slug: slugify(official.office),
    name: official.name,
    role: official.role,
    office: official.office,
    address: MUNICIPALITY_INFO.address,
    phone: official.phone ?? null,
    email: official.email ?? null,
    website: null,
    isElected: official.role.toLowerCase().includes('mayor'),
    term: official.term,
    bio: official.bio,
  })),
);

const committees = new Map<string, { committee: string; chairperson: string; members: { name: string; role: string }[] }>();
for (const member of SANGGUNIANG_BAYAN_MEMBERS) {
  for (const committee of member.committees) {
    if (!committees.has(committee)) {
      committees.set(committee, {
        committee,
        chairperson:
          'Placeholder — current records assign this committee to the member below and do not name a separate chairperson.',
        members: [{ name: member.name, role: member.role }],
      });
    }
  }
}

writeJson('src/data/directory/legislative.json', [
  {
    slug: 'sangguniang-bayan',
    branch: 'Legislative',
    chamber: 'Sangguniang Bayan',
    address: MUNICIPALITY_INFO.address,
    trunkline: '(075) 633-1014',
    website: MUNICIPALITY_INFO.officialWebsite,
    officials: [
      ...EXECUTIVE_OFFICIALS.filter((official) => official.role.toLowerCase().includes('vice mayor')).map((official) => ({
        role: official.role,
        name: official.name,
        contact: official.phone ?? null,
        website: null,
        term: official.term,
      })),
      ...SANGGUNIANG_BAYAN_MEMBERS.map((member) => ({
        role: member.role,
        name: member.name,
        category: member.category,
        term: member.term,
        contact: null,
        website: null,
        committees: member.committees,
      })),
    ],
    permanent_committees: [...committees.values()],
  },
]);

writeJson('src/data/transparency/financial.json', {
  annualBudgets: ANNUAL_BUDGETS,
  somaAllocations: SOMA_HIGHLIGHT_FUNDING,
  notes: [
    'Figures are the amounts already stored in src/data/budget.ts.',
    'A full DBM SAAOB series is not in the current records.',
  ],
});

writeJson('src/data/transparency/procurement.json', {
  items: PROCUREMENT_ITEMS,
  livePhilgepsIndex: 'Placeholder — Meilisearch / PhilGEPS live index is not connected in this build.',
});

writeJson('src/data/transparency/projects.json', {
  metrics: BPRP_METRICS,
  projects: MAJOR_PROJECTS.map((project) => ({
    ...project,
    slug: slugify(project.title),
  })),
  news: LATEST_NEWS,
  dpwhLiveFeed: 'Placeholder — the template DPWH Meilisearch feed is not connected. Listed projects are the local records already in this repository.',
});

writeJson(
  'src/data/legislation/issuances.json',
  ISSUANCES.map((issuance) => ({
    ...issuance,
    slug: issuance.id,
    documentType: issuance.kind === 'Ordinance' ? 'ordinance' : 'executive_order',
  })),
);

writeJson('src/data/about/profile.json', {
  ...MUNICIPALITY_INFO,
  hotlines: HOTLINES,
  recognitions: RECOGNITIONS,
  heritage: HERITAGE_HIGHLIGHTS,
  coordinateSource: 'PhilAtlas municipal center (15.8088, 120.4540). Not a surveyed lot corner.',
});

writeJson('src/data/statistics/profile.json', {
  population2020: MUNICIPALITY_INFO.population2020,
  populationNote: MUNICIPALITY_INFO.populationNote,
  landArea: MUNICIPALITY_INFO.landArea,
  landAreaNote: MUNICIPALITY_INFO.landAreaNote,
  classification: MUNICIPALITY_INFO.classification,
  congressionalDistrict: MUNICIPALITY_INFO.congressionalDistrict,
  barangayCount: BARANGAYS.length,
  urbanBarangays: BARANGAYS.filter((barangay) => barangay.classification === 'Urban').length,
  ruralBarangays: BARANGAYS.filter((barangay) => barangay.classification === 'Rural').length,
  poverty: BPRP_METRICS,
  budgets: ANNUAL_BUDGETS,
  recognitions: RECOGNITIONS,
  cmciScore: 'Placeholder — a numeric CMCI score is not in the current records. The published competitiveness recognition is listed with the other awards.',
  incomeTimeSeries: 'Placeholder — a multi-year local income series beyond the FY 2025 and FY 2026 annual budgets is not in the current records.',
});

writeJson('src/data/tourism/highlights.json', {
  highlights: HERITAGE_HIGHLIGHTS,
  visitorCounts: 'Placeholder — visitor counts and a tourism establishment inventory are not in the current records.',
});

writeJson('src/data/seo-metadata.json', {
  '/': {
    title: '{{portal.name}} | {{lgu.fullName}} | Community Powered Government Portal',
    description:
      'Find services, officials, barangays, budgets, and ordinances for {{lgu.fullName}}, {{lgu.province}}.',
  },
  '/services': {
    title: 'Services | {{portal.name}}',
    description: 'Citizen’s charter services for {{lgu.name}}, with requirements, fees, and steps where published.',
  },
  '/government': {
    title: 'Government | {{portal.name}}',
    description: 'Elected officials, departments, and barangays of {{lgu.fullName}}.',
  },
  '/transparency': {
    title: 'Transparency | {{portal.name}}',
    description: 'Annual budgets, procurement notices, and local projects for {{lgu.name}}.',
  },
  '/openlgu': {
    title: 'Ordinances and executive orders | {{portal.name}}',
    description: 'Local issuances already compiled for {{lgu.fullName}}.',
  },
  '/statistics': {
    title: 'Statistics | {{portal.name}}',
    description: 'Population, land area, and published recognitions for {{lgu.name}}.',
  },
  '/contact': {
    title: 'Contact | {{portal.name}}',
    description: 'Hotlines and the municipal hall address published for {{lgu.name}}.',
  },
  '/search': {
    title: 'Search | {{portal.name}}',
    description: 'Search services, offices, barangays, and issuances for {{lgu.name}}.',
  },
});

console.log(`Exported ${serviceRecords.length} services, ${BARANGAYS.length} barangays, ${DEPARTMENT_HEADS.length} departments.`);
