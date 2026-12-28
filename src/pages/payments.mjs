import { PAYMENT_RAILS, PAYMENT_FAQS, CURRENCIES } from '../data/site-data.mjs';
import {
  esc,
  waLink,
  ICONS,
  renderBreadcrumbs,
  renderCurrencyBar,
  renderFaqList,
  renderCtaBand,
} from '../components/layout.mjs';

export function buildPaymentsPage() {
  const usa = CURRENCIES.usa.prices;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://egtechpk.com/' },
      { '@type': 'ListItem', position: 2, name: 'Payment Policy', item: 'https://egtechpk.com/payments/' },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PAYMENT_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const milestonePlans = [
    {
      id: 'standard',
      label: '50 / 50 Split',
      sub: 'Websites, Shopify, UI & AI',
      title: 'Two clean stage-gated milestones',
      priceKeys: ['design_start', 'web_start', 'ai_start', 'shopify_start'],
      desc: 'Used across Brand/UI Kits, Websites, AI Chatbots, and Shopify Flagships (1–4 week turnarounds). You review a full clickable staging build before settling the balance.',
      stages: [
        { pct: '50%', name: 'Deposit & Kickoff', detail: 'Secures engineering calendar slot, Figma wireframe flow & system setup.' },
        { pct: '50%', name: 'Staging Sign-off', detail: 'Due only after testing the staging site across mobile & desktop before launch.' },
      ],
    },
    {
      id: 'erp',
      label: '40 / 30 / 30 Split',
      sub: 'Custom ERP, CRM & SaaS',
      title: 'Three protected software milestones',
      priceKeys: ['software_start'],
      desc: 'Designed for Custom ERP, multi-role portals, and bespoke software spanning 3–8 weeks. Every payment unlocks concrete testable deliverables.',
      stages: [
        { pct: '40%', name: 'Architecture & Prototype', detail: 'Database schema, RBAC permissions matrix & clickable screen wireframes.' },
        { pct: '30%', name: 'Core Dashboard & Logic', detail: 'Working staging environment with real user roles, exports & reporting.' },
        { pct: '30%', name: 'Launch & Code Transfer', detail: 'Full cloud rollout, Git repository transfer, documentation & warranty start.' },
      ],
    },
    {
      id: 'retainer',
      label: 'Monthly Care',
      sub: 'Ongoing Ops & Sprints',
      title: 'Flexible month-to-month capacity',
      priceKeys: ['retainer_web_price', 'retainer_ai_price'],
      desc: 'Zero multi-year traps. Keep your website monitored, AI knowledge index updated, or reserve recurring feature sprint hours with 14 days cancel notice.',
      stages: [
        { pct: '100%', name: 'Monthly Cycle Billing', detail: 'Billed on day 1 of each 30-day cycle with priority SLA response.' },
        { pct: '14d', name: 'Flexible Pause / Cancel', detail: 'Pause or discontinue cleanly with 14 days written notice anytime.' },
      ],
    },
  ];

  const railRegions = [
    { id: 'cards', tab: 'USA / UK / AU Cards & Local Bank', railIndex: 0, speed: 'Instant – 1 Day', feeTier: 'Zero PayPal account needed' },
    { id: 'wise', tab: 'Wise / Remitly Direct', railIndex: 1, speed: 'Minutes – Hours', feeTier: 'Near mid-market FX' },
    { id: 'swift', tab: 'Enterprise SWIFT Wire', railIndex: 2, speed: '3–5 Business Days', feeTier: 'Corporate procurement ready' },
    { id: 'pakistan', tab: 'Pakistan Raast / IBFT', railIndex: 3, speed: 'Instant Settlement', feeTier: '0% Transfer Surcharge' },
  ];

  const body = `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Payment Policy' }])}
        <div class="subhero-split">
          <div class="subhero-copy">
            <h1>Transparent payment rails, milestones &amp; buyer protection.</h1>
            <p class="hero-lead">
              Clear invoicing for clients in the <strong>USA, UK, Australia, Pakistan, and worldwide</strong> &mdash; pay in your local currency with stage-gated approvals and zero hidden surcharges.
            </p>
            ${renderCurrencyBar('View example milestones in:')}
          </div>

          <aside class="subhero-visual-card" aria-hidden="true">
            <div class="svc-orb-glow"></div>
            <div class="svc-top">
              <span class="svc-live-badge"><i class="live-dot is-emerald"></i>Stage-Gated Protection</span>
              <span class="svc-tag">USD &middot; GBP &middot; AUD &middot; PKR</span>
            </div>
            <div class="milestone-flow-rail">
              <div class="mfr-step">
                <span class="mfr-badge">01</span>
                <div>
                  <strong>Kickoff &amp; Architecture</strong>
                  <span>Written scope, fixed invoice &amp; timeline locked</span>
                </div>
              </div>
              <div class="mfr-step">
                <span class="mfr-badge">02</span>
                <div>
                  <strong>Live Staging Sign-Off</strong>
                  <span>Test real screens on phone &amp; desktop before launch</span>
                </div>
              </div>
              <div class="mfr-step">
                <span class="mfr-badge">03</span>
                <div>
                  <strong>100% Code &amp; IP Transfer</strong>
                  <span>Full Git repo, cloud keys &amp; 14–30d warranty</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Choose the fastest payment rail for your region.</h2>
          </div>
          <p>Select a region or transfer method below to inspect checkout mechanics, clearing speed, and invoice documentation.</p>
        </div>

        <div class="payment-explorer" data-rail-explorer>
          <div class="pe-tabs" role="tablist" aria-label="Payment methods by region">
            ${railRegions
              .map(
                (rr, idx) => `
              <button
                type="button"
                role="tab"
                class="pe-tab ${idx === 0 ? 'is-active' : ''}"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
                data-rail-tab="${rr.id}"
              >
                <strong>${esc(rr.tab)}</strong>
                <span>${esc(rr.speed)}</span>
              </button>`
              )
              .join('')}
          </div>

          <div class="pe-viewport">
            ${railRegions
              .map((rr, idx) => {
                const r = PAYMENT_RAILS[rr.railIndex];
                return `
                <div class="pe-panel" data-rail-panel="${rr.id}" ${idx === 0 ? '' : 'hidden'}>
                  <div class="pe-panel-head">
                    <div>
                      <span class="meta-label">${esc(r.tag)}</span>
                      <h3>${esc(r.title)}</h3>
                    </div>
                    <div class="pe-badges">
                      <span class="savings-pill">${esc(rr.speed)}</span>
                      <span class="rail-pill">${esc(rr.feeTier)}</span>
                    </div>
                  </div>
                  <p class="pe-desc">${esc(r.desc)}</p>
                  <div class="pe-bullets-box">
                    <ul class="clean-list">
                      ${r.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
                    </ul>
                  </div>
                </div>`;
              })
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Explore milestone structures before starting.</h2>
          </div>
          <p>Select a project tier to inspect how deposits, staging sign-offs, and final code transfer line up.</p>
        </div>

        <div class="milestone-explorer" data-milestone-explorer>
          <div class="me-tabs" role="tablist" aria-label="Milestone schedule options">
            ${milestonePlans
              .map(
                (mp, idx) => `
              <button
                type="button"
                role="tab"
                class="me-tab ${idx === 0 ? 'is-active' : ''}"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
                data-milestone-tab="${mp.id}"
              >
                <strong>${esc(mp.label)}</strong>
                <span>${esc(mp.sub)}</span>
              </button>`
              )
              .join('')}
          </div>

          <div class="me-panels">
            ${milestonePlans
              .map(
                (mp, idx) => `
              <div class="me-panel" data-milestone-panel="${mp.id}" ${idx === 0 ? '' : 'hidden'}>
                <div class="me-panel-top">
                  <div>
                    <span class="meta-label">${esc(mp.sub)}</span>
                    <h3>${esc(mp.title)}</h3>
                    <p>${esc(mp.desc)}</p>
                  </div>
                  <div class="me-applicable-prices">
                    <span>Applicable Rates:</span>
                    <div>
                      ${mp.priceKeys
                        .map((k) => `<strong data-price-key="${k}">${esc(usa[k])}</strong>`)
                        .join(' &middot; ')}
                    </div>
                  </div>
                </div>

                <div class="me-stages-grid" style="grid-template-columns:repeat(${mp.stages.length}, 1fr);">
                  ${mp.stages
                    .map(
                      (st) => `
                    <div class="me-stage-card">
                      <span class="me-pct">${esc(st.pct)}</span>
                      <h4>${esc(st.name)}</h4>
                      <p>${esc(st.detail)}</p>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Invoicing, revisions, cancellations &amp; IP handover.</h2>
          </div>
          <p>Written protections that keep financial and ownership terms clear from day one.</p>
        </div>

        <div class="two-col-stack">
          <article class="policy-card">
            <h3>Official Invoicing &amp; Security</h3>
            <ul class="clean-list">
              <li>Every payment is backed by an itemized PDF invoice from EG Tech (hello@egtechpk.com).</li>
              <li>We never ask for or store raw credit card numbers directly &mdash; card payments run strictly through verified third-party invoicing links.</li>
              <li>Any third-party subscriptions (Shopify plan, domain registration, OpenAI API usage, paid plugins) are billed directly under your own accounts so you control costs.</li>
            </ul>
          </article>

          <article class="policy-card">
            <h3>Revisions, Cancellations &amp; Ownership</h3>
            <ul class="clean-list">
              <li>Every project includes structured feedback rounds on staging before sign-off.</li>
              <li>If a project is cancelled mid-way, completed work up to the paid milestone is handed over cleanly and unstarted future milestones are never billed.</li>
              <li>100% of custom source code, Figma design files, and deployment keys transfer to you once final balance clears.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="faq-split">
          <div class="faq-intro">
            <h2>Common billing questions.</h2>
            <p>Need a custom corporate procurement flow or NDA prior to invoicing? Message us directly.</p>
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;">
              <a href="/contact/" class="btn btn-accent btn-sm">Request an Invoice / Quote</a>
              <a href="${waLink('Hi EG Tech! I have a question about payment methods.')}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${ICONS.whatsapp}<span>Ask on WhatsApp</span></a>
            </div>
          </div>
          <div>
            ${renderFaqList(PAYMENT_FAQS)}
          </div>
        </div>
      </div>
    </section>

    ${renderCtaBand()}
  `;

  return {
    pageKey: 'payments',
    title: 'Payment Methods, Milestones & Billing Policy — EG Tech',
    description:
      'How EG Tech accepts international & local payments (Payoneer cards, US/UK/AU bank transfers, Wise, SWIFT, Raast/IBFT) with milestone safeguards.',
    canonicalPath: '/payments/',
    schemas: [breadcrumbSchema, faqSchema],
    body,
  };
}
