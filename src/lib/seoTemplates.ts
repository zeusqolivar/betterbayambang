import { config } from './lguConfig';
import seoMetadata from '../data/seo-metadata.json';

const tokens: Record<string, string> = {
  '{{portal.name}}': config.portal.name,
  '{{portal.domain}}': config.portal.domain,
  '{{portal.baseUrl}}': config.portal.baseUrl,
  '{{lgu.name}}': config.lgu.name,
  '{{lgu.fullName}}': config.lgu.fullName,
  '{{lgu.province}}': config.lgu.province,
  '{{lgu.type}}': config.lgu.type,
  '{{lgu.adjective}}': config.lgu.type === 'municipality' ? 'Municipal' : config.lgu.type,
};

export function resolveSeoTemplate(value: string) {
  return Object.entries(tokens).reduce((text, [token, replacement]) => text.replaceAll(token, replacement), value);
}

export function seoFor(path: string) {
  const entry = (seoMetadata as Record<string, { title: string; description: string }>)[path] ?? seoMetadata['/'];
  return {
    title: resolveSeoTemplate(entry.title),
    description: resolveSeoTemplate(entry.description),
  };
}
