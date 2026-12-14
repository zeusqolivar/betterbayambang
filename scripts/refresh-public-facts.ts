/**
 * Refresh cited Bayambang public facts from pages that allow a plain fetch.
 * Writes src/data/live JSON. Does not invent peso amounts, officials, or dates.
 * If a source is missing, blocked, or ambiguous, the stored value stays and the
 * gap is recorded in src/data/live/refresh-report.json.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const API = 'https://bayambang.gov.ph/wp-json/wp/v2';
const UA = 'BetterBayambang-civic-refresh/1.0 (public facts; +https://github.com/zeusqolivar/betterbayambang)';
const NEWS_LIMIT = 4;
const PESO = /(?:₱|\bP)\s?(\d{1,3}(?:,\d{3})+\.\d{2})/g;

type Gap = { topic: string; detail: string; sourceUrl: string };
type Skip = { source: string; url: string; reason: string };

type Budget = {
  fiscalYear: number;
  totalAmount: number;
  generalFund?: number;
  specialEconomicEnterprise?: number;
  legalBasis: string;
  status: string;
  sourceUrl: string;
};

type Procurement = {
  id: string;
  type: 'Notice of Award' | 'Invitation to Bid' | 'Annual Procurement Plan';
  date: string;
  title: string;
  officeOrScope: string;
  sourceUrl: string;
};

type News = {
  date: string;
  title: string;
  excerpt: string;
  sourceUrl: string;
  tag: string;
};

type WpRendered = { rendered?: string };
type WpPost = {
  id?: number;
  date?: string;
  link?: string;
  title?: WpRendered | string;
  excerpt?: WpRendered;
  content?: WpRendered;
  categories?: number[];
};

type Citation = {
  fiscalYear: number;
  totalAmount: number;
  generalFund?: number;
  specialEconomicEnterprise?: number;
  sourceUrl: string;
  date: string;
  approved: boolean;
  resolution?: string;
  paragraph: string;
};

const gaps: Gap[] = [];
const skips: Skip[] = [];
const changes: string[] = [];

function decode(value: string): string {
  return value
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, digits: string) => String.fromCodePoint(Number(digits)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&hellip;/g, '…')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&lsquo;/g, '‘')
    .replace(/&rsquo;/g, '’')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/\s+/g, ' ')
    .trim();
}

function rendered(value: WpRendered | string | undefined): string {
  if (!value) return '';
  if (typeof value === 'string') return decode(value);
  return decode(value.rendered ?? '');
}

function canonicalUrl(url: string): string {
  try {
    const parsed = new URL(url);
    parsed.hash = '';
    parsed.search = '';
    const path = parsed.pathname.replace(/\/+$/, '') || '/';
    return `${parsed.origin}${path}`;
  } catch {
    return url.replace(/\/+$/, '');
  }
}

function readJson<T>(rel: string): T {
  return JSON.parse(readFileSync(join(root, rel), 'utf8')) as T;
}

function writeIfChanged(rel: string, data: unknown): boolean {
  const next = `${JSON.stringify(data, null, 2)}\n`;
  const path = join(root, rel);
  const previous = readFileSync(path, 'utf8');
  if (previous === next) return false;
  writeFileSync(path, next);
  return true;
}

async function fetchText(url: string, timeoutMs = 20000): Promise<{ status: number; body: string }> {
  const response = await fetch(url, {
    headers: { 'User-Agent': UA, Accept: 'text/html,application/json;q=0.9,*/*;q=0.8' },
    signal: AbortSignal.timeout(timeoutMs),
    redirect: 'follow',
  });
  const body = await response.text();
  return { status: response.status, body };
}

async function wp<T>(path: string): Promise<T> {
  const { status, body } = await fetchText(`${API}${path}`);
  if (status < 200 || status >= 300) {
    throw new Error(`WordPress API ${status} for ${path}`);
  }
  return JSON.parse(body) as T;
}

function paragraphsOf(html: string): string[] {
  return html
    .split(/<\/p>|<br\s*\/?>/i)
    .map((part) => decode(part))
    .filter((part) => part.length > 40);
}

function toNumber(raw: string): number {
  return Number(raw.replace(/,/g, ''));
}

