import { SITE, PRINCIPLES } from '../data/site-data.mjs';
import {
  esc,
  ICONS,
  waLink,
  renderBreadcrumbs,
  renderCtaBand,
} from '../components/layout.mjs';

export function buildAboutPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://egtechpk.com/' },
      { '@type': 'ListItem', position: 2, name: 'About', item: 'https://egtechpk.com/about/' },
    ],
  };

  const peopleSchemas = SITE.founders.map((f) => ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `https://egtechpk.com/#${f.id}`,
    name: f.name,
    jobTitle: f.title,
    telephone: f.phone,
    worksFor: { '@id': 'https://egtechpk.com/#organization' },
  }));

  const playbookTabs = [
    {
      id: 'architecture',
      label: '01 · Architecture First',
      title: 'Designed so your business never outgrows the database or website.',
      copy: 'Every custom dashboard, website, or automation system starts with clean data models, fast loading architecture, and clear role permissions. A clean foundation means future features bolt on in days instead of demanding a rewrite.',
      points: [
        'Clean Postgres schemas & strict server validation rules',
        'Fast websites built without heavy visual-builder bloat',
        'Clean Git repository handed over cleanly to your company',
      ],
    },
    {
      id: 'ai-fullstack',
      label: '02 · Full-Stack & AI Automation',
      title: 'Websites, custom dashboards, AI phone calling, and WhatsApp in one team.',
      copy: 'Led hands-on across software architecture (Muhammad Hammad Rashid) and AI systems, full-stack dev & automation (Ali Imran Naqvi), everything talks cleanly together: website quote forms, CRM databases, AI callers, and WhatsApp bots.',
      points: [
        'Full-stack React, Next.js, Node.js, Python & PostgreSQL delivery',
        '24/7 AI voice receptionists & outbound lead/COD confirmation calls',
        'Grounded WhatsApp agents synced straight to bookings & sheets',
      ],
    },
    {
      id: 'clarity',
      label: '03 · Zero Lock-In Terms',
      title: 'Direct co-founder access, fixed prices, 100% client IP.',
      copy: 'You collaborate straight with the co-founders writing your software and automation flows — never through non-technical middlemen. Every Git repository, domain, cloud account, and Figma file stays under your name.',
      points: [
        'Written scope, deliverables & fixed price before kickoff',
        'Mutual NDA signed prior to reviewing internal workflows',
        '14 to 30 days post-launch warranty included on every ship',
      ],
    },
  ];

  const sprintStages = [
    {
      id: 'discovery',
      step: 'Stage 01',
      title: 'Same-Day Scope & Plan',
      summary:
        'Send your goal, reference website, or manual Excel workflow. Within hours Muhammad Hammad Rashid or Ali Imran Naqvi maps the cleanest solution and returns a fixed written quote.',
      clientInput: 'Business goals, links, or workflow pain points (no technical spec needed)',
      egOutput: 'Written feature breakdown, fixed cost in USD/GBP/AUD/PKR & timeline',
      duration: 'Same Day (< 4h reply)',
    },
    {
      id: 'architecture',
      step: 'Stage 02',
      title: 'Design System & Setup',
      summary:
        'Before coding production modules, we align visual design alongside your database schema, AI calling/WhatsApp flows, and hosting setup.',
      clientInput: 'Brand logo/colors (or ask for UI kit), sample FAQs & screen feedback',
      egOutput: 'Approved screen layouts + system & automation plan',
      duration: 'Week 1',
    },
    {
      id: 'staging',
      step: 'Stage 03',
      title: 'Weekly Live Preview Links',
      summary:
        'No disappearing for weeks. Each milestone gives you a private clickable staging link to test pages, forms, AI calls, and dashboards directly on desktop and phone.',
      clientInput: 'Quick notes via WhatsApp or email while testing preview links live',
      egOutput: 'Tested production progress across Chrome, Safari & mobile screens',
      duration: 'Weeks 1–6',
    },
    {
      id: 'handover',
      step: 'Stage 04',
      title: 'Launch & Full Ownership',
      summary:
        'We publish on your domain with SSL and speed caching, train your staff or set up AI monitoring, and hand over 100% of code, keys, and design source files.',
      clientInput: 'Final sign-off before going live',
      egOutput: 'Live launch + clean documentation + 14–30 day post-launch warranty',
      duration: 'Launch + Warranty',
    },
  ];

  const body = `
    <section class="page-hero about-hero-section">
      <div class="geo-3d-stage" aria-hidden="true">
        <div class="geo-3d-ring geo-ring-1"></div>
        <div class="geo-3d-ring geo-ring-2"></div>
        <div class="geo-3d-cube">
          <i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
      </div>
      <div class="container">
        ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'About' }])}

        <div class="about-hero-split">
          <div>
            <h1>Two co-founders. Direct engineering. Zero agency layers.</h1>
            <p class="hero-lead">
              EG Tech is a Lahore software and AI engineering studio led directly by co-founders <strong>Muhammad Hammad Rashid</strong> and <strong>Ali Imran Naqvi</strong>. We partner with businesses across Pakistan, the UK, the US, UAE, and Australia to ship websites, custom software, AI phone calling, and workflow automation with 100% client ownership.
            </p>
            <div class="hero-cta-row">
              <a href="/contact/" class="btn btn-accent">
                <span>Start a Project Brief</span>
                ${ICONS.arrowRight}
              </a>
              <a href="/work/" class="btn btn-secondary">Inspect Sample Builds</a>
              <a href="/services/" class="btn btn-ghost">Compare Prices</a>
            </div>
          </div>

          <div class="hero-3d-wrap">
            <aside class="studio-pulse-card">
            <div class="spc-head">
              <div>
                <span class="spc-label">Studio Status &amp; Coverage</span>
                <strong>Lahore HQ &middot; Operating 7 Days</strong>
              </div>
              <span class="spc-sla-tag">&lt; 4h SLA</span>
            </div>

            <div class="spc-clock-row">
              <span>Current Local Time (PKT)</span>
              <strong data-lahore-clock>Lahore (PKT)</strong>
            </div>

            <div class="spc-regions-grid">
              <div class="spc-region">
                <span>United Kingdom</span>
                <strong>London GMT+0 / BST</strong>
                <small>Full morning &amp; afternoon sync</small>
              </div>
              <div class="spc-region">
                <span>United States</span>
                <strong>EST &amp; CST Overlap</strong>
                <small>Morning US / evening PK async</small>
              </div>
              <div class="spc-region">
                <span>UAE &amp; Gulf</span>
                <strong>Dubai GST (+4)</strong>
                <small>1-hour time offset daily</small>
              </div>
              <div class="spc-region">
                <span>Australia</span>
                <strong>Sydney AEDT</strong>
                <small>Dedicated morning window</small>
              </div>
            </div>

            <div class="spc-foot">
              <span>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></span>
              <a href="/contact/">All Direct Numbers &rarr;</a>
            </div>
            </aside>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <div class="founder-spread">
          <div class="founder-identity-pane">
            <span class="founder-role-label">Co-Founder Leadership</span>
            <h2 style="margin-top:4px;">Work directly with the co-founders building your project.</h2>

            <div class="cofounders-list">
              ${SITE.founders
                .map(
                  (f) => `
                <article class="cofounder-item">
                  <div class="cofounder-top">
                    <div class="founder-seal" aria-hidden="true">${esc(f.initials)}</div>
                    <div>
                      <h3>${esc(f.name)}</h3>
                      <span class="cofounder-title">${esc(f.title)}</span>
                    </div>
                  </div>
                  <p class="cofounder-spec">${esc(f.specialties)}</p>
                  <p class="cofounder-bio">${esc(f.bio)}</p>
                  <div class="cofounder-actions">
                    <a href="https://wa.me/${f.whatsappNum}?text=${encodeURIComponent(`Hi ${f.name.split(' ')[0]}! I saw EG Tech and would like to discuss a project.`)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">
                      ${ICONS.whatsapp}
                      <span>WhatsApp ${esc(f.phoneDisplay)}</span>
                    </a>
                  </div>
                </article>`
                )
                .join('')}
            </div>

            <div class="founder-direct-links">
              <a href="mailto:${SITE.email}" class="btn btn-secondary btn-sm">${ICONS.mail}<span>${SITE.email}</span></a>
            </div>
          </div>

          <div class="founder-playbook-pane" data-playbook-wrap>
            <div class="playbook-tabs" role="tablist" aria-label="Co-founder engineering playbook">
              ${playbookTabs
                .map(
                  (t, idx) => `
                <button
                  type="button"
                  role="tab"
                  class="playbook-tab ${idx === 0 ? 'is-active' : ''}"
                  aria-selected="${idx === 0 ? 'true' : 'false'}"
                  data-playbook-tab="${t.id}"
                >
                  ${esc(t.label)}
                </button>`
                )
                .join('')}
            </div>

            ${playbookTabs
              .map(
                (t, idx) => `
              <div class="playbook-panel" data-playbook-panel="${t.id}" ${idx === 0 ? '' : 'hidden'}>
                <h3>${esc(t.title)}</h3>
                <p>${esc(t.copy)}</p>
                <ul class="clean-list playbook-points">
                  ${t.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}
                </ul>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>How an idea moves from inquiry to live launch.</h2>
          </div>
          <p>Select each stage below to inspect exact inputs, engineering milestones, and deliverables.</p>
        </div>

        <div class="sprint-scrubber" data-sprint-scrubber>
          <div class="sprint-steps-rail" role="tablist" aria-label="Project delivery stages">
            ${sprintStages
              .map(
                (st, idx) => `
              <button
                type="button"
                role="tab"
                class="sprint-tab ${idx === 0 ? 'is-active' : ''}"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
                data-sprint-tab="${st.id}"
              >
                <span class="st-top">
                  <span class="st-step">${esc(st.step)}</span>
                  <span class="st-dur">${esc(st.duration)}</span>
                </span>
                <strong>${esc(st.title)}</strong>
              </button>`
              )
              .join('')}
          </div>

          <div class="sprint-viewport">
            ${sprintStages
              .map(
                (st, idx) => `
              <div class="sprint-panel" data-sprint-panel="${st.id}" ${idx === 0 ? '' : 'hidden'}>
                <div class="sp-head">
                  <span class="meta-label">${esc(st.step)} &middot; ${esc(st.duration)}</span>
                  <h3>${esc(st.title)}</h3>
                </div>
                <p class="sp-summary">${esc(st.summary)}</p>
                <div class="sp-io-grid">
                  <div class="sp-io-box">
                    <span>What We Need From You</span>
                    <strong>${esc(st.clientInput)}</strong>
                  </div>
                  <div class="sp-io-box sp-io-output">
                    <span>What EG Tech Ships</span>
                    <strong>${esc(st.egOutput)}</strong>
                  </div>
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
            <h2>Six non-negotiable engineering standards.</h2>
          </div>
          <p>Built around business reliability, direct communication, and clear ROI.</p>
        </div>

        <div class="principles-grid">
          ${PRINCIPLES.map(
            (pr) => `
            <article class="principle-cell">
              <span class="cell-num">${pr.num}</span>
              <h3>${esc(pr.title)}</h3>
              <p>${esc(pr.desc)}</p>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="readiness-split">
          <div>
            <h2>Commercial guarantees built for global trust.</h2>
            <p class="body-para">
              Whether you run a clinic in Lahore, an advisory in Dubai, or a SaaS company in London or New York, our terms protect your capital and source code at every milestone. Review our <a href="/payments/" class="inline-link">Payment Policy</a> or <a href="/privacy-policy/" class="inline-link">NDA &amp; Privacy standards</a> anytime.
            </p>
            <div class="hero-cta-row" style="margin-top:22px;">
              <a href="/work/" class="btn btn-accent btn-sm">Inspect Sample Builds</a>
              <a href="/services/" class="btn btn-secondary btn-sm">Explore Services &amp; Pricing</a>
            </div>
          </div>

          <div class="readiness-ledger">
            <div class="rl-head">Studio Commitments</div>
            <div class="rl-row"><span>Confidentiality</span><strong>Mutual NDA Ready</strong></div>
            <div class="rl-row"><span>Code &amp; IP Rights</span><strong>100% Client-Owned</strong></div>
            <div class="rl-row"><span>Post-Launch Warranty</span><strong>14–30 Days Included</strong></div>
            <div class="rl-row"><span>Primary Channels</span><strong>${SITE.email} &amp; WhatsApp</strong></div>
            <div class="rl-row"><span>Response SLA</span><strong>Under 4 Hours (7 Days)</strong></div>
          </div>
        </div>
      </div>
    </section>

    ${renderCtaBand()}
  `;

  return {
    pageKey: 'about',
    title: 'About EG Tech | Muhammad Hammad Rashid & Ali Imran Naqvi — Co-Founders',
    description:
      'Meet EG Tech co-founders Muhammad Hammad Rashid (Lead Architect) & Ali Imran Naqvi (AI Systems, Full-Stack & Automation) building global software from Lahore.',
    canonicalPath: '/about/',
    schemas: [breadcrumbSchema, ...peopleSchemas],
    body,
  };
}
