import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import {
  SITE,
  CURRENCIES,
  SERVICES,
  DEMOS,
  ESTIMATOR,
} from './src/data/site-data.mjs';
import { renderLayout } from './src/components/layout.mjs';
import { buildHomePage } from './src/pages/home.mjs';
import { buildServicesPage } from './src/pages/services.mjs';
import { buildServiceDetailPage } from './src/pages/service-detail.mjs';
import { buildWorkPage } from './src/pages/work.mjs';
import { buildAboutPage } from './src/pages/about.mjs';
import { buildContactPage } from './src/pages/contact.mjs';
import { buildPaymentsPage } from './src/pages/payments.mjs';
import { buildPrivacyPage } from './src/pages/privacy.mjs';
import { buildNotFoundPage } from './src/pages/not-found.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

function hashFile(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('md5').update(buf).digest('hex').slice(0, 8);
}

// Safe CSS minifier: strips comments & collapses whitespace outside quoted strings
// while keeping operator spacing inside calc()/clamp()/min()/max() intact.
function minifyCss(css) {
  let out = '';
  let i = 0;
  const len = css.length;
  let inQuote = '';
  let pendingSpace = false;

  while (i < len) {
    const ch = css[i];
    const next = css[i + 1];

    if (inQuote) {
      out += ch;
      if (ch === '\\' && i + 1 < len) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === inQuote) inQuote = '';
      i++;
      continue;
    }

    if (ch === '"' || ch === "'") {
      if (pendingSpace) { out += ' '; pendingSpace = false; }
      inQuote = ch;
      out += ch;
      i++;
      continue;
    }

    if (ch === '/' && next === '*') {
      i += 2;
      while (i < len && !(css[i] === '*' && css[i + 1] === '/')) i++;
      i += 2;
      continue;
    }

    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      pendingSpace = true;
      i++;
      continue;
    }

    if (pendingSpace) {
      const prev = out[out.length - 1] || '';
      const dropSpace =
        !prev ||
        prev === '{' || prev === '}' || prev === ';' || prev === ':' || prev === ',' || prev === '(' || prev === '[' ||
        ch === '{' || ch === '}' || ch === ';' || ch === ',' || ch === ')' || ch === ']';
      // Preserve space after ':' only if needed? No, 'color:red' is valid; keep space before '+'/'-' for calc()
      if (!dropSpace || ch === '+' || ch === '-' || prev === '+' || prev === '-') {
        // Only keep space around '+'/'-' inside expressions (when preceded/followed carefully)
        if (!dropSpace) out += ' ';
        else if ((ch === '+' || ch === '-' || prev === '+' || prev === '-') && prev !== '(' && prev !== '{' && prev !== ';' && prev !== ':' && prev !== ',' && ch !== ',' && ch !== ';' && ch !== ')') {
          out += ' ';
        }
      }
      pendingSpace = false;
    }

    if (ch === '}' && out[out.length - 1] === ';') {
      out = out.slice(0, -1);
    }
    out += ch;
    i++;
  }
  return out;
}

// 1. Write shared runtime data bundle (assets/js/data.js) + minified stylesheet (assets/css/main.min.css)
const dataJsContent = `window.__DEMO_DATA__ = ${JSON.stringify(DEMOS)};
window.__ESTIMATOR__ = ${JSON.stringify(ESTIMATOR)};
window.__CURRENCIES__ = ${JSON.stringify(CURRENCIES)};
`;
const dataJsPath = path.join(ROOT, 'assets', 'js', 'data.js');
fs.writeFileSync(dataJsPath, dataJsContent, 'utf8');

const rawCssPath = path.join(ROOT, 'assets', 'css', 'main.css');
const minCssPath = path.join(ROOT, 'assets', 'css', 'main.min.css');
const minCssContent = minifyCss(fs.readFileSync(rawCssPath, 'utf8'));
fs.writeFileSync(minCssPath, minCssContent, 'utf8');

const cssHash = hashFile(minCssPath);
const jsHash = hashFile(path.join(ROOT, 'assets', 'js', 'app.js'));
const dataHash = hashFile(dataJsPath);
const vortexHash = hashFile(path.join(ROOT, 'assets', 'js', 'vortex.js'));

// 2. Render all 12 canonical pages + 404.html
const pages = [
  { out: 'index.html', priority: '1.0', changefreq: 'weekly', data: buildHomePage({ vortexHash }) },
  { out: 'services/index.html', priority: '0.9', changefreq: 'weekly', data: buildServicesPage() },
  ...SERVICES.map((svc) => ({
    out: `services/${svc.slug}/index.html`,
    priority: '0.9',
    changefreq: 'monthly',
    data: buildServiceDetailPage(svc),
  })),
  { out: 'work/index.html', priority: '0.8', changefreq: 'monthly', data: buildWorkPage() },
  { out: 'about/index.html', priority: '0.7', changefreq: 'monthly', data: buildAboutPage() },
  { out: 'contact/index.html', priority: '0.8', changefreq: 'monthly', data: buildContactPage() },
  { out: 'payments/index.html', priority: '0.7', changefreq: 'monthly', data: buildPaymentsPage() },
  { out: 'privacy-policy/index.html', priority: '0.4', changefreq: 'yearly', data: buildPrivacyPage() },
  { out: '404.html', sitemapSkip: true, data: buildNotFoundPage() },
];

function rewriteRelativePaths(html, pageOut) {
  const depth = pageOut.split('/').length - 1;
  const relRoot = depth === 0 ? './' : '../'.repeat(depth);
  const assetPrefix = pageOut === '404.html' ? '' : relRoot;
  const metaTag = `<meta name="eg-base" content="${relRoot}" />`;
  const notFoundBaseScript =
    pageOut === '404.html'
      ? `\n  <script>(function(){var b=location.pathname.indexOf('/egtechpk/')===0?'/egtechpk/':'/';var s=document.createElement('base');s.href=b;document.head.prepend(s);})()</script>`
      : '';

  return html
    .replace('</title>', `</title>\n  ${metaTag}${notFoundBaseScript}`)
    .replace(/\b(href|src)="\/([^"]*)"/g, (_full, attr, tail) => {
      if (tail === '') {
        return `${attr}="${pageOut === '404.html' ? './' : relRoot}"`;
      }
      return `${attr}="${assetPrefix}${tail}"`;
    });
}

for (const page of pages) {
  const rawHtml = renderLayout({
    ...page.data,
    cssHash,
    jsHash,
    dataHash,
  });
  const html = rewriteRelativePaths(rawHtml, page.out);
  const target = path.join(ROOT, page.out);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html, 'utf8');
}

// 3. Regenerate sitemap.xml
const sitemapUrls = pages
  .filter((p) => !p.sitemapSkip)
  .map(
    (p) => `  <url>
    <loc>${SITE.url}${p.data.canonicalPath}</loc>
    <lastmod>${SITE.sitemapDate}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join('\n');

fs.writeFileSync(
  path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
  'utf8'
);

console.log(`Built ${pages.length} HTML files + data.js + sitemap.xml (css=${cssHash}, js=${jsHash}, data=${dataHash})`);
