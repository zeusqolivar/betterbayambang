import { config } from '../lib/lguConfig';
import { lguLabels } from '../lib/lguLabels';
import serviceCategories from './service_categories.json';

export interface NavLinkItem {
  label: string;
  href: string;
  target?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavLinkItem[];
}

interface Category {
  name: string;
  slug: string;
}

export const mainNavigation: NavItem[] = [
  {
    label: 'Services',
    href: '/services',
    children: (serviceCategories.categories as Category[]).map((category) => ({
      label: category.name,
      href: `/services?category=${category.slug}`,
    })),
  },
  {
    label: 'Government',
    href: '/government',
    children: [
      { label: 'Elected Officials', href: '/government/elected-officials' },
      { label: 'Departments', href: '/government/departments' },
      { label: 'Barangays', href: '/government/barangays' },
    ],
  },
  ...(config.features.statistics
    ? [
        {
          label: 'Statistics',
          href: '/statistics',
          children: [
            { label: 'Demographics', href: '/statistics' },
            { label: 'Competitiveness', href: '/statistics/competitiveness' },
            { label: `${lguLabels.adjective} Income`, href: '/statistics/municipal-income' },
          ],
        },
      ]
    : []),
  ...(config.features.openLGU
    ? [
        {
          label: 'OpenLGU',
          href: '/openlgu',
          children: [
            { label: 'Ordinances', href: '/openlgu?type=ordinance' },
            { label: 'Resolutions', href: '/openlgu?type=resolution' },
            { label: 'Executive Orders', href: '/openlgu?type=executive_order' },
          ],
        },
      ]
    : []),
  ...(config.features.transparency
    ? [
        {
          label: 'Transparency',
          href: '/transparency',
          children: [
            { label: 'Financial Reports', href: '/transparency/financial' },
            { label: 'Procurement', href: '/transparency/procurement' },
            { label: 'Local Projects', href: '/transparency/infrastructure' },
          ],
        },
      ]
    : []),
];

export const footerNavigation = {
  brand: {
    title: config.portal.name,
    description: `An open-source civic tech initiative making government information and municipal services accessible for the people of ${config.lgu.name}.`,
    cost: `Cost to the People of ${config.lgu.name} = ₱0`,
  },
  mainSections: [
    {
      title: 'Local Services',
      links: [
        { label: 'All Services', href: '/services' },
        { label: 'Business, Trade & Investment', href: '/services?category=business-trade-investment' },
        { label: 'Health & Wellness', href: '/services?category=health-wellness' },
        { label: 'Social Services', href: '/services?category=social-services-assistance' },
        { label: 'Education & Scholarship', href: '/services?category=education-scholarship' },
      ],
    },
    {
      title: 'Local Government',
      links: [
        { label: 'Elected Officials', href: '/government/elected-officials' },
        { label: 'Departments', href: '/government/departments' },
        { label: 'Barangay Directory', href: '/government/barangays' },
        { label: 'OpenLGU', href: '/openlgu' },
        { label: 'Transparency', href: '/transparency/financial' },
      ],
    },
    {
      title: 'BetterGov Network',
      links: [
        { label: 'Transparency Portal', href: 'https://transparency.bettergov.ph', target: '_blank' },
        { label: 'Open Data Portal', href: 'https://data.bettergov.ph', target: '_blank' },
        { label: 'BetterLGU Directory', href: 'https://lgu.bettergov.ph', target: '_blank' },
        { label: 'BetterLGU Guide', href: 'https://lgu.bettergov.ph/guide', target: '_blank' },
        { label: 'Freedom of Information', href: 'https://www.foi.gov.ph', target: '_blank' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: `${config.lgu.name} Gov.ph`, href: config.lgu.officialWebsite, target: '_blank' },
        { label: `Province of ${config.lgu.province}`, href: config.lgu.provinceWebsite, target: '_blank' },
        ...(config.features.tourism ? [{ label: 'Heritage', href: '/tourism' }] : []),
        { label: 'About this portal', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Sitemap', href: '/sitemap' },
      ],
    },
  ],
  socialLinks: (
    [
      config.portal.facebookUrl ? { label: 'Facebook', href: config.portal.facebookUrl, target: '_blank' } : undefined,
      config.portal.discordUrl ? { label: 'Discord', href: config.portal.discordUrl, target: '_blank' } : undefined,
      { label: 'GitHub', href: config.portal.githubUrl, target: '_blank' },
    ] as Array<NavLinkItem | undefined>
  ).filter((link): link is NavLinkItem => link !== undefined),
};
