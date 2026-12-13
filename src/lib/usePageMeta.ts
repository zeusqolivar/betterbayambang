import { useEffect } from 'react';
import { seoFor } from './seoTemplates';

export function usePageMeta(path: string) {
  useEffect(() => {
    const seo = seoFor(path);
    document.title = seo.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', seo.description);
  }, [path]);
}
