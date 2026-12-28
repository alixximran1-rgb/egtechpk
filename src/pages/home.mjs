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

export function buildHomePage() {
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
  <script>document.documentElement.classList.add('lk-js');</script>
  <script type="importmap">
  {
    "imports": {
      "three": "https://unpkg.com/three@0.143.0/build/three.module.js",
      "three/addons/": "https://unpkg.com/three@0.143.0/examples/jsm/"
    }
  }
  </script>`;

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
      el.style.opacity = "0";
      el.style.transform = "translate3d(0," + FROM_Y + "px,0)";
      el.style.willChange = "transform, opacity";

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

        const p = 1 - x / FROM_Y;
        el.style.transform = "translate3d(0," + x.toFixed(3) + "px,0)";
        el.style.opacity = String(Math.max(0, Math.min(1, p)));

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

  <script type="module">
  import * as THREE from 'three';
  import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
  import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
  import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = reducedQuery.matches;
  const isMobileProfile = () =>
    window.innerWidth <= 820 || window.matchMedia('(pointer: coarse)').matches;
  const mobileInit = isMobileProfile();

  const CONFIG = {
    filaments: mobileInit ? 340 : 600,
    perFilament: mobileInit ? 320 : 600,
    coreRadius: 1.83,
    maxRadius: 15,
    radialExpo: 1.75,
    swirl: 0.8,
    spread: 0.89,
    depth: 2.8,
    curlAmp: 0,
    curlScale: 0.04,
    curlGrow: 1.45,
    flowSpeed: 0.22,
    streamSpeed: 3.8,
    pulseFreq: 8,
    coreFall: 0.02,
    twinkleSpeed: 2.75,
    flipSpeed: 4,
    glyphMix: 0.4,
    pointSize: mobileInit ? 2.85 : 2.4,
    coreBoost: 8,
    brightness: mobileInit ? 2.52 : 2.3,
    saturation: 0.56,
    digitSharp: 1.5,
    haloAmt: 0.8,
    haloFalloff: 1,
    coreColor: '#eaf3ff',
    strandColor: '#aecbff',
    sparkColor: '#bfe6ff',
    coreGlow: 0.35,
    coreSize: 8.7,
    coreSpikes: 0.74,
    autoSpin: 0.105,
    tilt: 0.58,
    parallax: 0.6,
    opacity: 1,
    bgColor: '#0a1326',
    bgColor2: '#04060f',
    coreBg: '#16213f',
    flameColor: '#3a78ff',
    flameColor2: '#9fe0ff',
    flameAmt: 0.22,
    starCount: mobileInit ? 200 : 320,
    starColor: '#cfe2ff',
    starSize: 2,
    starTwinkle: 1.2,
    atmoColor: '#bcd6ff',
    atmoCount: mobileInit ? 96 : 160,
    atmoSize: 14,
    atmoSpeed: 1,
  };

  /* Per-section 3D scroll choreography keyframes (balanced readability below Hero) */
  const STAGE_KEYFRAMES = {
    hero: {
      posX: 0.0,
      posY: 0.0,
      camZ: 17.0,
      rotX: 0.0,
      rotY: 0.0,
      curlAmp: 0.0,
      swirl: 0.80,
      spread: 0.89,
      depth: 2.8,
      brightMul: 1.0,
      coreGlow: 0.35,
      flameAmt: 0.22,
    },
    workbench: {
      posX: 4.2,
      posY: 0.1,
      camZ: 18.2,
      rotX: -0.52,
      rotY: 0.36,
      curlAmp: 0.95,
      swirl: 0.75,
      spread: 0.96,
      depth: 4.4,
      brightMul: 0.84,
      coreGlow: 0.30,
      flameAmt: 0.19,
    },
    services: {
      posX: 0.0,
      posY: 0.15,
      camZ: 20.4,
      rotX: -0.95,
      rotY: -0.22,
      curlAmp: 1.25,
      swirl: 0.54,
      spread: 1.14,
      depth: 5.4,
      brightMul: 0.82,
      coreGlow: 0.29,
      flameAmt: 0.18,
    },
    work: {
      posX: -3.8,
      posY: 0.2,
      camZ: 18.8,
      rotX: -0.38,
      rotY: -0.58,
      curlAmp: 1.50,
      swirl: 1.05,
      spread: 0.95,
      depth: 4.8,
      brightMul: 0.84,
      coreGlow: 0.30,
      flameAmt: 0.19,
    },
    builders: {
      posX: 3.4,
      posY: 0.55,
      camZ: 19.6,
      rotX: 0.68,
      rotY: 0.42,
      curlAmp: 1.05,
      swirl: 0.68,
      spread: 1.04,
      depth: 5.8,
      brightMul: 0.80,
      coreGlow: 0.29,
      flameAmt: 0.18,
    },
    faq: {
      posX: -3.0,
      posY: -0.35,
      camZ: 20.8,
      rotX: -0.64,
      rotY: -0.30,
      curlAmp: 0.80,
      swirl: 0.64,
      spread: 1.08,
      depth: 5.0,
      brightMul: 0.76,
      coreGlow: 0.27,
      flameAmt: 0.17,
    },
    cta: {
      posX: 0.0,
      posY: -0.1,
      camZ: 17.6,
      rotX: -0.24,
      rotY: 0.0,
      curlAmp: 0.50,
      swirl: 0.95,
      spread: 0.88,
      depth: 3.4,
      brightMul: 0.90,
      coreGlow: 0.32,
      flameAmt: 0.21,
    },
  };

  function hexToVec3(hex) {
    const n = parseInt(hex.slice(1), 16);
    return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
  }

  const Lerp = (a, b, t) => a + (b - a) * t;
  const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const smoothstep01 = (t) => t * t * (3 - 2 * t);

  const canvas = document.getElementById('scene');
  const lkBg = document.getElementById('lkBg');
  const getSize = () => ({
    w: (lkBg && lkBg.clientWidth) || window.innerWidth,
    h: (lkBg && lkBg.clientHeight) || window.innerHeight,
  });
  const getCappedDpr = () =>
    Math.min(window.devicePixelRatio || 1, isMobileProfile() ? 1.35 : 1.75);

  let { w, h } = getSize();
  let dpr = getCappedDpr();

  let renderer;
  try {
    renderer = new THREE.WebGL1Renderer({ canvas, antialias: !mobileInit, powerPreference: 'high-performance' });
  } catch (_) {
    renderer = null;
  }

  if (renderer) {
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  scene.fog = null;

  const camera = new THREE.PerspectiveCamera(52, w / h, 0.1, 240);
  camera.position.set(0, 0, 17);
  scene.add(camera);

  const renderScene = new RenderPass(scene, camera);

  const FinalPass = {
    uniforms: {
      iTime: { value: 0 },
      tDiffuse: { value: null },
      uCoreOffset: { value: new THREE.Vector2(0, 0) },
      uBg: { value: hexToVec3(CONFIG.bgColor) },
      uBg2: { value: hexToVec3(CONFIG.bgColor2) },
      uCoreBg: { value: hexToVec3(CONFIG.coreBg) },
      uFlameA: { value: hexToVec3(CONFIG.flameColor) },
      uFlameB: { value: hexToVec3(CONFIG.flameColor2) },
      uFlameAmt: { value: CONFIG.flameAmt },
    },
    vertexShader: \`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }\`,
    fragmentShader: \`uniform float iTime; uniform sampler2D tDiffuse;
uniform vec2 uCoreOffset;
uniform vec3 uBg; uniform vec3 uBg2; uniform vec3 uCoreBg; uniform vec3 uFlameA; uniform vec3 uFlameB; uniform float uFlameAmt;
varying vec2 vUv;
vec3 warp3d(vec3 pos, float t){ float curv=.8,a=1.9,b=0.7; pos*=2.;
  pos.x+=curv*sin(t+a*pos.y)+t*b; pos.y+=curv*cos(t+a*pos.x);
  pos.y+=curv*sin(t+a*pos.z)+t*b; pos.z+=curv*cos(t+a*pos.y);
  pos.z+=curv*sin(t+a*pos.x)+t*b; pos.x+=curv*cos(t+a*pos.z);
  return 0.5+0.5*cos(pos.xyz+vec3(1,2,4)); }
void main(){
  vec2 uv = 2.*vUv - 1.;
  vec3 w = pow(warp3d(vec3(uv.x, sin(uv.y), uv.y), iTime*1.5), vec3(1.5));
  vec3 flame = 1.5*uFlameA*w.x; flame*=w.y; flame += uFlameB*w.z;
  flame *= smoothstep(0.25, 1., abs(uv.y));
  float md = smoothstep(-0.7, 1., -uv.y*uv.x); flame *= md*md;
  // dark radial background + faint central glow tracking the 3D core
  float r = length(uv);
  float rCore = length(uv - uCoreOffset);
  vec3 bg = mix(uBg2, uBg, vUv.y) * (1.0 - 0.30 * r);
  bg += uCoreBg * exp(-rCore*rCore*2.2) * 0.6;
  gl_FragColor = vec4(bg + flame*uFlameAmt + texture2D(tDiffuse, vUv).xyz, 1.);
}\`,
  };

  const finalPass = new ShaderPass(FinalPass);

  const finalComposer = new EffectComposer(renderer);
  finalComposer.setPixelRatio(dpr);
  finalComposer.setSize(w, h);
  finalComposer.addPass(renderScene);
  finalComposer.addPass(finalPass);

  function buildFilaments(filaments, perFilament) {
    const N = filaments * perFilament;
    const pos = new Float32Array(N * 3);
    const aAngle = new Float32Array(N);
    const aFil = new Float32Array(N);
    const aS = new Float32Array(N);
    const aSeed = new Float32Array(N);
    const aGlyph = new Float32Array(N);
    let k = 0;
    for (let f = 0; f < filaments; f++) {
      const ang = Math.random() * Math.PI * 2;
      const filSeed = Math.random();
      for (let p = 0; p < perFilament; p++) {
        aAngle[k] = ang;
        aFil[k] = filSeed;
        aS[k] = perFilament > 1 ? p / (perFilament - 1) : 0;
        aSeed[k] = Math.random();
        aGlyph[k] = Math.random();
        k++;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aAngle', new THREE.Float32BufferAttribute(aAngle, 1));
    g.setAttribute('aFil', new THREE.Float32BufferAttribute(aFil, 1));
    g.setAttribute('aS', new THREE.Float32BufferAttribute(aS, 1));
    g.setAttribute('aSeed', new THREE.Float32BufferAttribute(aSeed, 1));
    g.setAttribute('aGlyph', new THREE.Float32BufferAttribute(aGlyph, 1));
    return g;
  }

  function makeGlyphTexture() {
    const S = 128;
    const cv = document.createElement('canvas');
    cv.width = S * 2;
    cv.height = S;
    const c = cv.getContext('2d');
    c.clearRect(0, 0, S * 2, S);
    c.fillStyle = '#fff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold ' + Math.floor(S * 0.82) + 'px ui-monospace, Menlo, monospace';
    c.fillText('0', S * 0.5, S * 0.54);
    c.fillText('1', S * 1.5, S * 0.54);
    const tex = new THREE.CanvasTexture(cv);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }

  const glyphTex = makeGlyphTexture();

  const filamentMat = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      iTime: { value: 0 },
      uAlpha: { value: 0 },
      uRes: { value: new THREE.Vector2(w * dpr, h * dpr) },
      uGlyphTex: { value: glyphTex },
      uCoreR: { value: CONFIG.coreRadius },
      uMaxR: { value: CONFIG.maxRadius },
      uExpo: { value: CONFIG.radialExpo },
      uSwirl: { value: CONFIG.swirl },
      uSpread: { value: CONFIG.spread },
      uDepth: { value: CONFIG.depth },
      uCurlAmp: { value: CONFIG.curlAmp },
      uCurlScale: { value: CONFIG.curlScale },
      uCurlGrow: { value: CONFIG.curlGrow },
      uFlowSpeed: { value: CONFIG.flowSpeed },
      uStreamSpeed: { value: CONFIG.streamSpeed },
      uPulseFreq: { value: Math.round(CONFIG.pulseFreq) },
      uCoreFall: { value: CONFIG.coreFall },
      uTwinkle: { value: CONFIG.twinkleSpeed },
      uFlipSpeed: { value: CONFIG.flipSpeed },
      uGlyphMix: { value: CONFIG.glyphMix },
      uSize: { value: CONFIG.pointSize },
      uCoreBoost: { value: CONFIG.coreBoost },
      uBright: { value: CONFIG.brightness },
      uSat: { value: CONFIG.saturation },
      uDigitSharp: { value: CONFIG.digitSharp },
      uHaloAmt: { value: CONFIG.haloAmt },
      uHaloFall: { value: CONFIG.haloFalloff },
      uCore: { value: hexToVec3(CONFIG.coreColor) },
      uStrand: { value: hexToVec3(CONFIG.strandColor) },
      uSpark: { value: hexToVec3(CONFIG.sparkColor) },
    },
    vertexShader: \`attribute float aAngle; attribute float aFil; attribute float aS; attribute float aSeed; attribute float aGlyph;
uniform float iTime, uAlpha;
uniform vec2 uRes;
uniform float uCoreR, uMaxR, uExpo, uSwirl, uSpread, uDepth, uCurlAmp, uCurlScale, uCurlGrow, uFlowSpeed;
uniform float uStreamSpeed, uPulseFreq, uCoreFall, uTwinkle, uFlipSpeed, uGlyphMix, uSize, uCoreBoost, uBright, uSat;
uniform vec3 uCore, uStrand, uSpark;
varying vec3 vCol; varying float vBright; varying float vGlyph; varying float vDigit;
#define TAU 6.2831853

// smooth feedback domain-warp — coherent in position, so neighbouring
// points on a strand braid into one continuous waving filament.
vec3 flow(vec3 p, float t){
  vec3 q = p;
  q.x += 0.9 * sin(t + 1.7 * p.y);
  q.y += 0.9 * cos(t + 1.7 * p.z);
  q.z += 0.9 * sin(t + 1.7 * p.x);
  q.x += 0.5 * cos(t * 1.3 + 2.9 * q.z);
  q.z += 0.5 * sin(t * 1.1 + 2.9 * q.y);
  return q - p;
}
float hash(float n){ return fract(sin(n) * 43758.5453123); }

void main(){
  float s = aS;                                            // 0 (core) .. 1 (rim)
  float radius = uCoreR + (uMaxR - uCoreR) * pow(s, uExpo);

  // spiral twist that grows outward + organic per-strand wander
  float ang = aAngle + uSwirl * radius * (0.6 + 0.4 * aFil);
  ang += sin(s * 6.0 + aFil * 30.0) * uSpread * (0.25 + 0.75 * s);

  vec3 dir = vec3(cos(ang), sin(ang), 0.0);
  vec3 pos = dir * radius;
  pos.z = (aFil - 0.5) * uDepth * (0.4 + radius * 0.12);

  // coherent curl that braids the strands and grows toward the rim
  vec3 fp = pos * uCurlScale + vec3(0.0, 0.0, aFil * 12.0);
  pos += flow(fp, iTime * uFlowSpeed) * uCurlAmp * (0.18 + uCurlGrow * s);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);

  // brightness: hot core falloff × outward-travelling pulse × twinkle × tip fade
  float coreGlow = exp(-radius * radius * uCoreFall);
  float pulse = 0.5 + 0.5 * sin(TAU * uPulseFreq * s - iTime * uStreamSpeed + aFil * 6.0);
  float tw = 0.7 + 0.3 * sin(iTime * uTwinkle + aSeed * 40.0);
  float tip = smoothstep(1.0, 0.72, s);
  vBright = (0.22 + 0.95 * coreGlow) * (0.45 + 0.75 * pulse) * tw * tip * uBright * uAlpha;

  // colour: cool strand, a sparkle minority gets iridescent hue, core whitens
  float hue = fract(aFil * 1.7 + s * 0.35);
  vec3 rainbow = 0.5 + 0.5 * cos(TAU * (hue + vec3(0.0, 0.33, 0.67)));
  vec3 spark = mix(uSpark, rainbow, uSat);
  vec3 col = mix(uStrand, spark, step(0.72, aSeed) * (0.4 + 0.6 * uSat));
  col = mix(col, uCore, coreGlow * 0.85);
  vCol = col;

  // animated binary glyph (flips on a per-point tick) + dot/digit split
  float tick = floor(iTime * uFlipSpeed + aGlyph * 7.0);
  vGlyph = step(0.5, hash(aGlyph * 91.7 + tick * 13.3));
  vDigit = (aSeed < uGlyphMix) ? 1.0 : 0.0;

  float size = uSize * (0.55 + uCoreBoost * coreGlow) * (0.7 + 0.6 * pulse);
  gl_PointSize = clamp(size * uRes.y / 1000.0 / -mv.z, 1.0, 64.0);
  gl_Position = projectionMatrix * mv;
}\`,
    fragmentShader: \`uniform sampler2D uGlyphTex;
uniform float uDigitSharp, uHaloAmt, uHaloFall;
varying vec3 vCol; varying float vBright; varying float vGlyph; varying float vDigit;
void main(){
  vec2 pc = gl_PointCoord;
  float d = length(pc - 0.5);
  float halo = pow(max(0.0, 1.0 - d * 2.0), uHaloFall) * uHaloAmt;   // soft round glow
  float mask = halo;
  if (vDigit > 0.5) {
    vec2 guv = vec2((pc.x + vGlyph) * 0.5, pc.y);                    // pick 0 | 1 cell from the atlas
    float g = texture2D(uGlyphTex, guv).r;
    mask = halo * 0.45 + g * uDigitSharp;                           // crisp digit over a faint glow
  }
  if (mask <= 0.001) discard;
  gl_FragColor = vec4(vCol * vBright, mask);
}\`,
  });

  const filamentPoints = new THREE.Points(
    buildFilaments(Math.round(CONFIG.filaments), Math.round(CONFIG.perFilament)),
    filamentMat
  );
  filamentPoints.frustumCulled = false;

  const coreMat = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: hexToVec3(CONFIG.coreColor) },
      uGlow: { value: CONFIG.coreGlow },
      uSpikes: { value: CONFIG.coreSpikes },
      uAlpha: { value: 0 },
    },
    vertexShader: \`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }\`,
    fragmentShader: \`uniform vec3 uColor; uniform float uGlow, uSpikes, uAlpha; varying vec2 vUv;
void main(){
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float core = pow(max(0.0, 1.0 - r), 3.0);
  float halo = exp(-r * r * 3.0) * 0.7;
  // anamorphic cross flare
  float sx = exp(-abs(p.y) * 90.0) * exp(-abs(p.x) * 1.6);
  float sy = exp(-abs(p.x) * 90.0) * exp(-abs(p.y) * 1.6);
  float spikes = (sx + sy) * uSpikes;
  float i = (core * 2.0 + halo + spikes) * uGlow;
  gl_FragColor = vec4(uColor * i, i * uAlpha);
}\`,
  });

  const coreMesh = new THREE.Mesh(new THREE.PlaneBufferGeometry(1, 1), coreMat);
  coreMesh.scale.setScalar(CONFIG.coreSize * 2.0);

  const group = new THREE.Group();
  group.add(filamentPoints, coreMesh);
  scene.add(group);

  const starN = Math.round(CONFIG.starCount);
  const starPositions = new Float32Array(starN * 3);
  const starSizes = new Float32Array(starN);
  const starSeeds = new Float32Array(starN);
  for (let i = 0; i < starN; i++) {
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const rr = Math.sqrt(1 - u * u);
    const R = 60 + Math.random() * 30;
    starPositions[i * 3] = rr * Math.cos(th) * R;
    starPositions[i * 3 + 1] = rr * Math.sin(th) * R;
    starPositions[i * 3 + 2] = -Math.abs(u * R) - 20;
    starSizes[i] = CONFIG.starSize * (0.5 + Math.random());
    starSeeds[i] = Math.random();
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
  starGeo.setAttribute('size', new THREE.Float32BufferAttribute(starSizes, 1));
  starGeo.setAttribute('seed', new THREE.Float32BufferAttribute(starSeeds, 1));

  const starMat = new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: hexToVec3(CONFIG.starColor) },
      uTwinkle: { value: CONFIG.starTwinkle },
      uRes: { value: new THREE.Vector2(w * dpr, h * dpr) },
    },
    vertexShader: \`attribute float size; attribute float seed; uniform float uTime, uTwinkle; uniform vec2 uRes; varying float vA;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vA = 0.4 + 0.6 * (0.5 + 0.5 * sin(uTime * uTwinkle + seed * 60.0));
  gl_PointSize = max(1.0, size * uRes.y / 900.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}\`,
    fragmentShader: \`uniform vec3 uColor; varying float vA;
void main(){ vec2 p = gl_PointCoord - 0.5; float l = length(p); if (l > 0.5) discard;
  float tex = smoothstep(0.5, 0.0, l); gl_FragColor = vec4(uColor * tex, tex * vA * 0.7); }\`,
  });

  const starPoints = new THREE.Points(starGeo, starMat);
  starPoints.frustumCulled = false;
  starPoints.onBeforeRender = () => {
    starMat.uniforms.uTime.value = performance.now() / 1000;
  };
  scene.add(starPoints);

  const atmoN = Math.round(CONFIG.atmoCount);
  const atmoPositions = new Float32Array(atmoN * 3);
  const atmoSizes = new Float32Array(atmoN);
  const atmoSeeds = new Float32Array(atmoN);
  for (let i = 0; i < atmoN; i++) {
    atmoPositions[i * 3] = 2 * Math.random() - 1;
    atmoPositions[i * 3 + 1] = 2 * Math.random() - 1;
    atmoPositions[i * 3 + 2] = 2 * Math.random() - 1;
    atmoSizes[i] = CONFIG.atmoSize * (0.4 + Math.random());
    atmoSeeds[i] = Math.random();
  }
  const atmoGeo = new THREE.BufferGeometry();
  atmoGeo.setAttribute('position', new THREE.Float32BufferAttribute(atmoPositions, 3));
  atmoGeo.setAttribute('size', new THREE.Float32BufferAttribute(atmoSizes, 1));
  atmoGeo.setAttribute('seed', new THREE.Float32BufferAttribute(atmoSeeds, 1));

  const atmoMat = new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: hexToVec3(CONFIG.atmoColor) },
      uRes: { value: new THREE.Vector2(w * dpr, h * dpr) },
    },
    vertexShader: \`attribute float size; attribute float seed; uniform float uTime; uniform vec2 uRes;
varying float vA;
vec3 warp(vec3 p, float t){ float c=0.9,a=1.9,b=0.02,s=0.05; p*=2.;
  p.x+=c*sin(s*t+a*p.y)+t*b; p.y+=c*cos(s*t+a*p.x); p.y+=c*sin(s*t+a*p.z)+t*b;
  p.z+=c*cos(s*t+a*p.y); p.z+=c*sin(s*t+a*p.x)+t*b; p.x+=c*cos(s*t+a*p.z);
  return cos(p+vec3(1,2,4)); }
void main(){
  vec3 v = position*4.0 + warp(position, uTime)*1.2;
  vec4 mv = modelViewMatrix * vec4(v, 1.0);
  float r = length(v); float farF = 1.0 - smoothstep(5.0, 6.5, r); float nearF = smoothstep(0.0, 0.5, -mv.z);
  vA = farF * nearF;
  gl_PointSize = size * uRes.y / 900.0 / -mv.z; gl_PointSize = max(gl_PointSize, 1.0);
  gl_Position = projectionMatrix * mv;
}\`,
    fragmentShader: \`uniform vec3 uColor; varying float vA;
void main(){ vec2 p = gl_PointCoord - 0.5; float l = length(p); if (l > 0.5) discard;
  float tex = smoothstep(0.5, 0.0, l); gl_FragColor = vec4(uColor * tex, tex * vA * 0.4); }\`,
  });

  const atmoPoints = new THREE.Points(atmoGeo, atmoMat);
  atmoPoints.frustumCulled = false;
  atmoPoints.position.copy(camera.position);
  atmoPoints.onBeforeRender = () => {
    const nowSec = performance.now() / 1000;
    atmoMat.uniforms.uTime.value = nowSec * CONFIG.atmoSpeed * 8.0;
    atmoPoints.position.copy(camera.position);
    atmoPoints.updateMatrixWorld();
    finalPass.uniforms.iTime.value = nowSec;
  };
  scene.add(atmoPoints);

  const target = { x: 0, y: 0 };
  const mouse = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    target.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    target.y = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
  }, { passive: true });

  /* Measure [data-vortex-stage] section centers outside rAF to prevent layout thrashing */
  const stageEls = Array.from(document.querySelectorAll('[data-vortex-stage]'));
  let stageAnchors = [];

  function measureStages() {
    const sy = window.scrollY || document.documentElement.scrollTop || 0;
    const vh = Math.max(1, window.innerHeight);
    const docH = Math.max(vh, document.documentElement.scrollHeight);
    const maxViewportCenter = docH - vh * 0.45;

    stageAnchors = stageEls.map((el, idx) => {
      const key = el.getAttribute('data-vortex-stage') || 'hero';
      const kf = STAGE_KEYFRAMES[key] || STAGE_KEYFRAMES.hero;
      const rect = el.getBoundingClientRect();
      let cy = rect.top + sy + rect.height * 0.5;
      if (idx === 0) cy = vh * 0.5;
      if (idx === stageEls.length - 1) cy = Math.min(cy, maxViewportCenter);
      return { y: cy, kf };
    });

    for (let i = 1; i < stageAnchors.length; i++) {
      if (stageAnchors[i].y <= stageAnchors[i - 1].y + 40) {
        stageAnchors[i].y = stageAnchors[i - 1].y + 40;
      }
    }
  }

  const blendedKf = { ...STAGE_KEYFRAMES.hero };
  const liveState = {
    posX: 0,
    posY: 0,
    camZ: 17,
    rotX: 0,
    rotY: 0,
    curlAmp: 0,
    swirl: CONFIG.swirl,
    spread: CONFIG.spread,
    depth: CONFIG.depth,
    brightMul: 1,
    coreGlow: CONFIG.coreGlow,
    flameAmt: CONFIG.flameAmt,
  };

  function sampleScrollKeyframe(scrollY) {
    if (!stageAnchors.length) return STAGE_KEYFRAMES.hero;
    const vc = scrollY + window.innerHeight * 0.5;
    if (vc <= stageAnchors[0].y) return stageAnchors[0].kf;
    const last = stageAnchors[stageAnchors.length - 1];
    if (vc >= last.y) return last.kf;

    for (let i = 0; i < stageAnchors.length - 1; i++) {
      const a = stageAnchors[i];
      const b = stageAnchors[i + 1];
      if (vc >= a.y && vc <= b.y) {
        const s = smoothstep01(clamp((vc - a.y) / Math.max(1, b.y - a.y), 0, 1));
        blendedKf.posX = Lerp(a.kf.posX, b.kf.posX, s);
        blendedKf.posY = Lerp(a.kf.posY, b.kf.posY, s);
        blendedKf.camZ = Lerp(a.kf.camZ, b.kf.camZ, s);
        blendedKf.rotX = Lerp(a.kf.rotX, b.kf.rotX, s);
        blendedKf.rotY = Lerp(a.kf.rotY, b.kf.rotY, s);
        blendedKf.curlAmp = Lerp(a.kf.curlAmp, b.kf.curlAmp, s);
        blendedKf.swirl = Lerp(a.kf.swirl, b.kf.swirl, s);
        blendedKf.spread = Lerp(a.kf.spread, b.kf.spread, s);
        blendedKf.depth = Lerp(a.kf.depth, b.kf.depth, s);
        blendedKf.brightMul = Lerp(a.kf.brightMul, b.kf.brightMul, s);
        blendedKf.coreGlow = Lerp(a.kf.coreGlow, b.kf.coreGlow, s);
        blendedKf.flameAmt = Lerp(a.kf.flameAmt, b.kf.flameAmt, s);
        return blendedKf;
      }
    }
    return last.kf;
  }

  function onResize() {
    const next = getSize();
    w = next.w;
    h = next.h;
    dpr = getCappedDpr();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    finalComposer.setPixelRatio(dpr);
    finalComposer.setSize(w, h);
    const rx = w * dpr;
    const ry = h * dpr;
    filamentMat.uniforms.uRes.value.set(rx, ry);
    starMat.uniforms.uRes.value.set(rx, ry);
    atmoMat.uniforms.uRes.value.set(rx, ry);
    measureStages();
    if (prefersReduced) renderStaticFrame();
  }
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('load', measureStages, { once: true });
  if ('ResizeObserver' in window) {
    const bodyRo = new ResizeObserver(() => measureStages());
    bodyRo.observe(document.body);
  }
  measureStages();

  const appearStart = performance.now();
  let prevT = appearStart / 1000;
  let spin = 0;
  let lastScrollY = window.scrollY || document.documentElement.scrollTop || 0;
  let scrollSpinVel = 0;
  let rafId = 0;

  function renderStaticFrame() {
    const t = performance.now() / 1000;
    const sy = window.scrollY || document.documentElement.scrollTop || 0;
    const kf = sampleScrollKeyframe(sy);
    const xScale = clamp(((w / Math.max(1, h)) - 0.6) / 0.9, 0.22, 1.0);
    filamentMat.uniforms.iTime.value = t;
    filamentMat.uniforms.uAlpha.value = CONFIG.opacity;
    filamentMat.uniforms.uBright.value = CONFIG.brightness * kf.brightMul;
    filamentMat.uniforms.uCurlAmp.value = kf.curlAmp;
    filamentMat.uniforms.uSwirl.value = kf.swirl;
    filamentMat.uniforms.uSpread.value = kf.spread;
    filamentMat.uniforms.uDepth.value = kf.depth;
    coreMat.uniforms.uAlpha.value = CONFIG.opacity;
    coreMat.uniforms.uGlow.value = kf.coreGlow;
    finalPass.uniforms.uFlameAmt.value = kf.flameAmt;
    group.position.set(kf.posX * xScale, kf.posY, 0);
    group.rotation.set(kf.rotX, kf.rotY, 0.35);
    camera.position.set(0, 0, kf.camZ);
    camera.lookAt(0, 0, 0);
    coreMesh.quaternion.copy(camera.quaternion);
    finalPass.uniforms.uCoreOffset.value.set(
      clamp((group.position.x / Math.max(1, kf.camZ * 0.65)), -0.75, 0.75),
      clamp((group.position.y / Math.max(1, kf.camZ * 0.48)), -0.75, 0.75)
    );
    finalComposer.render();
  }

  function animate() {
    rafId = 0;
    if (document.hidden || prefersReduced) return;
    rafId = requestAnimationFrame(animate);

    const now = performance.now();
    const t = now / 1000;
    const dt = Math.min(0.05, Math.max(0.001, t - prevT));
    prevT = t;

    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const dScroll = scrollY - lastScrollY;
    lastScrollY = scrollY;

    if (dScroll !== 0) {
      scrollSpinVel = clamp(scrollSpinVel + dScroll * 0.0022, -1.75, 1.75);
    }
    scrollSpinVel *= Math.exp(-4.2 * dt);

    const targetKf = sampleScrollKeyframe(scrollY);
    const aspect = w / Math.max(1, h);
    const lateralScale = clamp((aspect - 0.6) / 0.9, 0.22, 1.0);

    liveState.posX = damp(liveState.posX, targetKf.posX * lateralScale, 4.6, dt);
    liveState.posY = damp(liveState.posY, targetKf.posY, 4.6, dt);
    liveState.camZ = damp(liveState.camZ, targetKf.camZ, 4.2, dt);
    liveState.rotX = damp(liveState.rotX, targetKf.rotX, 4.0, dt);
    liveState.rotY = damp(liveState.rotY, targetKf.rotY, 4.0, dt);
    liveState.curlAmp = damp(liveState.curlAmp, targetKf.curlAmp, 3.8, dt);
    liveState.swirl = damp(liveState.swirl, targetKf.swirl, 3.8, dt);
    liveState.spread = damp(liveState.spread, targetKf.spread, 3.8, dt);
    liveState.depth = damp(liveState.depth, targetKf.depth, 3.8, dt);
    liveState.brightMul = damp(liveState.brightMul, targetKf.brightMul, 5.0, dt);
    liveState.coreGlow = damp(liveState.coreGlow, targetKf.coreGlow, 5.0, dt);
    liveState.flameAmt = damp(liveState.flameAmt, targetKf.flameAmt, 4.5, dt);

    mouse.x = damp(mouse.x, target.x, 4.2, dt);
    mouse.y = damp(mouse.y, target.y, 4.2, dt);

    filamentMat.uniforms.iTime.value = t;
    const el = now - appearStart;
    const a = clamp((el - 300) / 1800, 0, 1) * CONFIG.opacity;
    filamentMat.uniforms.uAlpha.value = a;
    filamentMat.uniforms.uBright.value = CONFIG.brightness * liveState.brightMul;
    filamentMat.uniforms.uCurlAmp.value = liveState.curlAmp;
    filamentMat.uniforms.uSwirl.value = liveState.swirl;
    filamentMat.uniforms.uSpread.value = liveState.spread;
    filamentMat.uniforms.uDepth.value = liveState.depth;
    filamentMat.uniforms.uStreamSpeed.value =
      CONFIG.streamSpeed + Math.abs(scrollSpinVel) * 1.9;

    coreMat.uniforms.uAlpha.value = a;
    coreMat.uniforms.uGlow.value = liveState.coreGlow;
    finalPass.uniforms.uFlameAmt.value = liveState.flameAmt;

    spin += dt * (CONFIG.autoSpin + scrollSpinVel);
    group.position.set(liveState.posX, liveState.posY, 0);
    group.rotation.z = spin;
    group.rotation.x = liveState.rotX - mouse.y * CONFIG.tilt;
    group.rotation.y = liveState.rotY + mouse.x * CONFIG.tilt;

    camera.position.x = damp(camera.position.x, mouse.x * CONFIG.parallax, 3.6, dt);
    camera.position.y = damp(camera.position.y, mouse.y * CONFIG.parallax - (scrollY * 0.0004 % 0.6), 3.6, dt);
    camera.position.z = liveState.camZ;
    camera.lookAt(0, 0, 0);

    coreMesh.quaternion.copy(camera.quaternion);
    starPoints.rotation.y = spin * 0.06;
    starPoints.rotation.x = liveState.rotX * 0.14;

    finalPass.uniforms.uCoreOffset.value.set(
      clamp(liveState.posX / Math.max(1, liveState.camZ * 0.65), -0.78, 0.78),
      clamp(liveState.posY / Math.max(1, liveState.camZ * 0.48), -0.78, 0.78)
    );

    finalComposer.render();
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !prefersReduced && !rafId) {
      prevT = performance.now() / 1000;
      lastScrollY = window.scrollY || document.documentElement.scrollTop || 0;
      rafId = requestAnimationFrame(animate);
    }
  });

  if (typeof reducedQuery.addEventListener === 'function') {
    reducedQuery.addEventListener('change', (e) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        renderStaticFrame();
      } else if (!rafId) {
        prevT = performance.now() / 1000;
        rafId = requestAnimationFrame(animate);
      }
    });
  }

  if (prefersReduced) {
    renderStaticFrame();
  } else {
    rafId = requestAnimationFrame(animate);
  }
  }
  </script>`;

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
