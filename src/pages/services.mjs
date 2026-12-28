import {
  SERVICES,
  RETAINERS,
  BUNDLES,
  TECH_STACK,
  CURRENCIES,
} from '../data/site-data.mjs';
import {
  esc,
  ICONS,
  waLink,
  renderTechInline,
  renderBreadcrumbs,
  renderCurrencyBar,
  renderEstimator,
  renderCtaBand,
} from '../components/layout.mjs';

export function buildServicesPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://egtechpk.com/' },
      { '@type': 'ListItem', position: 2, name: 'Services & Pricing', item: 'https://egtechpk.com/services/' },
    ],
  };

  const usa = CURRENCIES.usa.prices;

  const savingsPctMap = {
    web: 45,
    software: 47,
    shopify: 45,
    design: 43,
    ai: 47,
  };

  const body = `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Services & Pricing' }])}
        <div class="subhero-split">
          <div class="subhero-copy">
            <h1>Five focused services at transparent, market-grounded rates.</h1>
            <p class="hero-lead">
              We run lean without unnecessary agency overhead and pass those savings straight to you &mdash; with fixed written quotes, weekly staging previews, and 100% source code ownership.
            </p>

            <div class="jump-pills">
              ${SERVICES.map((s) => `<a href="#${s.anchor}" class="jump-pill">${esc(s.shortName)}</a>`).join('')}
              <a href="#pricing-compare" class="jump-pill jump-pill-accent">Rate Comparison</a>
              <a href="#estimator" class="jump-pill">Cost Calculator</a>
              <a href="#retainers" class="jump-pill">Monthly Retainers</a>
            </div>
          </div>

          <aside class="subhero-visual-card" aria-hidden="true">
            <div class="svc-orb-glow"></div>
            <div class="svc-top">
              <span class="svc-live-badge"><i class="live-dot"></i>Fixed-Scope Studio</span>
              <span class="svc-tag">43–47% Below Agency</span>
            </div>
            <div class="svc-stack-layers">
              <div class="svc-layer svc-layer-1">
                <span class="svc-layer-idx">01</span>
                <div class="svc-layer-body">
                  <strong>Web &amp; Storefronts</strong>
                  <span>Sub-second mobile speed &amp; SEO</span>
                </div>
                <em class="svc-layer-val" data-price-key="web_start">${esc(usa.web_start)}</em>
              </div>
              <div class="svc-layer svc-layer-2">
                <span class="svc-layer-idx">02</span>
                <div class="svc-layer-body">
                  <strong>24/7 AI Voice &amp; WhatsApp</strong>
                  <span>Live booking, callbacks &amp; COD</span>
                </div>
                <em class="svc-layer-val" data-price-key="ai_start">${esc(usa.ai_start)}</em>
              </div>
              <div class="svc-layer svc-layer-3">
                <span class="svc-layer-idx">03</span>
                <div class="svc-layer-body">
                  <strong>Custom ERP &amp; Portals</strong>
                  <span>React, Postgres &amp; 100% IP handover</span>
                </div>
                <em class="svc-layer-val" data-price-key="software_start">${esc(usa.software_start)}</em>
              </div>
            </div>
            <div class="svc-meter-bar">
              <div class="svc-meter-labels">
                <span>Client Code &amp; Repo Ownership</span>
                <strong>100% Yours</strong>
              </div>
              <div class="svc-meter-track"><i class="svc-meter-fill"></i></div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section id="pricing-compare" class="section section-surface">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>How our rates compare to the agency market.</h2>
          </div>
          <p>
            Same clean structure, security, and dedicated delivery &mdash; priced for startups and growing businesses in USD, GBP, AUD, and PKR.
          </p>
        </div>

        ${renderCurrencyBar('Compare rates in:')}

        <div class="rate-table-wrap">
          <table class="rate-table">
            <thead>
              <tr>
                <th>Service / Plan</th>
                <th>Typical Market Rate</th>
                <th>EG Tech Price</th>
                <th>Cost Advantage</th>
                <th>Timeline</th>
              </tr>
            </thead>
            <tbody>
              ${SERVICES.map((s) => {
                const pct = savingsPctMap[s.id] || 35;
                return `
                <tr>
                  <td data-label="Service">
                    <a href="${s.href}" class="rate-table-link">${esc(s.name)}</a>
                  </td>
                  <td data-label="Typical Market" class="rate-strike"><s data-price-key="${s.marketKey}">${esc(usa[s.marketKey])}</s></td>
                  <td data-label="EG Tech Price" class="rate-price"><strong data-price-key="${s.priceKey}">${esc(usa[s.priceKey])}</strong></td>
                  <td data-label="Savings">
                    <div class="savings-cell">
                      <span class="savings-pill">${esc(s.savings)}</span>
                      <span class="savings-meter" aria-hidden="true"><i style="width:${pct}%"></i></span>
                    </div>
                  </td>
                  <td data-label="Timeline">${esc(s.timeline)}</td>
                </tr>`;
              }).join('')}
              ${RETAINERS.slice(0, 2)
                .map(
                  (r) => `
                <tr>
                  <td data-label="Plan"><a href="#retainers" class="rate-table-link">${esc(r.title)}</a></td>
                  <td data-label="Typical Market" class="rate-strike"><s data-price-key="${r.marketKey}">${esc(usa[r.marketKey])}</s></td>
                  <td data-label="EG Tech Price" class="rate-price"><strong data-price-key="${r.priceKey}">${esc(usa[r.priceKey])}</strong></td>
                  <td data-label="Savings">
                    <div class="savings-cell">
                      <span class="savings-pill">${esc(r.badge)}</span>
                      <span class="savings-meter" aria-hidden="true"><i style="width:35%"></i></span>
                    </div>
                  </td>
                  <td data-label="Timeline">Monthly Retainer</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="estimator" class="section">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Configure your build &amp; add-ons.</h2>
          </div>
          <p>
            Mix core services, project depth, and growth add-ons to estimate cost and milestone timing.
          </p>
        </div>

        ${renderCurrencyBar('Estimate in currency:')}
        ${renderEstimator()}
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <div class="service-deep-list">
          ${SERVICES.map(
            (s) => `
            <article id="${s.anchor}" class="service-deep-card">
              <div class="sdc-header">
                <div>
                  <span class="meta-label">${esc(s.name)}</span>
                  <h2>${esc(s.headline)}</h2>
                  <p>${esc(s.summary)}</p>
                </div>
                <div class="sdc-price-box">
                  <span class="sdc-market">Market: <s data-price-key="${s.marketKey}">${esc(usa[s.marketKey])}</s></span>
                  <strong class="sdc-price" data-price-key="${s.priceKey}">${esc(usa[s.priceKey])}</strong>
                  <span class="savings-pill">${esc(s.savings)} &middot; ${esc(s.timeline)}</span>
                </div>
              </div>

              <div class="sdc-columns">
                <div>
                  <h4>What We Build</h4>
                  <ul class="clean-list">
                    ${s.whatWeBuild.map((b) => `<li>${esc(b)}</li>`).join('')}
                  </ul>
                  <div style="margin-top:14px;">${renderTechInline(s.tags)}</div>
                </div>

                <div>
                  <h4>Included Deliverables</h4>
                  <ul class="clean-list">
                    ${s.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}
                  </ul>
                  <div class="sdc-bestfor">
                    <span class="meta-label">Best For</span>
                    <p>${esc(s.bestFor)}</p>
                  </div>
                </div>

                <div>
                  <h4>Delivery Workflow</h4>
                  <ol class="workflow-steps">
                    ${s.workflow.map((w) => `<li>${esc(w)}</li>`).join('')}
                  </ol>
                </div>
              </div>

              <div class="sdc-footer">
                <a href="${s.href}" class="btn btn-secondary btn-sm">View Full ${esc(s.shortName)} Page ${ICONS.arrowRight}</a>
                <a href="/contact/?service=${encodeURIComponent(s.name)}" class="btn btn-accent btn-sm">Request Fixed Proposal</a>
                <a href="${waLink(`Hi EG Tech! I want a fixed quote for ${s.name}.`)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${ICONS.whatsapp}<span>Discuss on WhatsApp</span></a>
              </div>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Languages, frameworks, and AI tools we ship weekly.</h2>
          </div>
          <p>Proven production tooling chosen for speed, maintainability, and zero vendor lock-in.</p>
        </div>

        <div class="two-col-stack">
          <div class="stack-matrix-card">
            <h4>Languages, Frameworks &amp; Databases</h4>
            <div class="smc-tags">
              ${TECH_STACK.engineering.map((t) => `<span>${esc(t)}</span>`).join('')}
            </div>
          </div>
          <div class="stack-matrix-card">
            <h4>AI Models, Automation &amp; Cloud</h4>
            <div class="smc-tags">
              ${TECH_STACK.aiAndCloud.map((t) => `<span>${esc(t)}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="retainers" class="section section-surface">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Monthly Maintenance, AI Ops &amp; Development Retainers.</h2>
          </div>
          <p>Protect your launch investment with uptime monitoring, continuous AI prompt tuning, and reserved developer capacity.</p>
        </div>

        <div class="retainers-grid">
          ${RETAINERS.map(
            (r) => `
            <article class="retainer-card">
              <div class="retainer-top">
                <span class="savings-pill">${esc(r.badge)}</span>
                <div class="retainer-price-wrap">
                  <s data-price-key="${r.marketKey}">${esc(usa[r.marketKey])}</s>
                  <strong data-price-key="${r.priceKey}">${esc(usa[r.priceKey])}</strong>
                </div>
              </div>
              <h3>${esc(r.title)}</h3>
              <p>${esc(r.desc)}</p>
              <ul class="clean-list">
                ${r.features.map((f) => `<li>${esc(f)}</li>`).join('')}
              </ul>
              <a href="/contact/?service=Monthly%20Retainer&brief=${encodeURIComponent('Interested in ' + r.ctaSubject)}" class="btn btn-secondary btn-block">
                <span>Inquire About Retainer</span>
                ${ICONS.arrowRight}
              </a>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Combine capabilities under one roadmap.</h2>
          </div>
          <p>Need branding alongside your website, or an AI sales bot integrated with Shopify? Bundling lowers combined cost and speeds up delivery.</p>
        </div>

        <div class="bundles-grid">
          ${BUNDLES.map(
            (b) => `
            <article class="bundle-card">
              <span class="meta-label">${esc(b.tag)}</span>
              <h3>${esc(b.title)}</h3>
              <p>${esc(b.desc)}</p>
              <a href="/contact/?service=${encodeURIComponent(b.serviceParam)}&brief=${encodeURIComponent('Interested in bundle: ' + b.title)}" class="btn btn-accent btn-sm">
                <span>Request Bundle Quote</span>
                ${ICONS.arrowRight}
              </a>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>

    ${renderCtaBand()}
  `;

  return {
    pageKey: 'services',
    title: 'Services, Pricing & Retainers | Web, ERP, Shopify & AI — EG Tech',
    description:
      'EG Tech startup pricing (34–40% below market in USD, GBP, AUD, PKR): websites, custom ERP/CRM software, Shopify stores, UI design & AI bots.',
    canonicalPath: '/services/',
    schemas: [breadcrumbSchema],
    body,
  };
}
