import { DEMOS } from '../data/site-data.mjs';
import {
  ICONS,
  waLink,
  renderBreadcrumbs,
  renderDemoShowcase,
  renderCtaBand,
} from '../components/layout.mjs';

export function buildWorkPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://egtechpk.com/' },
      { '@type': 'ListItem', position: 2, name: 'Sample Builds', item: 'https://egtechpk.com/work/' },
    ],
  };

  const body = `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Sample Builds' }])}
        <div class="subhero-split">
          <div class="subhero-copy">
            <h1>Sample builds &amp; live AI calling / chat sandbox.</h1>
            <p class="hero-lead">
              Switch screens inside each sample build below or test our simulated AI Voice Calling and RAG Chat workflows in the interactive sandbox. Every showcase is honestly labeled as a <strong>Sample Build</strong>.
            </p>
            <div class="jump-pills">
              <a href="#sample-catalogue" class="jump-pill jump-pill-accent">4 Interactive Previews</a>
              <a href="#ai-sandbox" class="jump-pill">Live Voice &amp; Chat Sandbox</a>
            </div>
          </div>

          <aside class="subhero-visual-card subhero-telemetry-card" aria-hidden="true">
            <div class="svc-orb-glow"></div>
            <div class="svc-top">
              <span class="svc-live-badge"><i class="live-dot is-emerald"></i>Interactive Sandbox Ready</span>
              <span class="svc-tag">~620ms Voice Latency</span>
            </div>
            <div class="telemetry-wave-box">
              <div class="telemetry-bars">
                <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
              </div>
              <div class="telemetry-caption">
                <strong>AI Voice + Grounded RAG Pipeline</strong>
                <span>Twilio SIP &rarr; Realtime Speech &rarr; CRM &amp; WhatsApp Sync</span>
              </div>
            </div>
            <div class="telemetry-nodes">
              <div class="t-node"><span>Web &amp; RFQ</span><strong>99/100 Speed</strong></div>
              <div class="t-node"><span>Multi-Branch ERP</span><strong>Role-Gated</strong></div>
              <div class="t-node"><span>Shopify + COD</span><strong>Auto-Verified</strong></div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section id="sample-catalogue" class="section section-surface">
      <div class="container">
        <div class="section-header-split">
          <div>
            <h2>Filter by capability or switch preview screens.</h2>
          </div>
          <p>Use the tabs inside each sample panel to inspect screens, or open <strong>Inspect Architecture &amp; Specs</strong> for the stack blueprint.</p>
        </div>

        <div class="filter-bar" role="group" aria-label="Filter sample solutions">
          <button type="button" class="filter-pill is-active" data-filter="all">All Sample Builds (4)</button>
          <button type="button" class="filter-pill" data-filter="ai">AI Calling &amp; Bots</button>
          <button type="button" class="filter-pill" data-filter="software">Software &amp; ERP</button>
          <button type="button" class="filter-pill" data-filter="shopify">Shopify</button>
          <button type="button" class="filter-pill" data-filter="web">Corporate Web</button>
        </div>

        <div class="case-studies-stack">
          ${DEMOS.map((d, index) => renderDemoShowcase(d, { index })).join('')}
        </div>
      </div>
    </section>

    <section id="ai-sandbox" class="section">
      <div class="container">
        <div class="sandbox-split">
          <div>
            <h2>Test AI Voice Calling &amp; RAG Chat workflows live.</h2>
            <p class="hero-lead" style="margin-top:14px;">
              Switch between our <strong>RAG Chat Agent</strong> and <strong>AI Voice Calling Simulator</strong> to see how automated reception, pricing Q&amp;A, and COD verification work before human handoff.
            </p>
            <ul class="clean-list" style="margin-top:20px;">
              <li>24/7 inbound reception &amp; outbound COD confirmation voice calls</li>
              <li>Grounded strictly in verified pricing sheets, policies &amp; catalogs</li>
              <li>Pushes booked slots, recordings &amp; budgets straight to CRM / WhatsApp</li>
            </ul>

            <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:26px;">
              <a href="/contact/?service=AI%20Voice%20Calling%20%26%20Agents" class="btn btn-accent">
                <span>Build AI Agent for My Business</span>
                ${ICONS.arrowRight}
              </a>
              <a href="${waLink('Hi EG Tech! I tested the AI Voice & Chat Sandbox and want a similar system.')}" target="_blank" rel="noopener" class="btn btn-whatsapp">
                ${ICONS.whatsapp}
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div class="sandbox-console" data-sandbox-shell>
            <div class="sandbox-console-head">
              <div>
                <strong>EG AI Studio · Interactive Sandbox</strong>
                <span>Sample Build · Chat &amp; Voice Flows</span>
              </div>
              <div class="screen-tabs" role="tablist" aria-label="Sandbox mode">
                <button type="button" role="tab" class="screen-tab is-active" aria-selected="true" data-sandbox-mode="chat">Chat Agent</button>
                <button type="button" role="tab" class="screen-tab" aria-selected="false" data-sandbox-mode="voice">Voice Caller</button>
              </div>
            </div>

            <div data-sandbox-pane="chat">
              <div class="sandbox-log" data-ai-log>
                <div class="chat-msg chat-bot">
                  Hello! Ask me about AI calling setups, starting rates in your currency, Shopify COD automation, or custom ERP builds.
                </div>
              </div>

              <div class="sandbox-prompts">
                <button type="button" class="sandbox-chip" data-ai-prompt="voice">How does AI calling work?</button>
                <button type="button" class="sandbox-chip" data-ai-prompt="pricing">Compare pricing across services</button>
                <button type="button" class="sandbox-chip" data-ai-prompt="shopify">Shopify + COD confirmation?</button>
                <button type="button" class="sandbox-chip" data-ai-prompt="handoff">Talk to Co-Founders</button>
              </div>

              <form class="sandbox-input-form" data-ai-form>
                <input type="text" placeholder="Ask about AI calling, ERP, Shopify, or NDAs..." data-ai-input autocomplete="off" />
                <button type="submit" class="btn btn-accent btn-sm">Send ${ICONS.arrowRight}</button>
              </form>
            </div>

            <div data-sandbox-pane="voice" hidden>
              <div class="voice-sim-embedded" data-voice-sim>
                <div class="vsc-scenarios" style="padding:14px 18px 0;" role="tablist" aria-label="Choose AI voice call flow">
                  <button type="button" role="tab" class="vsc-tab is-active" aria-selected="true" data-voice-scenario="clinic">Clinic Booking</button>
                  <button type="button" role="tab" class="vsc-tab" aria-selected="false" data-voice-scenario="cod">COD Order Verify</button>
                  <button type="button" role="tab" class="vsc-tab" aria-selected="false" data-voice-scenario="realestate">Lead Qualification</button>
                </div>

                <div class="vsc-call-stage" style="margin:12px 18px;">
                  <div class="vsc-wave" data-voice-wave aria-hidden="true">
                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                  </div>
                  <div class="vsc-call-meta">
                    <strong data-voice-title>Inbound Receptionist · Dental Care</strong>
                    <span data-voice-latency>~680ms realtime latency · EN / UR</span>
                  </div>
                  <div class="vsc-controls">
                    <button type="button" class="vsc-mute-btn" data-voice-mute aria-label="Mute or unmute call audio" aria-pressed="false" title="Toggle voice audio">
                      ${ICONS.volumeOn}
                    </button>
                    <button type="button" class="btn btn-accent btn-sm vsc-play-btn" data-voice-play>Play Call Demo</button>
                  </div>
                </div>

                <div class="vsc-transcript" style="margin:0 18px;" data-voice-log></div>

                <div class="vsc-crm-bar" style="margin:12px 18px 16px;">
                  <span>CRM Outcome:</span>
                  <strong data-voice-outcome>Booked Thu 4:00 PM · WhatsApp Confirmation Sent</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${renderCtaBand()}
  `;

  return {
    pageKey: 'work',
    title: 'Sample Builds & AI Calling Sandbox — EG Tech',
    description:
      'Explore EG Tech sample AI voice calling workflows, RAG WhatsApp bots, multi-branch ERPs, and high-converting Shopify storefronts.',
    canonicalPath: '/work/',
    schemas: [breadcrumbSchema],
    body,
  };
}
