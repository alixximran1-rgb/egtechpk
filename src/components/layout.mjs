import {
  SITE,
  NAV_LINKS,
  CURRENCIES,
  SERVICES,
  ESTIMATOR,
} from '../data/site-data.mjs';

export function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const ICONS = {
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
  whatsapp: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  mail: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  chevronDown: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  volumeOn: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
};

export function waLink(text) {
  return `https://wa.me/${SITE.whatsappNum}?text=${encodeURIComponent(text)}`;
}

export function renderTechInline(tags) {
  return `<div class="stack-inline">${tags
    .map((t) => `<span>${esc(t)}</span>`)
    .join('<span class="stack-sep" aria-hidden="true">&middot;</span>')}</div>`;
}

export function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: SITE.altName,
    url: `${SITE.url}/`,
    logo: `${SITE.url}${SITE.logoPath}`,
    image: SITE.ogImage,
    description:
      'Lahore-based software and AI engineering studio building fast business websites, custom ERP/CRM software, 24/7 AI calling agents, WhatsApp automation, and online stores for global businesses.',
    email: SITE.email,
    foundingDate: '2026',
    founder: SITE.founders.map((f) => ({
      '@type': 'Person',
      '@id': `${SITE.url}/#${f.id}`,
      name: f.name,
      jobTitle: f.title,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.location.lat,
      longitude: SITE.location.lng,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SITE.email,
      availableLanguage: ['English', 'Urdu'],
      areaServed: ['PK', 'US', 'GB', 'AU'],
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '23:00',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Lahore' },
      { '@type': 'Country', name: 'Pakistan' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Australia' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    priceRange: '$',
    knowsLanguage: ['en', 'ur'],
    sameAs: [SITE.instagram],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital & Software Engineering Services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        price: String(s.numericPrice),
        priceCurrency: 'USD',
        url: `${SITE.url}${s.href}`,
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          description: s.summary,
          url: `${SITE.url}${s.href}`,
        },
      })),
    },
  };
}

