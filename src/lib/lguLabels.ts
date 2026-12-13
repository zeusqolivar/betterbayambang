import { config } from './lguConfig';

const LGU_LABELS: Record<string, { head: string; body: string; subdivisions: string; adjective: string }> = {
  municipality: {
    head: 'Mayor',
    body: 'Sangguniang Bayan',
    subdivisions: 'Barangays',
    adjective: 'Municipal',
  },
  city: {
    head: 'Mayor',
    body: 'Sangguniang Panlungsod',
    subdivisions: 'Barangays',
    adjective: 'City',
  },
  province: {
    head: 'Governor',
    body: 'Sangguniang Panlalawigan',
    subdivisions: 'Municipalities & Cities',
    adjective: 'Provincial',
  },
};

const labels = LGU_LABELS[config.lgu.type] ?? LGU_LABELS.municipality;

export const lguLabels = {
  fullName: config.lgu.fullName,
  name: config.lgu.name,
  province: config.lgu.province,
  head: labels.head,
  body: labels.body,
  subdivisions: labels.subdivisions,
  adjective: labels.adjective,
  location: `${config.lgu.name}, ${config.lgu.province}`,
};
