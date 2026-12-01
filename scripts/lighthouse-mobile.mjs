import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';

const phase = process.argv[2] ?? 'final';
if (!/^[a-z0-9-]+$/.test(phase)) throw new Error('Geçersiz rapor klasörü.');
const directory = resolve('reports/lighthouse', phase);
await mkdir(directory, { recursive: true });
const chrome = await launch({ chromePath: process.env.CHROME_PATH, chromeFlags: ['--headless=new', '--disable-gpu'], logLevel: 'error' });
const pages = [['ana-sayfa', '/'], ['isler', '/isler'], ['vaka-dec-crane', '/isler/dec-crane'], ['kod', '/kod']];
const summary = [];
try {
  for (const [name, path] of pages) {
    if (process.argv[3] && process.argv[3] !== name) continue;
    if (path.startsWith('/isler/') && !existsSync(resolve('dist', path.slice(1), 'index.html'))) continue;
    const result = await lighthouse(`http://127.0.0.1:4322${path}`, { port: chrome.port, logLevel: 'error', output: ['html', 'json'], onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'], formFactor: 'mobile' });
    if (!result || result.lhr.runtimeError) throw new Error(JSON.stringify(result?.lhr.runtimeError));
    await writeFile(resolve(directory, `${name}.html`), result.report[0]);
    await writeFile(resolve(directory, `${name}.json`), result.report[1]);
    const row = { path, version: result.lhr.lighthouseVersion, timestamp: result.lhr.fetchTime, scores: Object.fromEntries(Object.entries(result.lhr.categories).map(([key, value]) => [key, Math.round(value.score * 100)])), metrics: Object.fromEntries(['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'speed-index'].map(key => [key, result.lhr.audits[key].displayValue])), failed: Object.entries(result.lhr.audits).filter(([, value]) => value.score !== null && value.score < 1 && value.scoreDisplayMode !== 'informative').map(([id, value]) => ({ id, title: value.title, score: value.score, description: value.description, items: value.details?.items })) };
    summary.push(row);
    console.log(JSON.stringify({ path, scores: row.scores, metrics: row.metrics }));
    await writeFile(resolve(directory, 'summary.json'), JSON.stringify(summary, null, 2));
  }
} finally { chrome.kill(); }