export function renderLayout({
  pageKey,
  title,
  description,
  canonicalPath,
  ogTitle,
  ogDescription,
  schemas = [],
  cssHash,
  jsHash,
  dataHash,
  body,
  noindex = false,
  isHome = false,
  headExtra = '',
  bodyEndExtra = '',
}) {
  const canonicalUrl = `${SITE.url}${canonicalPath}`;
  const allSchemas = [
    orgSchema(),
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      alternateName: SITE.altName,
      publisher: { '@id': `${SITE.url}/#organization` },
      inLanguage: 'en',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': `${SITE.url}/#organization` },
      inLanguage: 'en',
    },
    ...schemas,
  ];

  const schemaScripts = allSchemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n  ');

  const navHtml = NAV_LINKS.map(
    (item) =>
      `<a href="${item.href}" class="${pageKey === item.key ? 'is-active' : ''}">${esc(item.label)}</a>`
  ).join('');

  const countryOptions = Object.values(CURRENCIES)
    .map(
      (c, idx) => `
      <button type="button" class="country-option ${idx === 0 ? 'is-active' : ''}" data-set-country="${c.key}" role="menuitem">
        <span class="country-option-left">${c.flagSvg}<span>${esc(c.country)}</span></span>
        <span class="country-code">${esc(c.shortLabel)}</span>
      </button>`
    )
    .join('');

  const mobileCountryPills = Object.values(CURRENCIES)
    .map(
      (c, idx) => `
      <button type="button" class="currency-pill-btn ${idx === 0 ? 'is-active' : ''}" data-set-country="${c.key}">
        ${c.flagSvg}<span>${esc(c.code)}</span>
      </button>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}" />
  <meta name="google-site-verification" content="${SITE.googleVerification}" />
  <meta name="author" content="${SITE.name}" />
  <meta name="color-scheme" content="dark" />
  <meta name="theme-color" content="${SITE.themeColor}" />
  <meta name="apple-mobile-web-app-title" content="${SITE.name}" />
  <meta name="format-detection" content="telephone=no" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="en" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
  <link rel="icon" href="/assets/img/favicon-32.png" type="image/png" sizes="32x32" />
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png" sizes="180x180" />
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/jakarta-800.woff2" crossorigin />
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/jakarta-700.woff2" crossorigin />
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter-400.woff2" crossorigin />
  <link rel="stylesheet" href="/assets/css/main.min.css?v=${cssHash}" />
  <script>(function(){try{var p=new URLSearchParams(location.search).get('country');var c=(p||localStorage.getItem('egtech_country')||'usa').toLowerCase();if(c==='uk'||c==='au'||c==='pk'){document.documentElement.dataset.pendingCurrency=c;}}catch(e){}})()</script>
  <noscript><style>html[data-pending-currency] [data-price-key]{visibility:visible!important}</style></noscript>
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${SITE.name}" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${esc(ogTitle || title)}" />
  <meta property="og:description" content="${esc(ogDescription || description)}" />
  <meta property="og:image" content="${SITE.ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="EG Tech — Websites, Custom ERP/CRM, Shopify & AI Systems" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@egtechpk" />
  <meta name="twitter:title" content="${esc(ogTitle || title)}" />
  <meta name="twitter:description" content="${esc(ogDescription || description)}" />
  <meta name="twitter:image" content="${SITE.ogImage}" />
  ${schemaScripts}
  ${headExtra}
</head>
<body class="${isHome ? 'page-home' : `page-sub page-${esc(pageKey || 'sub')}`}" data-page="${esc(pageKey || (isHome ? 'home' : 'sub'))}">
  <canvas id="cosmosBg" class="cosmos-bg-canvas" aria-hidden="true"></canvas>
  <header class="site-masthead" data-masthead>
    <div class="scroll-progress" aria-hidden="true"><span data-scroll-progress></span></div>
    <div class="container">
      <div class="masthead-bar">
        <a href="/" class="brand-lockup" aria-label="EG Tech Home">
          <span class="brand-mark">
            <img src="${SITE.logoPath}" alt="EG Tech logo" width="21" height="21" />
          </span>
          <strong class="brand-name">EG Tech</strong>
        </a>

        <nav class="masthead-nav" aria-label="Primary navigation">
          ${navHtml}
        </nav>

        <div class="masthead-tools">
          <div class="country-switcher" data-country-switcher>
            <button type="button" class="country-trigger" data-country-toggle aria-expanded="false" aria-label="Select country and currency">
              <span data-country-current class="country-current-wrap">
                ${CURRENCIES.usa.flagSvg}<span>USA · USD</span>
              </span>
              ${ICONS.chevronDown}
            </button>
            <div class="country-menu" data-country-menu role="menu">
              ${countryOptions}
            </div>
          </div>

          <div class="contact-switcher" data-contact-switcher>
            <button type="button" class="contact-trigger" data-contact-toggle aria-expanded="false" aria-label="Contact Us — Email and WhatsApp">
              ${ICONS.mail}
              <span>Contact Us</span>
              ${ICONS.chevronDown}
            </button>
            <div class="contact-menu" data-contact-menu role="region" aria-label="Direct contact details">
              <div class="contact-menu-head">
                <span>Contact Us</span>
                <small>Under 4h reply</small>
              </div>
              <a href="mailto:${SITE.founder.email}" class="contact-menu-row">
                <span class="contact-menu-ico">${ICONS.mail}</span>
                <span class="contact-menu-meta">
                  <span class="contact-menu-label">Mail &middot; ${esc(SITE.founder.name)}</span>
                  <span class="contact-menu-value">${esc(SITE.founder.email)}</span>
                </span>
              </a>
              <a href="mailto:${SITE.coFounder.email}" class="contact-menu-row">
                <span class="contact-menu-ico">${ICONS.mail}</span>
                <span class="contact-menu-meta">
                  <span class="contact-menu-label">Mail &middot; ${esc(SITE.coFounder.name)}</span>
                  <span class="contact-menu-value">${esc(SITE.coFounder.email)}</span>
                </span>
              </a>
              <a href="${waLink("Hi Hammad! Let's discuss my project.")}" target="_blank" rel="noopener" class="contact-menu-row is-wa">
                <span class="contact-menu-ico">${ICONS.whatsapp}</span>
                <span class="contact-menu-meta">
                  <span class="contact-menu-label">WhatsApp &middot; ${esc(SITE.founder.name)}</span>
                  <span class="contact-menu-value">Direct WhatsApp Chat</span>
                </span>
              </a>
              <a href="https://wa.me/${SITE.coFounder.whatsappNum}?text=${encodeURIComponent("Hi Ali! Let's discuss a project.")}" target="_blank" rel="noopener" class="contact-menu-row is-wa">
                <span class="contact-menu-ico">${ICONS.whatsapp}</span>
                <span class="contact-menu-meta">
                  <span class="contact-menu-label">WhatsApp &middot; ${esc(SITE.coFounder.name)}</span>
                  <span class="contact-menu-value">Direct WhatsApp Chat</span>
                </span>
              </a>
              <a href="/contact/" class="contact-menu-footer">
                <span>Open Project Inquiry Form</span>
                ${ICONS.arrowRight}
              </a>
            </div>
          </div>
          <a href="/contact/" class="btn btn-accent btn-sm masthead-cta">
            <span>Start Project</span>
            ${ICONS.arrowRight}
          </a>

          <button type="button" class="menu-toggle" data-menu-toggle aria-expanded="false" aria-label="Toggle navigation menu">
            ${ICONS.menu}
          </button>
        </div>
      </div>

      <div class="mobile-drawer" data-mobile-drawer>
        <nav aria-label="Mobile navigation">
          ${navHtml}
        </nav>
        <div class="mobile-currency-row">
          <span class="field-sub">Currency</span>
          <div class="currency-pills-group">
            ${mobileCountryPills}
          </div>
        </div>
        <div class="mobile-contact-block">
          <span class="field-sub">Contact Us</span>
          <div class="mobile-drawer-actions">
            <a href="mailto:${SITE.founder.email}" class="btn btn-secondary btn-sm">${ICONS.mail}<span>Mail &middot; Hammad</span></a>
            <a href="mailto:${SITE.coFounder.email}" class="btn btn-secondary btn-sm">${ICONS.mail}<span>Mail &middot; Ali</span></a>
            <a href="${waLink("Hi Hammad! Let's discuss my project.")}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${ICONS.whatsapp}<span>WhatsApp &middot; Hammad</span></a>
            <a href="https://wa.me/${SITE.coFounder.whatsappNum}?text=${encodeURIComponent("Hi Ali! Let's discuss a project.")}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${ICONS.whatsapp}<span>WhatsApp &middot; Ali</span></a>
          </div>
        </div>
      </div>
    </div>
  </header>

  <main>
    ${body}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand-col">
          <a href="/" class="brand-lockup">
            <span class="brand-mark">
              <img src="${SITE.logoPath}" alt="EG Tech" width="21" height="21" />
            </span>
            <strong class="brand-name">EG Tech</strong>
          </a>
          <p class="footer-summary">
            Lahore-based software and web studio building websites, custom ERP/CRM systems, Shopify stores, brand UI systems, and AI workflows for clients worldwide.
          </p>
          <p class="footer-time" data-lahore-clock>Lahore (PKT) &middot; Direct reply under 4 hours</p>
        </div>

        <div>
          <div class="footer-col-title">Navigation</div>
          <ul class="footer-link-list">
            <li><a href="/">Home</a></li>
            <li><a href="/services/">Services &amp; Pricing</a></li>
            <li><a href="/work/">Sample Builds</a></li>
            <li><a href="/about/">About</a></li>
            <li><a href="/contact/">Contact &amp; Brief</a></li>
            <li><a href="/payments/">Payment Policy</a></li>
            <li><a href="/privacy-policy/">Privacy &amp; NDA</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-col-title">Services</div>
          <ul class="footer-link-list">
            ${SERVICES.map((s) => `<li><a href="${s.href}">${esc(s.shortName)}</a></li>`).join('')}
          </ul>
        </div>

        <div>
          <div class="footer-col-title">Direct Contact</div>
          <ul class="footer-link-list">
            <li><a href="mailto:${SITE.founder.email}">Mail &middot; ${SITE.founder.email}</a></li>
            <li><a href="mailto:${SITE.coFounder.email}">Mail &middot; ${SITE.coFounder.email}</a></li>
            <li><a href="${waLink("Hi Hammad! Let's discuss a project.")}" target="_blank" rel="noopener">WhatsApp &middot; ${esc(SITE.founder.name)}</a></li>
            <li><a href="https://wa.me/${SITE.coFounder.whatsappNum}?text=${encodeURIComponent("Hi Ali! Let's discuss a project.")}" target="_blank" rel="noopener">WhatsApp &middot; ${esc(SITE.coFounder.name)}</a></li>
            <li><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram ${SITE.instagramHandle}</a></li>
            <li class="footer-meta-item">Lahore, Pakistan</li>
            <li class="footer-meta-item">100% Client IP &amp; Code Ownership</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 EG Tech. All rights reserved.</span>
        <span>Lahore, Pakistan &middot; Serving US, UK, AU, UAE &amp; Local Teams</span>
      </div>
    </div>
  </footer>

  ${renderDemoModal()}

  <script src="/assets/js/data.js?v=${dataHash}" defer></script>
  <script src="/assets/js/app.js?v=${jsHash}" defer></script>
  ${bodyEndExtra}
</body>
</html>`;
}