function budgetYear(paragraph: string): number | null {
  const directed = paragraph.match(/(?:para sa(?:\s+taong)?|taong|for(?:\s+fy)?|fy)\s*(20\d{2})/i);
  if (directed) return Number(directed[1]);
  const years = [...paragraph.matchAll(/\b(20\d{2})\b/g)].map((match) => Number(match[1]));
  const unique = [...new Set(years)];
  return unique.length === 1 ? unique[0] : null;
}

function amountAfter(label: RegExp, paragraph: string): number | undefined {
  const match = label.exec(paragraph);
  if (!match || match.index == null) return undefined;
  const slice = paragraph.slice(match.index, match.index + 180);
  const amount = slice.match(/(\d{1,3}(?:,\d{3})+\.\d{2})/);
  return amount ? toNumber(amount[1]) : undefined;
}

function citationsFromPost(post: WpPost): Citation[] {
  const link = post.link;
  const html = post.content?.rendered;
  if (!link || !html) return [];
  const found: Citation[] = [];
  for (const paragraph of paragraphsOf(html)) {
    if (!/annual budget/i.test(paragraph)) continue;
    const year = budgetYear(paragraph);
    PESO.lastIndex = 0;
    const amounts = [...paragraph.matchAll(PESO)];
    if (!year || amounts.length === 0) continue;
    const proposedOnly =
      /panukala|proposed/i.test(paragraph) &&
      !/inaprubah|aprubado|approved|operative|resolution no/i.test(paragraph);
    if (proposedOnly) continue;
    const resolution = paragraph.match(/Resolution No\.\s*([A-Za-z0-9-]+)/i)?.[1];
    found.push({
      fiscalYear: year,
      totalAmount: toNumber(amounts[0][1]),
      generalFund: amountAfter(/General Fund/i, paragraph),
      specialEconomicEnterprise: amountAfter(/Special Economic Enterprise/i, paragraph),
      sourceUrl: link,
      date: (post.date ?? '').slice(0, 10),
      approved: /inaprubah|aprubado|approved|operative|resolution no/i.test(paragraph),
      resolution,
      paragraph,
    });
  }
  return found;
}

function pickBest(citations: Citation[]): Citation | undefined {
  const ranked = [...citations].sort((a, b) => {
    if (a.approved !== b.approved) return a.approved ? -1 : 1;
    return b.date.localeCompare(a.date);
  });
  return ranked[0];
}

