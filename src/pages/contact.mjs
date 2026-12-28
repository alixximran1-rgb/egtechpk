import { SITE, SERVICES, CURRENCIES, GENERAL_FAQS } from '../data/site-data.mjs';
import {
  esc,
  ICONS,
  waLink,
  renderBreadcrumbs,
  renderFaqList,
} from '../components/layout.mjs';

export function buildContactPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://egtechpk.com/' },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://egtechpk.com/contact/' },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GENERAL_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const serviceOptions = [
    ...SERVICES.map((s) => s.name),
    'Monthly Retainer',
  ];

  const usa = CURRENCIES.usa.prices;

  const body = `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Contact' }])}
        <div class="subhero-split">
          <div class="subhero-copy">
            <h1>Tell us what you are building &mdash; get a written scope within hours.</h1>
            <p class="hero-lead">
              Submit your brief directly via <a href="mailto:${SITE.email}" class="inline-link">Mail</a> or send an instant <a href="${waLink('Hi EG Tech!')}" target="_blank" rel="noopener" class="inline-link">WhatsApp</a> message. Zero agency salespeople &mdash; direct co-founder engineering review.
            </p>
          </div>

          <aside class="subhero-visual-card" aria-hidden="true">
            <div class="svc-orb-glow"></div>
            <div class="svc-top">
              <span class="svc-live-badge"><i class="live-dot is-emerald"></i>Co-Founders Online</span>
              <span class="svc-tag">&lt; 4h Avg Reply</span>
            </div>
            <div class="milestone-flow-rail">
              <div class="mfr-step">
                <span class="mfr-badge">01</span>
                <div>
                  <strong>Send Goals or Workflow</strong>
                  <span>Form, email, or quick WhatsApp voice/text note</span>
                </div>
              </div>
              <div class="mfr-step">
                <span class="mfr-badge">02</span>
                <div>
                  <strong>Direct Architect Review</strong>
                  <span>Reviewed personally by Hammad Rashid &amp; Ali Naqvi</span>
                </div>
              </div>
              <div class="mfr-step">
                <span class="mfr-badge">03</span>
                <div>
                  <strong>Fixed Proposal Same Day</strong>
                  <span>Exact deliverables, milestones &amp; local currency quote</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <div class="contact-layout">
          <form class="contact-form-panel" data-contact-form novalidate>
            <div class="cfp-head">
              <h2>Project Brief &amp; Inquiry Form</h2>
              <p>Delivers directly to <strong>${SITE.email}</strong> and updates your live WhatsApp preview simultaneously.</p>
            </div>

            <div class="hp-field" aria-hidden="true">
              <label for="lead-website">Website</label>
              <input type="text" id="lead-website" name="website" tabindex="-1" autocomplete="off" />
            </div>

            <div class="form-grid-2">
              <div class="field-group">
                <label for="lead-name">Full Name *</label>
                <input type="text" id="lead-name" name="name" placeholder="e.g. Sarah Ahmed" required />
              </div>
              <div class="field-group">
                <label for="lead-email">Work Email *</label>
                <input type="email" id="lead-email" name="email" placeholder="you@company.com" required />
              </div>
            </div>

            <div class="field-group">
              <label for="lead-company">Company / Brand (optional)</label>
              <input type="text" id="lead-company" name="company" placeholder="e.g. MedCore Clinics / Retail Brand" />
            </div>

            <div class="field-group">
              <span class="field-label">What do you need?</span>
              <div class="pill-selector-grid">
                ${serviceOptions
                  .map((s) => `<button type="button" class="select-pill" data-service-pill>${esc(s)}</button>`)
                  .join('')}
              </div>
            </div>

            <div class="field-group">
              <span class="field-label">Country / Currency &amp; Estimated Budget</span>
              <div class="currency-pills-group" style="margin-bottom:10px;">
                ${Object.values(CURRENCIES)
                  .map(
                    (c, idx) => `
                  <button type="button" class="currency-pill-btn ${idx === 0 ? 'is-active' : ''}" data-set-country="${c.key}">
                    ${c.flagSvg}<span>${esc(c.country)} (${esc(c.code)})</span>
                  </button>`
                  )
                  .join('')}
              </div>
              <div class="pill-selector-grid">
                <button type="button" class="select-pill" data-budget-pill data-price-key="budget_1">${esc(usa.budget_1)}</button>
                <button type="button" class="select-pill" data-budget-pill data-price-key="budget_2">${esc(usa.budget_2)}</button>
                <button type="button" class="select-pill" data-budget-pill data-price-key="budget_3">${esc(usa.budget_3)}</button>
                <button type="button" class="select-pill" data-budget-pill data-price-key="budget_4">${esc(usa.budget_4)}</button>
                <button type="button" class="select-pill is-selected" data-budget-pill>Not sure yet</button>
              </div>
            </div>

            <div class="field-group">
              <label for="lead-brief">Project Summary &amp; Timeline *</label>
              <textarea id="lead-brief" name="brief" rows="5" placeholder="Briefly describe what you need built, target launch date, or links to any reference sites..." required></textarea>
            </div>

            <div class="form-alert" data-form-alert role="status" aria-live="polite"></div>

            <div class="form-submit-row">
              <button type="submit" class="btn btn-accent" data-submit-btn>
                <span>Send Inquiry to ${SITE.email}</span>
                ${ICONS.arrowRight}
              </button>
              <a href="${waLink('Hi EG Tech!')}" target="_blank" rel="noopener" class="btn btn-whatsapp" data-wa-send>
                ${ICONS.whatsapp}
                <span>Send via WhatsApp</span>
              </a>
            </div>

            <p class="form-footnote">
              Need an NDA first or want to verify payment rails? See our <a href="/payments/" class="inline-link">Payment Policy</a> and <a href="/privacy-policy/" class="inline-link">Privacy &amp; NDA Policy</a>.
            </p>
          </form>

          <aside class="contact-side-stack">
            <div class="contact-info-box">
              <div class="cib-head">
                <h3>Direct Leadership Concierge</h3>
                <span class="spc-sla-tag">&lt; 4h reply</span>
              </div>
              <div class="ci-row">
                <span>Lahore Clock (PKT)</span>
                <strong data-lahore-clock>Lahore (PKT)</strong>
              </div>
              <div class="ci-founder-card">
                <div class="ci-founder-meta">
                  <strong>${esc(SITE.founder.name)}</strong>
                  <span>${esc(SITE.founder.title)}</span>
                </div>
                <div class="ci-founder-tags">
                  <a href="https://wa.me/${SITE.founder.whatsappNum}?text=${encodeURIComponent('Hi Hammad! I would like to discuss a project.')}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${ICONS.whatsapp}<span>WhatsApp</span></a>
                  <a href="mailto:${SITE.founder.email}" class="btn btn-secondary btn-sm">${ICONS.mail}<span>Mail</span></a>
                </div>
                <small class="ci-email-line">${esc(SITE.founder.email)}</small>
              </div>
              <div class="ci-founder-card">
                <div class="ci-founder-meta">
                  <strong>${esc(SITE.coFounder.name)}</strong>
                  <span>${esc(SITE.coFounder.title)}</span>
                </div>
                <div class="ci-founder-tags">
                  <a href="https://wa.me/${SITE.coFounder.whatsappNum}?text=${encodeURIComponent('Hi Ali! I would like to discuss an AI / full-stack project.')}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">${ICONS.whatsapp}<span>WhatsApp</span></a>
                  <a href="mailto:${SITE.coFounder.email}" class="btn btn-secondary btn-sm">${ICONS.mail}<span>Mail</span></a>
                </div>
                <small class="ci-email-line">${esc(SITE.coFounder.email)}</small>
              </div>
              <div class="ci-row">
                <span>Instagram</span>
                <a href="${SITE.instagram}" target="_blank" rel="noopener">${SITE.instagramHandle}</a>
              </div>
              <div class="ci-row">
                <span>Availability</span>
                <strong>7 Days · Worldwide Remote</strong>
              </div>
            </div>

            <div class="wa-preview-box">
              <div class="wpb-head">
                <h3>Live WhatsApp Preview</h3>
                <p>Your form selections build this message automatically:</p>
              </div>
              <pre class="wa-preview-code" data-wa-preview>Hi EG Tech!</pre>
            </div>

            <div class="contact-next-box">
              <h3>What Happens Next</h3>
              <ol class="next-steps-list">
                <li><strong>1. Review:</strong> Co-founders <strong>${esc(SITE.founder.name)}</strong> or <strong>${esc(SITE.coFounder.name)}</strong> review your brief directly and reply within hours.</li>
                <li><strong>2. Proposal:</strong> You receive a fixed timeline, deliverable breakdown, and transparent price.</li>
                <li><strong>3. Kickoff:</strong> Weekly staging builds begin with direct WhatsApp &amp; email updates.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="faq-split">
          <div class="faq-intro">
            <h2>Clear answers before we start.</h2>
            <p>
              Review <a href="/payments/" class="inline-link">Payment Policy</a>, compare full rates on <a href="/services/" class="inline-link">Services &amp; Pricing</a>, or <a href="/about/" class="inline-link">learn more about EG Tech</a>.
            </p>
          </div>
          <div>
            ${renderFaqList(GENERAL_FAQS)}
          </div>
        </div>
      </div>
    </section>
  `;

  return {
    pageKey: 'contact',
    title: 'Contact EG Tech | Co-Founders Direct Email & WhatsApp',
    description:
      'Contact EG Tech co-founders Muhammad Hammad Rashid (hello@egtechpk.com) or Ali Imran Naqvi (ali.imrannaqvi.dev@gmail.com) via Mail or WhatsApp.',
    canonicalPath: '/contact/',
    schemas: [breadcrumbSchema, faqSchema],
    body,
  };
}
