import { SITE } from '../data/site-data.mjs';
import { ICONS, waLink } from '../components/layout.mjs';

export function buildNotFoundPage() {
  return {
    pageKey: '404',
    title: 'Page Not Found (404) — EG Tech',
    description: 'The requested page could not be found on EG Tech.',
    canonicalPath: '/404.html',
    noindex: true,
    body: `
      <section class="section" style="min-height:62vh;display:flex;align-items:center;">
        <div class="container">
          <div class="not-found-box">
            <span class="meta-label">Error 404</span>
            <h1>We could not find that page.</h1>
            <p>The URL may have changed or does not exist. Jump back into our core pages below.</p>
            <div class="hero-cta-row">
              <a href="/" class="btn btn-accent">Back to Home ${ICONS.arrowRight}</a>
              <a href="/services/" class="btn btn-secondary">Services &amp; Pricing</a>
              <a href="/work/" class="btn btn-secondary">Sample Builds</a>
              <a href="${waLink("Hi EG Tech! Let's discuss my project.")}" target="_blank" rel="noopener" class="btn btn-whatsapp">${ICONS.whatsapp}<span>WhatsApp</span></a>
              <a href="mailto:${SITE.email}" class="btn btn-secondary">${ICONS.mail}<span>Mail</span></a>
            </div>
          </div>
        </div>
      </section>
    `,
  };
}
