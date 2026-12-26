import { SITE } from '../data/site-data.mjs';
import { renderBreadcrumbs } from '../components/layout.mjs';

export function buildPrivacyPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://egtechpk.com/' },
      { '@type': 'ListItem', position: 2, name: 'Privacy & NDA', item: 'https://egtechpk.com/privacy-policy/' },
    ],
  };

  const body = `
    <section class="page-hero">
      <div class="container">
        ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Privacy & NDA' }])}
        <h1>Privacy Policy &amp; NDA Standards</h1>
        <p class="hero-lead">Effective Date: ${SITE.effectiveDate} &middot; ${SITE.name}</p>
      </div>
    </section>

    <section class="section section-surface">
      <div class="container">
        <div class="legal-prose-card">
          <div class="legal-block">
            <h2>1. Information We Collect</h2>
            <p>
              When you submit an inquiry via our Contact form or reach us via Mail (${SITE.email} / ${SITE.coFounder.email}) or WhatsApp, we collect only the name, email address, company name, and project brief details you voluntarily provide to evaluate and deliver your project.
            </p>
          </div>

          <div class="legal-block">
            <h2>2. How We Use Inquiry Information</h2>
            <p>
              Your information is used strictly to communicate about project scoping, architecture proposals, technical delivery, and post-launch support. We never sell, rent, or distribute client contact records or business briefs to third parties.
            </p>
          </div>

          <div class="legal-block">
            <h2>3. Confidentiality &amp; Mutual NDAs</h2>
            <p>
              All proprietary business workflows, software specifications, credentials, and datasets shared during discovery or production remain strictly confidential. Upon request, EG Tech executes a mutual Non-Disclosure Agreement (NDA) prior to reviewing sensitive materials.
            </p>
          </div>

          <div class="legal-block">
            <h2>4. Client Code &amp; IP Ownership</h2>
            <p>
              Upon milestone completion and settlement, all custom source code, Figma design files, and deployment configurations commissioned for your business belong 100% to you.
            </p>
          </div>

          <div class="legal-block">
            <h2>5. Contact &amp; Data Removal Requests</h2>
            <p>
              To update or request deletion of inquiry records, email <a href="mailto:${SITE.email}" class="inline-link">${SITE.email}</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  `;

  return {
    pageKey: 'privacy',
    title: 'Privacy Policy & NDA Standards — EG Tech',
    description:
      'EG Tech privacy policy, client confidentiality commitments, mutual NDA readiness, and full source-code IP ownership terms.',
    canonicalPath: '/privacy-policy/',
    schemas: [breadcrumbSchema],
    body,
  };
}
