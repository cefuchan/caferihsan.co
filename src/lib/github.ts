export interface Repository {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  updated_at: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  homepage?: string | null;
  featured?: boolean;
}
export interface RepoResult { repos: Repository[]; count: number | null; source: 'github' | 'fallback'; }
interface Options { fetcher?: typeof fetch; fallback?: unknown; token?: string; warn?: (message: string) => void; }

export function normalizeRepositories(input: unknown): Repository[] {
  if (!Array.isArray(input)) return [];
  const result = new Map<string, Repository>();
  for (const value of input) {
    if (!value || typeof value !== 'object' || value.fork || value.archived || value.private) continue;
    if (typeof value.name !== 'string' || typeof value.html_url !== 'string') continue;
    if (!/^https:\/\/github\.com\/cefuchan\/[^/?#]+$/i.test(value.html_url)) continue;
    result.set(value.html_url.toLowerCase(), {
      name: value.name,
      description: typeof value.description === 'string' ? value.description : null,
      html_url: value.html_url,
      language: typeof value.language === 'string' ? value.language : null,
      updated_at: typeof value.updated_at === 'string' && Number.isFinite(Date.parse(value.updated_at)) ? value.updated_at : null,
      stargazers_count: Number.isInteger(value.stargazers_count) && value.stargazers_count > 0 ? value.stargazers_count : 0,
      fork: false,
      archived: false,
      homepage: safeWebUrl(value.homepage),
    });
  }
  return [...result.values()].sort((a, b) => (b.updated_at ? Date.parse(b.updated_at) : 0) - (a.updated_at ? Date.parse(a.updated_at) : 0) || a.name.localeCompare(b.name, 'tr'));
}

export function safeWebUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return /^https?:$/.test(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

interface RepoSettings {
  gizlenecekler: string[];
  oneCikanlar: string[];
  repolar: Record<string, { aciklama: string; canli?: string }>;
}
export function applyRepoSettings(result: RepoResult, settings: RepoSettings): RepoResult {
  const hidden = new Set(settings.gizlenecekler.map(name => name.toLowerCase()));
  const featured = settings.oneCikanlar.map(name => name.toLowerCase());
  const entries = new Map(Object.entries(settings.repolar).map(([name, value]) => [name.toLowerCase(), value]));
  const repos = result.repos.filter(repo => !hidden.has(repo.name.toLowerCase())).map(repo => {
    const manual = entries.get(repo.name.toLowerCase());
    return { ...repo, description: repo.description?.trim() || manual?.aciklama.trim() || null, homepage: safeWebUrl(manual?.canli) ?? safeWebUrl(repo.homepage), featured: featured.includes(repo.name.toLowerCase()) };
  }).sort((a, b) => {
    const rank = (name: string) => { const i = featured.indexOf(name.toLowerCase()); return i < 0 ? Infinity : i; };
    return rank(a.name) - rank(b.name) || 0;
  });
  return { ...result, repos, count: result.source === 'github' ? repos.length : null };
}

export async function loadRepositories({ fetcher = fetch, fallback = [], token, warn = console.warn }: Options = {}): Promise<RepoResult> {
  try {
    let url: string | null = 'https://api.github.com/users/cefuchan/repos?per_page=100&sort=updated&type=owner';
    const collected: unknown[] = [];
    const visited = new Set<string>();
    while (url) {
      if (visited.has(url)) throw new Error('Repeated GitHub page.');
      visited.add(url);
      const response: Response = await fetcher(url, {
        headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2026-03-10', 'User-Agent': 'caferihsan.co-static-build', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
      const page: unknown = await response.json();
      if (!Array.isArray(page)) throw new Error('Invalid GitHub response.');
      collected.push(...page);
      const next: string | undefined = response.headers.get('link')?.match(/<([^>]+)>;\s*rel="next"/)?.[1];
      if (next) {
        const target = new URL(next);
        if (target.origin !== 'https://api.github.com' || target.pathname !== '/users/cefuchan/repos') throw new Error('Invalid GitHub pagination URL.');
      }
      url = next ?? null;
    }
    const repos = normalizeRepositories(collected);
    return { repos, count: repos.length, source: 'github' };
  } catch {
    warn('[github] API alınamadı; src/data/repos.json yedeği kullanılıyor. Ana sayfa repo sayacı gizlendi.');
    return { repos: normalizeRepositories(fallback), count: null, source: 'fallback' };
  }
}