async function refreshBudgets(existing: Budget[]): Promise<Budget[]> {
  let posts: WpPost[] = [];
  try {
    const [categoryPosts, searchHits] = await Promise.all([
      wp<WpPost[]>('/posts?categories=87&per_page=20&_fields=id,date,link,title,content'),
      wp<Array<{ url?: string }>>('/search?search=Annual%20Budget&per_page=10&subtype=post'),
    ]);
    posts = [...categoryPosts];
    const seen = new Set(posts.map((post) => canonicalUrl(post.link ?? '')));
    for (const hit of searchHits) {
      if (!hit.url || seen.has(canonicalUrl(hit.url))) continue;
      if (posts.length >= 16) break;
      const slug = decodeURIComponent(new URL(hit.url).pathname.split('/').filter(Boolean).pop() ?? '');
      const match = await wp<WpPost[]>(
        `/posts?slug=${encodeURIComponent(slug)}&_fields=id,date,link,title,content`,
      );
      if (match[0]?.link) {
        posts.push(match[0]);
        seen.add(canonicalUrl(match[0].link));
      }
    }
    for (const budget of existing) {
      const needle = budget.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const hits = await wp<Array<{ url?: string }>>(
        `/search?search=${encodeURIComponent(needle)}&per_page=3&subtype=post`,
      );
      for (const hit of hits) {
        if (!hit.url || seen.has(canonicalUrl(hit.url))) continue;
        const slug = decodeURIComponent(new URL(hit.url).pathname.split('/').filter(Boolean).pop() ?? '');
        const match = await wp<WpPost[]>(
          `/posts?slug=${encodeURIComponent(slug)}&_fields=id,date,link,title,content`,
        );
        if (match[0]?.link) {
          posts.push(match[0]);
          seen.add(canonicalUrl(match[0].link));
        }
      }
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'request failed';
    console.error(`Budget fetch failed: ${message}`);
    gaps.push({
      topic: 'Annual budgets',
      detail: 'The official budget articles did not load. Stored peso amounts, legal basis text, and status were kept.',
      sourceUrl: 'https://bayambang.gov.ph/',
    });
    return existing;
  }

  const citations = posts.flatMap(citationsFromPost);
  const next = existing.map((budget) => ({ ...budget }));

  for (const budget of next) {
    const sameAmount = citations.filter(
      (citation) =>
        citation.fiscalYear === budget.fiscalYear && Math.abs(citation.totalAmount - budget.totalAmount) < 0.001,
    );
    const confirming = pickBest(sameAmount.filter((citation) => citation.approved));
    if (confirming && canonicalUrl(confirming.sourceUrl) !== canonicalUrl(budget.sourceUrl)) {
      changes.push(
        `FY ${budget.fiscalYear} budget amount unchanged at ₱${budget.totalAmount.toLocaleString('en-PH')}; source set to ${confirming.sourceUrl}`,
      );
      budget.sourceUrl = confirming.sourceUrl;
    } else if (!confirming) {
      gaps.push({
        topic: `FY ${budget.fiscalYear} annual budget`,
        detail: `No fetched LGU article restated ₱${budget.totalAmount.toLocaleString('en-PH')} as the approved annual budget. The stored amount was kept.`,
        sourceUrl: budget.sourceUrl,
      });
    }

    if (
      confirming &&
      /operative|february 23|feb\.?\s*23/i.test(budget.legalBasis) &&
      !/operative/i.test(confirming.paragraph) &&
      !/february 23|feb\.?\s*23/i.test(confirming.paragraph)
    ) {
      gaps.push({
        topic: `FY ${budget.fiscalYear} operative status`,
        detail:
          'The stored legal basis mentions an operative declaration that the confirming LGU article does not restate. The stored legal basis was left unchanged.',
        sourceUrl: confirming.sourceUrl,
      });
    }

    const revisions = citations.filter(
      (citation) =>
        citation.approved &&
        citation.fiscalYear === budget.fiscalYear &&
        Math.abs(citation.totalAmount - budget.totalAmount) >= 0.001,
    );
    const revision = pickBest(revisions);
    if (revision) {
      const previous = budget.totalAmount;
      budget.totalAmount = revision.totalAmount;
      if (revision.generalFund != null) budget.generalFund = revision.generalFund;
      if (revision.specialEconomicEnterprise != null) {
        budget.specialEconomicEnterprise = revision.specialEconomicEnterprise;
      }
      budget.sourceUrl = revision.sourceUrl;
      if (revision.resolution && !budget.legalBasis.includes(revision.resolution)) {
        budget.legalBasis = `Sangguniang Panlalawigan Resolution No. ${revision.resolution}`;
      }
      changes.push(
        `FY ${budget.fiscalYear} total updated from ₱${previous.toLocaleString('en-PH')} to ₱${revision.totalAmount.toLocaleString('en-PH')} (${revision.sourceUrl})`,
      );
    }
  }

  const maxYear = Math.max(...next.map((budget) => budget.fiscalYear));
  const newerYears = [...new Set(citations.filter((citation) => citation.approved && citation.fiscalYear > maxYear).map((citation) => citation.fiscalYear))];
  for (const year of newerYears.sort((a, b) => b - a)) {
    const citation = pickBest(citations.filter((item) => item.approved && item.fiscalYear === year));
    if (!citation) continue;
    const status = /operative/i.test(citation.paragraph)
      ? `Operative (FY ${year})`
      : citation.resolution
        ? `Enacted (FY ${year})`
        : `Approved (FY ${year})`;
    next.push({
      fiscalYear: year,
      totalAmount: citation.totalAmount,
      generalFund: citation.generalFund,
      specialEconomicEnterprise: citation.specialEconomicEnterprise,
      legalBasis: citation.resolution
        ? `Sangguniang Panlalawigan Resolution No. ${citation.resolution}`
        : 'Approved figure stated in the linked LGU announcement',
      status,
      sourceUrl: citation.sourceUrl,
    });
    changes.push(
      `Added FY ${year} annual budget ₱${citation.totalAmount.toLocaleString('en-PH')} (${citation.sourceUrl})`,
    );
  }

  if (newerYears.length === 0) {
    gaps.push({
      topic: 'Newer annual budget',
      detail: `No approved municipal annual budget newer than FY ${maxYear} with a centavo total was found on bayambang.gov.ph.`,
      sourceUrl: 'https://bayambang.gov.ph/',
    });
  }

  return next.sort((a, b) => b.fiscalYear - a.fiscalYear);
}

function officeFromNoaTitle(title: string): string {
  const withoutParens = title.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const match = withoutParens.match(/\bfor\s+(.+)$/i);
  if (!match) return 'Bids and Awards Committee (BAC)';
  const office = match[1].trim();
  if (office.length < 2 || office.length > 90) return 'Bids and Awards Committee (BAC)';
  return office;
}

function procurementFromPost(
  post: WpPost,
  type: Procurement['type'],
  officeOrScope: string,
): Procurement | null {
  const title = rendered(post.title);
  const link = post.link;
  const date = (post.date ?? '').slice(0, 10);
  if (!post.id || !title || !link || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  if (!link.startsWith('https://bayambang.gov.ph/')) return null;
  const prefix = type === 'Notice of Award' ? 'noa' : type === 'Invitation to Bid' ? 'itb' : 'app';
  return {
    id: `${prefix}-${post.id}`,
    type,
    date,
    title,
    officeOrScope: type === 'Notice of Award' ? officeFromNoaTitle(title) : officeOrScope,
    sourceUrl: link,
  };
}

async function refreshProcurement(existing: Procurement[]): Promise<Procurement[]> {
  try {
    const [awards, invitations, app2026, olderApps] = await Promise.all([
      wp<WpPost[]>('/notice_of_award?per_page=20&_fields=id,date,link,title'),
      wp<WpPost[]>('/invitation_to_bid?per_page=20&_fields=id,date,link,title'),
      wp<WpPost[]>('/app_2026?per_page=20&_fields=id,date,link,title'),
      wp<WpPost[]>('/ept_app?per_page=10&_fields=id,date,link,title'),
    ]);
    const incoming: Procurement[] = [];
    for (const post of awards) {
      const item = procurementFromPost(post, 'Notice of Award', 'Bids and Awards Committee (BAC)');
      if (item) incoming.push(item);
    }
    for (const post of invitations) {
      const item = procurementFromPost(post, 'Invitation to Bid', 'Bids and Awards Committee (BAC)');
      if (item) incoming.push(item);
    }
    for (const post of app2026) {
      const item = procurementFromPost(post, 'Annual Procurement Plan', 'Municipal Government of Bayambang');
      if (item && !/indicative/i.test(item.title)) incoming.push(item);
    }
    let skippedAmbiguousApps = 0;
    for (const post of olderApps) {
      const title = rendered(post.title);
      if (/indicative/i.test(title) || !/2026/.test(title)) {
        skippedAmbiguousApps += 1;
        continue;
      }
      const item = procurementFromPost(post, 'Annual Procurement Plan', 'Municipal Government of Bayambang');
      if (item) incoming.push(item);
    }
    if (skippedAmbiguousApps > 0) {
      gaps.push({
        topic: 'Older procurement plans',
        detail:
          'Indicative annual procurement plans, and plans whose title does not state 2026, were not added. Plans already stored were kept.',
        sourceUrl: 'https://bayambang.gov.ph/app/',
      });
    }

    const known = new Set(existing.map((item) => canonicalUrl(item.sourceUrl)));
    const added = incoming.filter((item) => !known.has(canonicalUrl(item.sourceUrl)));
    for (const item of added) {
      changes.push(`Procurement added: ${item.date} ${item.type} — ${item.title} (${item.sourceUrl})`);
    }
    return [...existing, ...added].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'request failed';
    console.error(`Procurement fetch failed: ${message}`);
    gaps.push({
      topic: 'Procurement notices',
      detail: 'The official bids feed did not load. Stored notices were kept.',
      sourceUrl: 'https://bayambang.gov.ph/bids-and-awards/',
    });
    return existing;
  }
}

async function categoryNames(): Promise<Map<number, string>> {
  const names = new Map<number, string>();
  for (let page = 1; page <= 5; page += 1) {
    try {
      const batch = await wp<Array<{ id: number; name: string }>>(
        `/categories?per_page=100&page=${page}&_fields=id,name`,
      );
      for (const category of batch) names.set(category.id, decode(category.name));
      if (batch.length < 100) break;
    } catch {
      break;
    }
  }
  return names;
}

async function refreshNews(existing: News[]): Promise<News[]> {
  try {
    const [posts, categories] = await Promise.all([
      wp<WpPost[]>('/posts?per_page=8&_fields=id,date,link,title,excerpt,categories'),
      categoryNames(),
    ]);
    const next: News[] = [];
    for (const post of posts) {
      const title = rendered(post.title);
      const excerpt = rendered(post.excerpt);
      const date = (post.date ?? '').slice(0, 10);
      const sourceUrl = post.link ?? '';
      if (!title || !excerpt || !sourceUrl.startsWith('https://bayambang.gov.ph/')) continue;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
      const categoryId = post.categories?.[0];
      const tag = (categoryId != null && categories.get(categoryId)) || 'Official';
      next.push({ date, title, excerpt, sourceUrl, tag });
      if (next.length === NEWS_LIMIT) break;
    }
    if (next.length === 0) {
      gaps.push({
        topic: 'Latest news',
        detail: 'The official news feed returned no post with a title, date, excerpt, and URL. Existing headlines were kept.',
        sourceUrl: 'https://bayambang.gov.ph/news/',
      });
      return existing;
    }
    const before = existing.map((item) => item.sourceUrl).join('|');
    const after = next.map((item) => item.sourceUrl).join('|');
    if (before !== after) {
      for (const item of next) {
        changes.push(`News: ${item.date} [${item.tag}] ${item.title} (${item.sourceUrl})`);
      }
    }
    return next;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'request failed';
    console.error(`News fetch failed: ${message}`);
    gaps.push({
      topic: 'Latest news',
      detail: 'The official news feed did not load. Existing headlines were kept.',
      sourceUrl: 'https://bayambang.gov.ph/news/',
    });
    return existing;
  }
}

async function projectGaps(): Promise<void> {
  try {
    const pages = await wp<WpPost[]>('/pages?slug=soma-2026&_fields=link,content');
    const page = pages[0];
    const text = page?.content?.rendered ? decode(page.content.rendered) : '';
    const sourceUrl = page?.link || 'https://bayambang.gov.ph/soma-2026/';
    if (!text) {
      gaps.push({
        topic: 'Local projects',
        detail: 'The SOMA 2026 page did not load. Stored project amounts were kept.',
        sourceUrl,
      });
      return;
    }
    if (/284-million/i.test(text) && /319\.18-million/i.test(text) && /San Gabriel/i.test(text)) {
      gaps.push({
        topic: 'San Gabriel II–Pantol farm-to-market road',
        detail:
          'SOMA 2026 states both a ₱284-million Phase 2 figure and a P319.18-million road opening and concreting figure. The stored ₱319,180,000 was left in place because the page does not say one replaces the other.',
        sourceUrl,
      });
    }
    if (/humigit-kumulang 300M/i.test(text)) {
      gaps.push({
        topic: 'Wawa Bridge',
        detail:
          'SOMA 2026 describes DPWH funding as approximately 300 million pesos. The stored ~₱300,000,000 was not replaced with an exact centavo amount.',
        sourceUrl,
      });
    }
    if (!/P308 Million/i.test(text)) {
      gaps.push({
        topic: 'Bayambang Polytechnic College campus',
        detail:
          'The fetched SOMA 2026 page did not restate the stored ₱308,000,000 campus figure, so that amount was left unchanged.',
        sourceUrl,
      });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'request failed';
    console.error(`SOMA fetch failed: ${message}`);
    gaps.push({
      topic: 'Local projects',
      detail: 'The SOMA 2026 page did not load. Stored project amounts were kept.',
      sourceUrl: 'https://bayambang.gov.ph/soma-2026/',
    });
  }
}

async function probe(source: string, url: string, interpret: (status: number, body: string) => string | null) {
  try {
    const { status, body } = await fetchText(url, 15000);
    const reason = interpret(status, body);
    if (reason) skips.push({ source, url, reason });
  } catch {
    skips.push({
      source,
      url,
      reason: 'Automated fetch failed. Last good figures were kept.',
    });
  }
}

async function probeOtherSources(): Promise<void> {
  const note = (source: string, status: number) => {
    console.error(`${source}: HTTP ${status}`);
  };
  await Promise.all([
    probe(
      'PhilGEPS',
      'https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/SplashOpenOpportunitiesUI.aspx?menuIndex=3',
      (status) => {
        note('PhilGEPS', status);
        return 'No municipality-filtered Bayambang notice list was read. LGU bids notices were kept.';
      },
    ),
    probe('Commission on Audit', 'https://www.coa.gov.ph/', (status) => {
      note('Commission on Audit', status);
      return 'No Bayambang audit figure was read. Stored audit notes were kept.';
    }),
    probe('Bureau of Local Government Finance', 'https://blgf.gov.ph/', (status) => {
      note('Bureau of Local Government Finance', status);
      return 'No Bayambang budget figure was read. Stored budget amounts were kept.';
    }),
    probe('Department of Budget and Management', 'https://www.dbm.gov.ph/', (status) => {
      note('Department of Budget and Management', status);
      return 'No Bayambang SAAOB figure was read. A full SAAOB series was not added.';
    }),
    probe('Philippine Statistics Authority', 'https://psa.gov.ph/', (status) => {
      note('Philippine Statistics Authority', status);
      return 'No newer municipal PSA figure was read. Stored 2020 population and 2021 poverty figures were kept.';
    }),
    probe('Official Gazette', 'https://www.officialgazette.gov.ph/', (status) => {
      note('Official Gazette', status);
      return 'No Bayambang issuance was read. Stored ordinances were kept.';
    }),
    probe('Department of Public Works and Highways', 'https://www.dpwh.gov.ph/', (status) => {
      note('Department of Public Works and Highways', status);
      return 'No Bayambang project-cost feed was read. Stored project amounts were kept.';
    }),
    probe('LGU Facebook (Balon Bayambang)', 'https://www.facebook.com/BalonBayambang', (status) => {
      note('LGU Facebook', status);
      return 'The public page is not a stable post feed without an access token. No token is configured. Official website posts were used instead.';
    }),
  ]);
}

function stableGaps(items: Gap[]): Gap[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = `${item.topic}|${item.detail}|${item.sourceUrl}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function main() {
  const budgets = readJson<Budget[]>('src/data/live/budgets.json');
  const procurement = readJson<Procurement[]>('src/data/live/procurement.json');
  const news = readJson<News[]>('src/data/live/news.json');

  const nextBudgets = await refreshBudgets(budgets);
  const nextProcurement = await refreshProcurement(procurement);
  const nextNews = await refreshNews(news);
  await projectGaps();
  await probeOtherSources();

  const report = {
    cadence: 'Daily at 06:00 Asia/Manila via GitHub Actions cron 0 22 * * * UTC, plus workflow_dispatch.',
    rules: [
      'Only figures and headlines copied from a fetched public page are written.',
      'Ambiguous or missing sources leave the stored value in place and add a gap here.',
    ],
    gaps: stableGaps(gaps).sort(
      (a, b) => a.topic.localeCompare(b.topic) || a.detail.localeCompare(b.detail) || a.sourceUrl.localeCompare(b.sourceUrl),
    ),
    skippedSources: skips.sort((a, b) => a.source.localeCompare(b.source)),
  };

  const wroteBudgets = writeIfChanged('src/data/live/budgets.json', nextBudgets);
  const wroteProcurement = writeIfChanged('src/data/live/procurement.json', nextProcurement);
  const wroteNews = writeIfChanged('src/data/live/news.json', nextNews);
  let wroteReport = false;
  const reportPath = 'src/data/live/refresh-report.json';
  const reportText = `${JSON.stringify(report, null, 2)}\n`;
  try {
    wroteReport = readFileSync(join(root, reportPath), 'utf8') !== reportText;
  } catch {
    wroteReport = true;
  }
  if (wroteReport) writeFileSync(join(root, reportPath), reportText);

  const lines = [
    '## Public fact refresh',
    '',
    wroteBudgets || wroteProcurement || wroteNews || wroteReport
      ? 'Data files changed. Run the site export before committing.'
      : 'No cited fact, citation URL, or recorded gap changed. Do not open a commit.',
    '',
    '### Changes',
    ...(changes.length ? changes.map((line) => `- ${line}`) : ['- None']),
    '',
    '### Gaps left in place',
    ...(report.gaps.length
      ? report.gaps.map((gap) => `- ${gap.topic}: ${gap.detail} (${gap.sourceUrl})`)
      : ['- None']),
    '',
    '### Sources skipped',
    ...(report.skippedSources.length
      ? report.skippedSources.map((skip) => `- ${skip.source} (${skip.url}): ${skip.reason}`)
      : ['- None']),
    '',
  ];
  console.log(lines.join('\n'));
}

try {
  await main();
} catch (error: unknown) {
  const message = error instanceof Error ? error.message : 'refresh failed';
  console.error(message);
  console.log(`## Public fact refresh\n\nThe refresh script stopped: ${message}\nStored facts were not rewritten.`);
  throw error;
}
