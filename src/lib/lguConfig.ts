import lguConfig from '../../config/lgu.config.json';

export interface LGUConfig {
  lgu: {
    name: string;
    fullName: string;
    province: string;
    region: string;
    regionCode: string;
    type: 'municipality' | 'city' | 'province';
    classification: string;
    congressionalDistrict: string;
    zipCode: string;
    officialWebsite: string;
    provinceWebsite: string;
    address: string;
    email: string;
    trunkline: string;
  };
  portal: {
    name: string;
    domain: string;
    baseUrl: string;
    domainStatus: string;
    description: string;
    brandColor: string;
    footerBrandName: string;
    logoWhitePath: string;
    navbarLogoPath: string;
    defaultOgImagePath: string;
    faviconPath: string;
    faviconSvgPath: string;
    appleTouchIconPath: string;
    githubUrl: string;
    discordUrl: string;
    facebookUrl: string;
    contactEmail: string;
  };
  location: {
    coordinates: { lat: number; lon: number };
    coordinateSource: string;
    weather: { defaultCity: string };
  };
  transparency: {
    procurement: {
      organizationName: string;
      organizationNameStatus: string;
      externalDashboard: string;
    };
    infrastructure: {
      searchString: string;
      exactMatchTargets: string[];
    };
  };
  dataPaths: Record<string, string>;
  features: {
    openLGU: boolean;
    transparency: boolean;
    tourism: boolean;
    statistics: boolean;
  };
}

export const config = lguConfig as LGUConfig;
export default config;