export function renderBreadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
    ${items
      .map((item, i) =>
        i < items.length - 1
          ? `<a href="${item.href}">${esc(item.label)}</a><span aria-hidden="true">/</span>`
          : `<span aria-current="page">${esc(item.label)}</span>`
      )
      .join('')}
  </nav>`;
}

export function renderCurrencyBar(label = 'View prices in:') {
  return `<div class="currency-strip" role="group" aria-label="Select country currency">
    <span class="currency-strip-label">${esc(label)}</span>
    <div class="currency-pills-group">
      ${Object.values(CURRENCIES)
        .map(
          (c, idx) => `
          <button type="button" class="currency-pill-btn ${idx === 0 ? 'is-active' : ''}" data-set-country="${c.key}">
            ${c.flagSvg}<span>${esc(c.country)} (${esc(c.code)})</span>
          </button>`
        )
        .join('')}
    </div>
  </div>`;
}

export function renderEstimator() {
  return `<div class="configurator-shell" data-cost-estimator>
    <div class="configurator-controls">
      <div class="config-block">
        <div class="config-step-label">1. Select a service</div>
        <div class="option-grid-services">
          ${ESTIMATOR.services
            .map(
              (s, idx) => `
              <button type="button" class="config-btn ${idx === 0 ? 'is-selected' : ''}" data-est-service="${s.id}">
                <span class="config-btn-title">${esc(s.shortName)}</span>
                <span class="config-btn-meta">${esc(s.timeline)}</span>
              </button>`
            )
            .join('')}
        </div>
      </div>

      <div class="config-block">
        <div class="config-step-label">2. Project depth</div>
        <div class="option-grid-tiers">
          ${ESTIMATOR.tiers
            .map(
              (t, idx) => `
              <button type="button" class="config-btn ${idx === 0 ? 'is-selected' : ''}" data-est-tier="${t.key}">
                <span class="config-btn-title">${esc(t.label)}</span>
                <span class="config-btn-meta">${esc(t.desc)}</span>
              </button>`
            )
            .join('')}
        </div>
      </div>

      <div class="config-block">
        <div class="config-step-label">3. Optional add-ons</div>
        <div class="option-grid-addons">
          ${ESTIMATOR.addons
            .map(
              (a) => `
              <button type="button" class="config-addon-btn" data-est-addon="${a.key}">
                <span class="addon-box" aria-hidden="true"></span>
                <span>${esc(a.label)}</span>
              </button>`
            )
            .join('')}
        </div>
      </div>
    </div>

    <aside class="configurator-ledger" aria-live="polite">
      <div class="ledger-header">
        <strong>Estimated Investment</strong>
        <span class="savings-tag" data-est-savings>Save 45% vs Agency</span>
      </div>

      <div class="ledger-price-row">
        <div>
          <div class="ledger-market-wrap">
            <span>Typical agency rate:</span>
            <s data-est-market>$750</s>
          </div>
          <div class="ledger-total" data-est-total>$399</div>
        </div>
      </div>

      <div class="ledger-scope-line" data-est-note>Web Platforms · Launch / MVP</div>

      <dl class="ledger-specs">
        <div>
          <dt>Estimated delivery</dt>
          <dd data-est-timeline>1–3 weeks</dd>
        </div>
        <div>
          <dt>Milestone terms</dt>
          <dd data-est-milestones>50% Upfront / 50% Staging</dd>
        </div>
        <div>
          <dt>Ownership</dt>
          <dd>100% Client-Owned</dd>
        </div>
      </dl>

      <div class="ledger-actions">
        <a href="/contact/" class="btn btn-accent btn-block" data-est-contact-link>
          <span>Lock This Scope in Brief Form</span>
          ${ICONS.arrowRight}
        </a>
        <a href="${waLink('Hi EG Tech! Can we review a project scope estimate?')}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-block" data-est-wa-link>
          ${ICONS.whatsapp}
          <span>Send Estimate on WhatsApp</span>
        </a>
      </div>

      <div class="ledger-foot">
        <a href="/payments/">See USD / GBP / AUD / PKR payment options &rarr;</a>
      </div>
    </aside>
  </div>`;
}

export function renderDemoShowcase(demo, { index = 0 } = {}) {
  const screens = demo.preview.screens || [
    { label: 'Overview', kpis: demo.preview.kpis, rows: demo.preview.rows },
  ];

  return `<article class="case-study-row ${index % 2 === 1 ? 'is-reversed' : ''}" data-category="${demo.category}">
    <div class="case-preview-pane" data-screen-switcher>
      <div class="window-chrome">
        <div class="window-url-wrap">
          <span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="window-url">${esc(demo.preview.url)}</span>
        </div>
        <div class="screen-tabs" role="tablist" aria-label="Sample preview screens">
          ${screens
            .map(
              (sc, i) => `
            <button type="button" role="tab" class="screen-tab ${i === 0 ? 'is-active' : ''}" aria-selected="${i === 0 ? 'true' : 'false'}" data-screen-tab="${i}">
              ${esc(sc.label)}
            </button>`
            )
            .join('')}
        </div>
      </div>

      ${screens
        .map(
          (sc, i) => `
        <div class="window-body" data-screen-panel="${i}" ${i === 0 ? '' : 'hidden'}>
          <div class="window-kpis">
            ${sc.kpis
              .map(
                (k) => `
                <div class="window-kpi">
                  <span class="wk-label">${esc(k.label)}</span>
                  <strong class="wk-val">${esc(k.val)}</strong>
                  <span class="wk-delta">${esc(k.delta)}</span>
                </div>`
              )
              .join('')}
          </div>
          <div class="window-rows">
            ${sc.rows
              .map(
                (r) => `
                <div class="window-row">
                  <div>
                    <strong>${esc(r.col1)}</strong>
                    <span>${esc(r.col2)}</span>
                  </div>
                  <span class="row-status">${esc(r.status)}</span>
                </div>`
              )
              .join('')}
          </div>
        </div>`
        )
        .join('')}
    </div>

    <div class="case-info-pane">
      <div class="showcase-topline">
        <span class="meta-label">${esc(demo.categoryLabel)}</span>
        <span class="timeline-chip">${esc(demo.timeline.replace(/\s+typical build/i, ''))}</span>
      </div>
      <h3>${esc(demo.title)}</h3>
      <p>${esc(demo.summary)}</p>

      <ul class="clean-list">
        ${demo.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
      </ul>

      ${renderTechInline(demo.stack)}

      <div class="showcase-actions">
        <button type="button" class="btn btn-primary-soft btn-sm" data-open-demo="${demo.id}">
          <span>Inspect Full Spec</span>
          ${ICONS.arrowUpRight}
        </button>
        <a href="/contact/?service=${encodeURIComponent(demo.categoryLabel)}" class="btn btn-secondary btn-sm">
          <span>Request Similar Build</span>
        </a>
      </div>
    </div>
  </article>`;
}

export function renderDemoModal() {
  return `<div class="spec-modal-backdrop" data-demo-modal role="dialog" aria-modal="true" aria-labelledby="demo-modal-title">
    <div class="spec-modal">
      <div class="spec-modal-head">
        <div>
          <span class="meta-label" data-modal-badge>Sample Build</span>
          <h3 id="demo-modal-title" data-modal-title>Project Overview</h3>
        </div>
        <button type="button" class="modal-close-btn" data-modal-close aria-label="Close modal">
          ${ICONS.close}
        </button>
      </div>
      <div class="spec-modal-body" data-modal-body></div>
    </div>
  </div>`;
}

export function renderFaqList(faqs) {
  return `<div class="faq-ledger">
    ${faqs
      .map(
        (f, i) => `
      <div class="faq-row ${i === 0 ? 'is-open' : ''}" data-faq-item>
        <button type="button" class="faq-trigger" data-faq-btn aria-expanded="${i === 0 ? 'true' : 'false'}">
          <span class="faq-q">${esc(f.q)}</span>
          <span class="faq-plus" aria-hidden="true"></span>
        </button>
        <div class="faq-panel">
          <div class="faq-panel-inner">
            <p${f.priceKey ? ` data-price-key="${f.priceKey}"` : ''}>${esc(f.a)}</p>
          </div>
        </div>
      </div>`
      )
      .join('')}
  </div>`;
}

export function renderCtaBand({
  title = 'Need a website, custom ERP system, Shopify store, or AI workflow?',
  copy = `Email ${SITE.email} or message us on WhatsApp. You get a written scope, timeline, and fixed quote within hours.`,
  id = '',
  stage = '',
} = {}) {
  const idAttr = id ? ` id="${esc(id)}"` : '';
  const stageAttr = stage ? ` data-vortex-stage="${esc(stage)}"` : '';
  return `<section${idAttr}${stageAttr} class="section">
    <div class="container">
      <div class="cta-card-band">
        <div class="cta-band-inner">
          <div>
            <h2>${esc(title)}</h2>
            <p>${esc(copy)}</p>
          </div>
          <div class="cta-band-actions">
            <a href="/contact/" class="btn btn-white">
              <span>Submit Project Brief</span>
              ${ICONS.arrowRight}
            </a>
            <a href="${waLink("Hi EG Tech! I'd like to discuss a project.")}" target="_blank" rel="noopener" class="btn btn-outline-light">
              ${ICONS.whatsapp}
              <span>WhatsApp</span>
            </a>
            <a href="mailto:${SITE.email}" class="btn btn-outline-light">
              ${ICONS.mail}
              <span>Mail</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}
