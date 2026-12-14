export function sourceLabel(url: string): string {
  try {
    const parsed = new URL(url);
    const path = decodeURIComponent(parsed.pathname).replace(/^\/|\/$/g, '');
    return path ? `${parsed.host}/${path}` : parsed.host;
  } catch {
    return url;
  }
}
