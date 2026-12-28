import {
  SITE,
  CURRENCIES,
  DEMOS,
  TESTIMONIALS,
  GENERAL_FAQS,
} from '../data/site-data.mjs';
import {
  esc,
  ICONS,
  waLink,
  renderCurrencyBar,
  renderDemoShowcase,
  renderFaqList,
  renderCtaBand,
} from '../components/layout.mjs';

export function buildHomePage({ vortexHash = '' } = {}) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GENERAL_FAQS.slice(0, 5).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const usa = CURRENCIES.usa.prices;
  const featuredWebsite = DEMOS.find((d) => d.id === 'apex-b2b');
  const featuredAi = DEMOS.find((d) => d.id === 'egdesk-ai');
  const orderedFeatured = [featuredWebsite, featuredAi].filter(Boolean);

  const coreOffers = [
    {
      num: '01 · Web Platforms',
      title: 'Business Websites & Landing Pages',
      desc: 'Clean, fast websites built to establish credibility, appear cleanly on Google, and turn visitors into WhatsApp & email inquiries.',
      priceKey: 'web_start',
      defaultPrice: usa.web_start,
      href: '/services/web-development/',
    },
    {
      num: '02 · Voice AI Systems',
      title: '24/7 AI Phone Calling Agents',
      desc: 'Natural AI phone receptionists that answer incoming calls, follow up with new leads, and book confirmed calendar slots.',
      priceKey: 'ai_start',
      defaultPrice: usa.ai_start,
      href: '/services/ai-chatbots/',
    },
    {
      num: '03 · Customer Workflows',
      title: 'WhatsApp Assistants & Lead Routing',
      desc: 'Automated WhatsApp reception connected to your verified price sheet that answers questions, captures budgets, and notifies your team.',
      priceKey: 'ai_start',
      defaultPrice: usa.ai_start,
      href: '/work/#ai-sandbox',
    },
    {
      num: '04 · Custom Software',
      title: 'Client Portals, ERP & Admin Dashboards',
      desc: 'Replace manual spreadsheets with custom web software for billing invoices, client records, bookings, stock control, and branch tracking.',
      priceKey: 'software_start',
      defaultPrice: usa.software_start,
      href: '/services/custom-software/',
    },
  ];

  const body = `
    <!-- Persistent Full-Page WebGL 3D Vortex Backdrop (Home Page Scroll Journey) -->
    <div class="lk-bg" id="lkBg" aria-hidden="true">
      <canvas id="scene"></canvas>
    </div>

    <section class="lk-stage" data-vortex-stage="hero" aria-label="EG Tech Studio Hero">
      <div class="uip-layer lk lk-spotlight">
        <!-- ── Frame 68 · the nav bar ──────────────────────────────── -->
        <header class="sp-nav" data-rise="0">
          <a href="/" class="sp-brand" aria-label="EG Tech Home">
            <img class="sp-mark" src="${SITE.logoPath}" alt="" width="18" height="18" />
            EG Tech
          </a>

          <nav class="sp-links" aria-label="Primary navigation">
            <a href="/services/">Services</a>
            <a href="/work/">Work</a>
            <a href="/about/">About</a>
            <a href="/payments/">Payments</a>
            <a href="/contact/">Contact</a>
          </nav>

          <button type="button" class="sp-menu-btn" data-sp-menu-toggle aria-expanded="false" aria-controls="spDrawer" aria-label="Open navigation menu">
            <span class="sp-menu-lines" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </header>

        <div class="sp-drawer" id="spDrawer" data-sp-drawer hidden role="region" aria-label="Navigation menu">
          <nav class="sp-drawer-nav" aria-label="Hero menu navigation">
            <a href="/">Home</a>
            <a href="/services/">Services &amp; Pricing</a>
            <a href="/work/">Sample Builds &amp; AI Sandbox</a>
            <a href="/about/">About</a>
            <a href="/payments/">Payments &amp; Milestones</a>
            <a href="/contact/">Contact &amp; Brief</a>
            <a href="/privacy-policy/">Privacy &amp; NDA</a>
          </nav>
          <div class="sp-drawer-currency">
            <span class="sp-drawer-label">Currency</span>
            <div class="currency-pills-group">
              ${Object.values(CURRENCIES)
                .map(
                  (c, idx) => `
                <button type="button" class="currency-pill-btn ${idx === 0 ? 'is-active' : ''}" data-set-country="${c.key}">
                  ${c.flagSvg}<span>${esc(c.code)}</span>
                </button>`
                )
                .join('')}
            </div>
          </div>
          <div class="sp-drawer-actions">
            <a href="/contact/" class="btn btn-accent btn-sm">
              <span>Start a Project</span>
              ${ICONS.arrowRight}
            </a>
            <a href="${waLink("Hi EG Tech! I'd like to discuss a project.")}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">
              ${ICONS.whatsapp}
              <span>WhatsApp</span>
            </a>
            <a href="mailto:${SITE.email}" class="btn btn-secondary btn-sm">
              ${ICONS.mail}
              <span>Mail</span>
            </a>
          </div>
        </div>

        <!-- ── Frame 67 · the hero ─────────────────────────────────── -->
        <div class="sp-hero">
          <div class="sp-head" data-rise="1">
            <h1 class="sp-h1">Websites, software &amp; AI</h1>
            <p class="sp-h2">Built to scale</p>
          </div>

          <div class="sp-cta" data-rise="2">
            <a href="/contact/" class="sp-btn sp-btn-solid">
              Let’s talk
              <svg class="sp-disc" viewBox="0 0 65 65" fill="none" aria-hidden="true">
                <circle cx="32.5" cy="32.5" r="32.5" fill="white"/>
                <path d="M24 32C23.4477 32 23 32.4477 23 33C23 33.5523 23.4477 34 24 34V33V32ZM42.7071 33.7071C43.0976 33.3166 43.0976 32.6834 42.7071 32.2929L36.3431 25.9289C35.9526 25.5384 35.3195 25.5384 34.9289 25.9289C34.5384 26.3195 34.5384 26.9526 34.9289 27.3431L40.5858 33L34.9289 38.6569C34.5384 39.0474 34.5384 39.6805 34.9289 40.0711C35.3195 40.4616 35.9526 40.4616 36.3431 40.0711L42.7071 33.7071ZM24 33V34H42V33V32H24V33Z" fill="black"/>
              </svg>
            </a>
            <a href="/services/" class="sp-btn sp-btn-ghost">What we offer</a>
          </div>
        </div>
      </div>
    </section>

    <section id="studio-workbench" data-vortex-stage="workbench" class="section studio-workbench-section">
      <div class="container">
        <div class="studio-workbench-grid">
          <div class="workbench-copy">
            <h2>Websites, custom dashboards &amp; 24/7 AI voice systems.</h2>
            <p class="hero-lead">
              Work directly with senior engineers to launch fast business websites, custom admin portals, and 24/7 AI phone &amp; WhatsApp workflows &mdash; built from scratch with <strong>100% ownership</strong>.
            </p>

            <div class="hero-cta-row">
              <a href="/services/#estimator" class="btn btn-accent btn-sheen">
                <span>Estimate Project Cost</span>
                ${ICONS.arrowRight}
              </a>
              <a href="/work/#ai-sandbox" class="btn btn-secondary">
                <span>Try AI Sandbox</span>
              </a>
            </div>

            <div class="hero-assurances-inline">
              <span>Fixed quote before starting</span>
              <span class="assurance-sep" aria-hidden="true">&middot;</span>
              <span>Reply in under 4 hours</span>
              <span class="assurance-sep" aria-hidden="true">&middot;</span>
              <span>You own everything 100%</span>
            </div>
          </div>

          <div class="hero-3d-wrap">
            <div class="hero-demo-card" data-hero-demo>
              <div class="hdc-top">
                <div>
                  <strong>What We Build Most</strong>
                  <span>Switch preview: Websites &amp; Software vs AI Call Demo</span>
                </div>
                <div class="screen-tabs" role="tablist" aria-label="Switch studio preview">
                  <button type="button" role="tab" class="screen-tab is-active" aria-selected="true" data-hero-mode="web">Web &amp; Software</button>
                  <button type="button" role="tab" class="screen-tab" aria-selected="false" data-hero-mode="ai">AI Call Demo</button>
                </div>
              </div>

              <div data-hero-pane="web">
                <div class="vsc-scenarios" style="grid-template-columns:1fr 1fr;margin-top:14px;" role="tablist" aria-label="Choose core build type">
                  <button type="button" role="tab" class="vsc-tab is-active" aria-selected="true" data-web-sample="biz">Business Website</button>
                  <button type="button" role="tab" class="vsc-tab" aria-selected="false" data-web-sample="app">Custom Software</button>
                </div>

                <div class="web-preview-box" data-web-panel="biz">
                  <div class="wpb-price-head">
                    <div>
                      <span class="meta-label">1–3 Weeks Delivery</span>
                      <h3>Fast Company &amp; Lead Website</h3>
                    </div>
                    <strong class="wpb-price" data-price-key="web_start">${esc(usa.web_start)}</strong>
                  </div>
                  <p class="wpb-copy">Designed so visitors immediately trust your business, understand what you sell, and message or book a call in seconds.</p>
                  <ul class="clean-list">
                    <li>Custom clean design tailored for phones &amp; desktops</li>
                    <li>Inquiry forms wired straight to your Email + WhatsApp</li>
                    <li>Google Search setup so local &amp; global buyers find you</li>
                    <li>45% lower than agency rates &mdash; 100% yours on launch</li>
                  </ul>
                  <div class="wpb-foot">
                    <a href="/services/web-development/" class="inline-link">See Web Package Details &rarr;</a>
                    <a href="/services/#estimator" class="btn btn-accent btn-sm btn-sheen">Calculate Cost</a>
                  </div>
                </div>

                <div class="web-preview-box" data-web-panel="app" hidden>
                  <div class="wpb-price-head">
                    <div>
                      <span class="meta-label">3–8 Weeks Delivery</span>
                      <h3>Custom Portals, ERP &amp; SaaS Software</h3>
                    </div>
                    <strong class="wpb-price" data-price-key="software_start">${esc(usa.software_start)}</strong>
                  </div>
                  <p class="wpb-copy">Turn slow manual spreadsheets and disconnected WhatsApp approvals into one fast web dashboard built around your workflow.</p>
                  <ul class="clean-list">
                    <li>Separate logins for owner, managers, staff &amp; branches</li>
                    <li>Automatic PDF invoices, client records &amp; daily reports</li>
                    <li>Clean fast React + PostgreSQL architecture you control</li>
                    <li>Full source code, database &amp; cloud hosting transferred</li>
                  </ul>
                  <div class="wpb-foot">
                    <a href="/services/custom-software/" class="inline-link">See Software Package &rarr;</a>
                    <a href="/services/#estimator" class="btn btn-accent btn-sm btn-sheen">Calculate Cost</a>
                  </div>
                </div>
              </div>

              <div data-hero-pane="ai" hidden>
                <div class="voice-sim-inner" data-voice-sim>
                  <div class="vsc-scenarios" role="tablist" aria-label="Choose AI call scenario">
                    <button type="button" role="tab" class="vsc-tab is-active" aria-selected="true" data-voice-scenario="clinic">Clinic Booking</button>
                    <button type="button" role="tab" class="vsc-tab" aria-selected="false" data-voice-scenario="followup">Lead Callback</button>
                    <button type="button" role="tab" class="vsc-tab" aria-selected="false" data-voice-scenario="realestate">Sales Call</button>
                  </div>

                  <div class="vsc-call-stage">
                    <div class="vsc-wave" data-voice-wave aria-hidden="true">
                      <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                    </div>
                    <div class="vsc-call-meta">
                      <strong data-voice-title>Clinic Appointment Receptionist</strong>
                      <span data-voice-latency>Answers calls 24/7 in English &amp; Urdu</span>
                    </div>
                    <div class="vsc-controls">
                      <button type="button" class="vsc-mute-btn" data-voice-mute aria-label="Mute or unmute call audio" aria-pressed="false" title="Toggle voice audio">
                        ${ICONS.volumeOn}
                      </button>
                      <button type="button" class="btn btn-accent btn-sm vsc-play-btn" data-voice-play>Play Call Demo</button>
                    </div>
                  </div>

                  <div class="vsc-transcript" data-voice-log></div>

                  <div class="vsc-crm-bar">
                    <span>Saved Result:</span>
                    <strong data-voice-outcome>Appointment Confirmed · WhatsApp Reminder Sent</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="services-overview" data-vortex-stage="services" class="section section-surface">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Core services with clear deliverables and fixed scope.</h2>
          </div>
          <p>
            Honest pricing matched to regional market rates across Pakistan, the UK, USA, and Australia. <a href="/services/" class="inline-link">Compare all plans &amp; calculator &rarr;</a>
          </p>
        </div>

        ${renderCurrencyBar('View rates in:')}

        <div class="offer-grid">
          ${coreOffers
            .map(
              (o) => `
            <a href="${o.href}" class="offer-card">
              <div class="offer-card-top">
                <span class="meta-label">${esc(o.num)}</span>
                <strong class="offer-price" data-price-key="${o.priceKey}">${esc(o.defaultPrice)}</strong>
              </div>
              <h3>${esc(o.title)}</h3>
              <p>${esc(o.desc)}</p>
              <span class="offer-cta">See What Is Included ${ICONS.arrowRight}</span>
            </a>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section id="sample-builds" data-vortex-stage="work" class="section">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>See examples of our websites and AI systems.</h2>
          </div>
          <p>
            Click the tabs inside each preview below to test how it works. <a href="/work/" class="inline-link">View all examples &amp; AI sandbox &rarr;</a>
          </p>
        </div>

        <div class="case-studies-stack">
          ${orderedFeatured.map((d, index) => renderDemoShowcase(d, { index })).join('')}
        </div>
      </div>
    </section>

    <section id="builders" data-vortex-stage="builders" class="section section-navy-feature">
      <div class="container">
        <div class="navy-feature-grid">
          <div class="navy-feature-copy">
            <span class="bento-kicker-light">Simple &amp; Direct Process</span>
            <h2>Talk directly with the builders &mdash; no agency runaround.</h2>
            <p>
              Led by co-founders <strong>${esc(SITE.founder.name)}</strong> &amp; <strong>${esc(SITE.coFounder.name)}</strong> from Lahore, EG Tech helps companies in Pakistan, the UK, the US, Dubai, and Australia launch clean websites, custom software, and AI automation on clear timelines.
            </p>
            <div class="navy-stats-row">
              <div>
                <strong>5+ Years</strong>
                <span>Production delivery</span>
              </div>
              <div>
                <strong>40%+ Less</strong>
                <span>Than agencies</span>
              </div>
              <div>
                <strong>&lt; 4 Hours</strong>
                <span>WhatsApp &amp; email reply</span>
              </div>
            </div>
            <div class="hero-cta-row" style="margin-top:26px;">
              <a href="/about/" class="btn btn-white btn-sm btn-sheen">About Us ${ICONS.arrowRight}</a>
              <a href="/payments/" class="btn btn-outline-light btn-sm">How Payments Work</a>
            </div>
          </div>

          <div class="navy-quotes-col">
            ${TESTIMONIALS.map(
              (t) => `
              <blockquote class="navy-quote-card">
                <p>&ldquo;${esc(t.quote)}&rdquo;</p>
                <footer>
                  <strong>${esc(t.author)}</strong>
                  <span>${esc(t.role)}</span>
                </footer>
              </blockquote>`
            ).join('')}
          </div>
        </div>
      </div>
    </section>

    <section id="faq" data-vortex-stage="faq" class="section">
      <div class="container">
        <div class="faq-split">
          <div class="faq-intro">
            <h2>Quick answers to common questions.</h2>
            <p>
              Clear pricing, simple payment options, and complete website ownership explained upfront.
            </p>
            <div class="faq-quick-links">
              <a href="/services/#estimator">Estimate Cost in Your Currency &rarr;</a>
              <a href="/work/#ai-sandbox">Try Live AI Call &amp; Chat Demo &rarr;</a>
              <a href="${waLink('Hi EG Tech! I want to discuss a website or AI project.')}" target="_blank" rel="noopener">Chat on WhatsApp &rarr;</a>
            </div>
          </div>

          <div>
            ${renderFaqList(GENERAL_FAQS.slice(0, 5))}
          </div>
        </div>
      </div>
    </section>

    ${renderCtaBand({ id: 'cta-band', stage: 'cta' })}
  `;

  const headExtra = `
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter-500.woff2" crossorigin />
  <script>document.documentElement.classList.add('lk-js');</script>`;

  const bodyEndExtra = `
  <script>
  (() => {
    const STEP_MS = 45;
    const FROM_Y = 14;
    const TENSION = 220;
    const FRICTION = 26;
    const MASS = 1;
    const PRECISION = 0.01;
    const SUBSTEP = 1 / 240;

    const root = document.documentElement;
    root.classList.add("lk-js");

    const nodes = Array.from(document.querySelectorAll("[data-rise]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let generation = 0;

    const rest = (el) => {
      el.style.transform = "";
      el.style.opacity = "1";
      el.style.willChange = "";
    };

    const rise = (el, delayMs, gen) => {
      el.style.transform = "translate3d(0," + FROM_Y + "px,0)";
      el.style.willChange = "transform";

      if (reduced) {
        window.setTimeout(() => { if (gen === generation) rest(el); }, delayMs);
        return;
      }

      let x = FROM_Y;
      let v = 0;
      let last = null;

      const frame = (now) => {
        if (gen !== generation) return;
        if (last === null) last = now;

        const dt = Math.min((now - last) / 1000, 0.064);
        last = now;

        const steps = Math.max(1, Math.ceil(dt / SUBSTEP));
        const h = dt / steps;
        for (let i = 0; i < steps; i++) {
          const a = (-TENSION * x - FRICTION * v) / MASS;
          v += a * h;
          x += v * h;
        }

        el.style.transform = "translate3d(0," + x.toFixed(3) + "px,0)";

        if (Math.abs(x) < PRECISION && Math.abs(v) < PRECISION) return rest(el);
        requestAnimationFrame(frame);
      };

      window.setTimeout(() => {
        if (gen === generation) requestAnimationFrame(frame);
      }, delayMs);
    };

    const play = () => {
      const gen = ++generation;
      nodes.forEach((el) => {
        const order = Number(el.dataset.rise) || 0;
        rise(el, order * STEP_MS, gen);
      });
    };

    play();

    addEventListener("keydown", (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "r" || e.key === "R") play();
    });
  })();
  </script>
  <script src="/assets/js/vortex.js${vortexHash ? `?v=${vortexHash}` : ''}" defer></script>`;

  return {
    pageKey: 'home',
    isHome: true,
    title: 'Web Development, Custom Software & AI Calling — EG Tech',
    description:
      'Clean business websites ($399 US / Rs 35k PK), custom dashboards & 24/7 AI phone + WhatsApp automation built with 100% ownership.',
    canonicalPath: '/',
    ogTitle: 'EG Tech — Websites, Custom Software & AI Calling Systems',
    ogDescription:
      'We build fast business websites, custom dashboards, and 24/7 AI phone and WhatsApp assistants with 100% client ownership.',
    schemas: [faqSchema],
    headExtra,
    bodyEndExtra,
    body,
  };
}
