import { SERVICES, DEMOS, CURRENCIES } from '../data/site-data.mjs';
import {
  esc,
  ICONS,
  waLink,
  renderTechInline,
  renderBreadcrumbs,
  renderCurrencyBar,
  renderDemoShowcase,
  renderFaqList,
  renderCtaBand,
} from '../components/layout.mjs';

export function buildServiceDetailPage(service) {
  const usa = CURRENCIES.usa.prices;
  const relatedDemo = DEMOS.find((d) => d.id === service.relatedDemoId) || DEMOS[0];
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://egtechpk.com/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://egtechpk.com/services/' },
      { '@type': 'ListItem', position: 3, name: service.name, item: `https://egtechpk.com${service.href}` },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.summary,
    provider: { '@id': 'https://egtechpk.com/#organization' },
    url: `https://egtechpk.com${service.href}`,
    offers: {
      '@type': 'Offer',
      price: String(service.numericPrice),
      priceCurrency: 'USD',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const body = `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs([
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services/' },
          { label: service.name },
        ])}

        <div class="service-hero-split">
          <div>
            <h1>${esc(service.headline)}</h1>
            <p class="hero-lead">${esc(service.summary)}</p>
            ${renderCurrencyBar('View rates in:')}
            <div class="hero-cta-row">
              <a href="/contact/?service=${encodeURIComponent(service.name)}" class="btn btn-accent">
                <span>Get a Fixed Quote</span>
                ${ICONS.arrowRight}
              </a>
              <a href="${waLink(`Hi EG Tech! I want to discuss ${service.name}.`)}" target="_blank" rel="noopener" class="btn btn-whatsapp">
                ${ICONS.whatsapp}
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>

          <aside class="service-spec-aside">
            <div class="ssa-price-row">
              <div>
                <span class="field-sub">Typical Market</span>
                <s data-price-key="${service.marketKey}">${esc(usa[service.marketKey])}</s>
              </div>
              <div>
                <span class="meta-label">Launch Price</span>
                <strong data-price-key="${service.priceKey}">${esc(usa[service.priceKey])}</strong>
              </div>
            </div>
            <div class="ssa-meta-grid">
              <div><span>Savings</span><strong>${esc(service.savings)}</strong></div>
              <div><span>Timeline</span><strong>${esc(service.timeline)}</strong></div>
              <div><span>Best For</span><strong>${esc(service.bestFor)}</strong></div>
              <div><span>Ownership</span><strong>100% Client IP</strong></div>
            </div>
            <div class="ssa-deliverables">
              <h4>Included Deliverables</h4>
              <ul class="clean-list">
                ${service.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <div class="service-body-grid">
          <div>
            <h2>${esc(service.name)} engineered for speed and long-term maintenance.</h2>
            ${service.techScope.map((p) => `<p class="body-para">${esc(p)}</p>`).join('')}

            <div class="detail-lists-grid">
              <div class="detail-list-card">
                <h3>What We Build</h3>
                <ul class="clean-list">
                  ${service.whatWeBuild.map((b) => `<li>${esc(b)}</li>`).join('')}
                </ul>
              </div>
              <div class="detail-list-card">
                <h3>Industries &amp; Use Cases</h3>
                <ul class="clean-list">
                  ${service.industries.map((ind) => `<li>${esc(ind)}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>

          <aside class="detail-side-stack">
            <div class="detail-side-box">
              <h4>Core Technologies</h4>
              <div style="margin-top:8px;">${renderTechInline(service.tags)}</div>
            </div>

            <div class="detail-side-box">
              <h4>Delivery Process</h4>
              <ol class="workflow-steps" style="margin-top:12px;">
                ${service.workflow.map((w) => `<li>${esc(w)}</li>`).join('')}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Related Sample Build Architecture</h2>
          </div>
          <p>Switch screens inside the live sample build below or inspect the full architectural layer plan.</p>
        </div>

        ${renderDemoShowcase(relatedDemo, { index: 0 })}
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <div class="faq-split">
          <div class="faq-intro">
            <h2>Common questions about ${esc(service.shortName.toLowerCase())}.</h2>
            <p>Need something custom outside this checklist? Reach out directly for a tailored scope.</p>
          </div>
          <div>
            ${renderFaqList(service.faqs)}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Explore Other EG Tech Services</h2>
          </div>
          <a href="/services/" class="btn btn-secondary btn-sm">Compare Full Rate Card &rarr;</a>
        </div>

        <div class="other-services-grid">
          ${otherServices
            .map(
              (o) => `
            <a href="${o.href}" class="other-service-card">
              <span class="cell-num">${o.num}</span>
              <strong data-price-key="${o.priceKey}">${esc(usa[o.priceKey])}</strong>
              <h3>${esc(o.name)}</h3>
              <span>${esc(o.timeline)}</span>
            </a>`
            )
            .join('')}
        </div>
      </div>
    </section>

    ${renderCtaBand()}
  `;

  return {
    pageKey: 'services',
    title: service.metaTitle,
    description: service.metaDesc,
    canonicalPath: service.href,
    schemas: [breadcrumbSchema, serviceSchema, faqSchema],
    body,
  };
}
