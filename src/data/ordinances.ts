export interface Issuance {
  id: string;
  kind: 'Ordinance' | 'Executive Order';
  date: string;
  title: string;
  category: string;
  summary: string;
  sourceUrl: string;
}

export const ISSUANCES: Issuance[] = [
  // Ordinances
  {
    id: 'ord-26794',
    kind: 'Ordinance',
    date: '2026-02-24',
    title: 'Anti-OSAEC & CSAEM Municipal Ordinance',
    category: 'Child Protection',
    summary:
      'Prohibits Online Sexual Abuse and Exploitation of Children (OSAEC) and Child Sexual Abuse or Exploitation Materials (CSAEM), institutionalizing prevention, eradication programs, penalties, and victim support.',
    sourceUrl:
      'https://bayambang.gov.ph/ordinances/an-ordinance-prohibiting-online-sexual-abuse-and-exploitation-of-childrenosaec-and-child-sexual-abuse-or-exploitation-materialscsaem-in-the-municipality-of-bayambang-institutionalizingprograms-for/',
  },
  {
    id: 'ord-26789',
    kind: 'Ordinance',
    date: '2026-02-24',
    title: 'Amendment to Municipal Ordinance No. 05-2022 (Bayambang Polytechnic College Charter)',
    category: 'Education',
    summary:
      'Updates the establishing charter and institutional mandate of Bayambang Polytechnic College (BPC) in the Municipality of Bayambang.',
    sourceUrl:
      'https://bayambang.gov.ph/ordinances/an-ordinance-amending-municipal-ordinance-no-05-2022-establishing-the-bayambang-polytechnic-college-in-the-municipality-of-bayambang-pangasinan-defining-its-mandate-and-for-other-purposes/',
  },
  {
    id: 'ord-26786',
    kind: 'Ordinance',
    date: '2026-02-24',
    title: 'Temporary Suspension of Surcharges & Interest on Public Market Stall Rentals',
    category: 'Market & Commerce',
    summary:
      'Suspends the imposition of surcharges and interest on monthly rentals for stalls and spaces in the Bayambang Public Market covering January 1 to June 30, 2025.',
    sourceUrl:
      'https://bayambang.gov.ph/ordinances/an-ordinance-temporarily-suspending-the-imposition-of-the-surcharges-and-interest-on-monthly-rentals-for-stalls-and-spaces-in-the-bayambang-public-market-from-january-1-2025-to-june-30-2025/',
  },
  {
    id: 'ord-26783',
    kind: 'Ordinance',
    date: '2026-02-24',
    title: 'Senior Citizens & PWDs Anti-Discrimination & Protection Board Ordinance',
    category: 'Social Welfare',
    summary:
      'Creates a coordinating and monitoring board to protect senior citizens and persons with disabilities (PWDs) against discrimination, abandonment, negligence, and violence.',
    sourceUrl:
      'https://bayambang.gov.ph/ordinances/an-ordinance-creating-a-coordinating-and-monitoring-board-toprovide-special-protection-to-senior-citizens-or-elderly-persons-andpersons-with-disabilities-pwds-against-discrimination-abandonment-ne/',
  },
  {
    id: 'ord-26780',
    kind: 'Ordinance',
    date: '2026-02-24',
    title: 'Localized Support for 4Ps Active & Graduated Beneficiaries (R.A. 11310)',
    category: 'Social Welfare',
    summary:
      'Prioritizes local convergence programs and social case management for active and exited Pantawid Pamilyang Pilipino Program (4Ps) families.',
    sourceUrl:
      'https://bayambang.gov.ph/ordinances/an-ordinance-localizing-support-to-the-pantawid-pamilya-pilipinoprogmm-4ps-by-prioritizing-and-commiting-to-the-implementationof-progmms-and-delivery-of-services-for-active-andgmduated-exited-benef/',
  },
  {
    id: 'ord-26777',
    kind: 'Ordinance',
    date: '2026-02-24',
    title: 'Rental Fee Waiver for Damaged Public Market Stalls (Block III)',
    category: 'Market & Commerce',
    summary:
      'Waives 1 month of rental fees for partially damaged stalls and 2 months of rental fees for totally damaged stalls at Bayambang Public Market (Block III).',
    sourceUrl:
      'https://bayambang.gov.ph/ordinances/an-ordinance-waiving-the-payment-of-one-1-month-rental-fees-of-partially-damage-stalls-or-two-2-months-rental-fees-for-totally-damaged-stalls-at-the-bayambang-public-market-block-iii/',
  },
  {
    id: 'ord-26773',
    kind: 'Ordinance',
    date: '2026-02-24',
    title: 'Ratification of ₱308M DBP Loan Agreement for Bayambang Polytechnic College Construction',
    category: 'Finance & Education',
    summary:
      'Approves and ratifies the ₱308,000,000 Development Bank of the Philippines loan agreement to finance BPC site acquisition and design-and-build campus construction.',
    sourceUrl: 'https://bayambang.gov.ph/ordinances/26773/',
  },
  {
    id: 'ord-16459',
    kind: 'Ordinance',
    date: '2025-03-19',
    title: 'Anti-Noise & Modified Muffler Ordinance for Motorcycles & Tricycles',
    category: 'Public Safety',
    summary:
      'Prohibits aftermarket or non-original modified exhaust systems producing excessive noise and deafening blasts across Bayambang, with corresponding penalties.',
    sourceUrl:
      'https://bayambang.gov.ph/ordinances/an-anti-noise-ordinance-prohibiting-the-usage-of-after-market-exhaust-system-or-non-original-exhaust-system-and-modified-muffler-that-gives-excessive-noise-and-de-fining-blast-to-motorcycles-and-tricy/',
  },
  {
    id: 'ord-16438',
    kind: 'Ordinance',
    date: '2025-03-19',
    title: 'Public Safety Code of Bayambang',
    category: 'Public Safety',
    summary:
      'Enacts the comprehensive Municipal Public Safety Code governing traffic order, disaster readiness, and community peace and order standards.',
    sourceUrl: 'https://bayambang.gov.ph/ordinances/an-ordinance-enacting-the-public-safety-code-of-bayambang/',
  },
  {
    id: 'ord-16429',
    kind: 'Ordinance',
    date: '2025-03-19',
    title: 'Comprehensive Anti-Smoking Ordinance of Bayambang',
    category: 'Health & Sanitation',
    summary:
      'Regulates smoking and vaping in public places, enclosed areas, schools, and public conveyances within the Municipality of Bayambang.',
    sourceUrl:
      'https://bayambang.gov.ph/ordinances/the-comprehensive-anti-smoking-ordinance-of-the-municipality-of-bayambang-pangasinan/',
  },
  {
    id: 'ord-16426',
    kind: 'Ordinance',
    date: '2025-03-19',
    title: 'Mandatory Forced Evacuation During Imminent Disasters',
    category: 'Disaster Resilience',
    summary:
      'Authorizes forced evacuation as a last-resort life-saving measure when a disaster or emergency is declared and danger of loss of life is imminent.',
    sourceUrl:
      'https://bayambang.gov.ph/ordinances/an-ordinance-implementing-forced-evacuation-as-a-resort-when-a-disaster-or-emergency-has-been-declared-in-the-municipality-and-danger-of-loss-of-lives-become-imminent/',
  },

  // Executive Orders
  {
    id: 'eo-33140',
    kind: 'Executive Order',
    date: '2026-10-08',
    title: 'Guidelines for Proper Use, Reservation & Management of Barangay-Owned Public Facilities',
    category: 'Barangay Governance',
    summary:
      'Prescribes transparent reservation and management rules for barangay-owned and barangay-managed public facilities across Bayambang.',
    sourceUrl:
      'https://bayambang.gov.ph/executive_orders_v2/an-order-prescribing-guidelines-for-the-proper-use-reservation-and-management-of-barangay-owned-and-barangay-managed-public-facilities-in-the-municipality-of-bayambang/',
  },
  {
    id: 'eo-33130',
    kind: 'Executive Order',
    date: '2026-10-08',
    title: 'Confirmation of Elected Officers of the Municipal Agriculture & Fishery Council (MAFC)',
    category: 'Agriculture',
    summary:
      'Officially recognizes and confirms the duly elected officers of Bayambang MAFC for agricultural policy and farmer representation.',
    sourceUrl:
      'https://bayambang.gov.ph/executive_orders_v2/an-order-recognizing-and-confirming-the-duly-elected-officers-of-the-municipal-agriculture-and-fishery-council-mafc-in-the-municipality-of-bayambang-pangasinan/',
  },
  {
    id: 'eo-31922',
    kind: 'Executive Order',
    date: '2026-09-09',
    title: 'Class Suspension & Alternative Work Arrangements (San Roque Dam Release & Inclement Weather)',
    category: 'Disaster Advisory',
    summary:
      'Suspends face-to-face classes in all levels and activates alternative work arrangements in view of the opening of San Roque Dam gates and inclement weather.',
    sourceUrl:
      'https://bayambang.gov.ph/executive_orders_v2/an-order-suspending-face-to-face-classes-in-all-levels-and-authorizing-the-implementation-of-alternative-work-arrangements-in-the-municipal-government-of-bayambang-pangasinan-in-view-of-the-expected/',
  },
  {
    id: 'eo-26113',
    kind: 'Executive Order',
    date: '2026-02-04',
    title: 'Reconstitution of the Municipal Project Monitoring Committee (PMC)',
    category: 'Transparency & Audit',
    summary:
      'Reconstitutes the Municipal PMC tasked with inspecting and monitoring the implementation of local infrastructure and development projects.',
    sourceUrl:
      'https://bayambang.gov.ph/executive-orders/reconstitution-of-the-municipal-project-monitoring-committee-pmc-of-the-municipality-of-bayambang-pangasinan-2/',
  },
  {
    id: 'eo-26110',
    kind: 'Executive Order',
    date: '2026-02-04',
    title: 'Reorganization of the Bids and Awards Committee (BAC) for FY 2026',
    category: 'Procurement',
    summary:
      'Reorganizes the composition of the Municipal BAC to oversee competitive public bidding and procurement compliance for FY 2026.',
    sourceUrl:
      'https://bayambang.gov.ph/executive-orders/reorganizing-the-composition-of-the-bids-of-awards-committee-in-the-municipality-of-bayambang-province-of-pangasinan-for-fy-2026/',
  },
  {
    id: 'eo-26099',
    kind: 'Executive Order',
    date: '2026-02-04',
    title: "Extension of Deadline for Renewal & Payment of Mayor's Permit (FY 2026)",
    category: 'Business & Licensing',
    summary:
      "Extends the deadline for business permit renewal, application, and payment without penalties until January 30, 2026 to support local MSMEs.",
    sourceUrl:
      'https://bayambang.gov.ph/executive-orders/an-order-extending-the-deadline-for-renewal-application-and-payment-of-mayors-permit-until-january-30-2026-in-the-municipality-of-bayambang-pangasinan/',
  },
  {
    id: 'eo-26093',
    kind: 'Executive Order',
    date: '2026-02-04',
    title: 'Drug-Free Workplace Policy & Mandatory Random Drug Testing',
    category: 'Governance & HR',
    summary:
      'Institutionalizes the Drug-Free Workplace Policy across all LGU Bayambang departments and prescribes guidelines for random testing.',
    sourceUrl:
      'https://bayambang.gov.ph/executive-orders/institutionalizing-the-drug-free-workplace-policy-of-the-municipality-of-bayambang-and-prescribing-guidelines-for-mandatory-and-random-drug-testing/',
  },
];
