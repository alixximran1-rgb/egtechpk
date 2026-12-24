(function () {
  const WHATSAPP_NUM = '923396201181';
  const SITE_EMAIL = 'hello@egtechpk.com';
  const metaBase = document.querySelector('meta[name="eg-base"]');
  const BASE_PREFIX =
    (metaBase && metaBase.getAttribute('content')) ||
    (window.location.pathname.indexOf('/egtechpk/') === 0 ? '/egtechpk/' : './');
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer =
    window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  /* ---------- Country & Currency Engine ---------- */
  const CURRENCIES = window.__CURRENCIES__ || {};
  let currentCountry = 'usa';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getSavedCountry() {
    try {
      const param = new URLSearchParams(window.location.search).get('country');
      if (param && CURRENCIES[param.toLowerCase()]) return param.toLowerCase();
      const stored = localStorage.getItem('egtech_country');
      if (stored && CURRENCIES[stored]) return stored;
    } catch (_) {}
    return 'usa';
  }

  function triggerPricePulse(el) {
    if (!el || prefersReducedMotion) return;
    el.classList.remove('price-pulse');
    void el.offsetWidth;
    el.classList.add('price-pulse');
  }

  function applyCurrency(countryKey, persist = true) {
    const cfg = CURRENCIES[countryKey] || CURRENCIES.usa;
    if (!cfg) return;
    currentCountry = cfg.key;

    if (persist) {
      try {
        localStorage.setItem('egtech_country', cfg.key);
      } catch (_) {}
    }

    const currentDisplay = document.querySelector('[data-country-current]');
    if (currentDisplay) {
      currentDisplay.innerHTML = `${cfg.flagSvg}<span>${escapeHtml(cfg.country)} · ${escapeHtml(cfg.code)}</span>`;
    }

    document.querySelectorAll('[data-set-country]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-set-country') === cfg.key);
    });

    document.querySelectorAll('[data-price-key]').forEach((el) => {
      const pKey = el.getAttribute('data-price-key');
      if (pKey && cfg.prices && cfg.prices[pKey]) {
        el.textContent = cfg.prices[pKey];
        if (persist) triggerPricePulse(el);
      }
    });

    document.documentElement.removeAttribute('data-pending-currency');
    document.dispatchEvent(new CustomEvent('egtech:currencychange', { detail: cfg }));
  }

  const countrySwitcher = document.querySelector('[data-country-switcher]');
  const countryToggle = document.querySelector('[data-country-toggle]');
  const countryMenu = document.querySelector('[data-country-menu]');
  const contactSwitcher = document.querySelector('[data-contact-switcher]');
  const contactToggle = document.querySelector('[data-contact-toggle]');
  const contactMenu = document.querySelector('[data-contact-menu]');

  function closeCountryMenu() {
    if (countryMenu && countryToggle && countryMenu.classList.contains('is-open')) {
      countryMenu.classList.remove('is-open');
      countryToggle.setAttribute('aria-expanded', 'false');
    }
  }

  function closeContactMenu() {
    if (contactMenu && contactToggle && contactMenu.classList.contains('is-open')) {
      contactMenu.classList.remove('is-open');
      contactToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (countrySwitcher && countryToggle && countryMenu) {
    countryToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      closeContactMenu();
      const open = countryMenu.classList.toggle('is-open');
      countryToggle.setAttribute('aria-expanded', String(open));
    });
  }

  if (contactSwitcher && contactToggle && contactMenu) {
    contactToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      closeCountryMenu();
      const open = contactMenu.classList.toggle('is-open');
      contactToggle.setAttribute('aria-expanded', String(open));
    });
    contactMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeContactMenu());
    });
  }

  document.addEventListener('click', (e) => {
    if (countrySwitcher && !countrySwitcher.contains(e.target)) {
      closeCountryMenu();
    }
    if (contactSwitcher && !contactSwitcher.contains(e.target)) {
      closeContactMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCountryMenu();
      closeContactMenu();
    }
  });

  document.querySelectorAll('[data-set-country]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-set-country');
      applyCurrency(code, true);
      if (countryMenu && countryToggle) {
        countryMenu.classList.remove('is-open');
        countryToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ---------- Mobile Menu ---------- */
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Scroll Progress & Header Elevation ---------- */
  const masthead = document.querySelector('[data-masthead]') || document.querySelector('.site-masthead');
  const progressBar = document.querySelector('[data-scroll-progress]');

  function syncScrollChrome() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    if (masthead) {
      masthead.classList.toggle('is-scrolled', scrollTop > 18);
    }
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }
  }
  window.addEventListener('scroll', syncScrollChrome, { passive: true });
  window.addEventListener('resize', syncScrollChrome, { passive: true });
  syncScrollChrome();

  /* ---------- Hero Pointer Spotlight ---------- */
  document.querySelectorAll('.hero-minimal, .hero-canvas, .hero-editorial, .page-hero').forEach((heroEl) => {
    if (!finePointer || prefersReducedMotion) return;
    let heroRaf = 0;
    let hx = 50;
    let hy = 24;
    heroEl.addEventListener('pointermove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      hx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      hy = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      if (!heroRaf) {
        heroRaf = requestAnimationFrame(() => {
          heroEl.style.setProperty('--mx', hx.toFixed(2) + '%');
          heroEl.style.setProperty('--my', hy.toFixed(2) + '%');
          heroRaf = 0;
        });
      }
    });
  });

  /* ---------- Subtle 3D Card Tilt & Specular Sheen ---------- */
  if (finePointer && !prefersReducedMotion) {
    const tiltTargets = document.querySelectorAll(
      '.hero-demo-card, .voice-sim-card, .offer-card, .cofounder-item, .sandbox-console, .workbench-card, .configurator-ledger, .showcase-card, .case-preview-pane, .studio-pulse-card, .bento-card'
    );
    tiltTargets.forEach((card) => {
      let rafId = 0;
      let rx = 0;
      let ry = 0;
      let gx = 50;
      let gy = 20;

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / Math.max(1, rect.width);
        const py = (e.clientY - rect.top) / Math.max(1, rect.height);
        ry = (px - 0.5) * 8.5;
        rx = (0.5 - py) * 7.2;
        gx = px * 100;
        gy = py * 100;
        if (!rafId) {
          rafId = requestAnimationFrame(() => {
            card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
            card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
            card.style.setProperty('--gx', gx.toFixed(1) + '%');
            card.style.setProperty('--gy', gy.toFixed(1) + '%');
            rafId = 0;
          });
        }
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });

    /* ---------- Magnetic Buttons & Click Ripples ---------- */
    document.querySelectorAll('.btn-accent, .btn-white').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const mx = (e.clientX - r.left - r.width / 2) * 0.26;
        const my = (e.clientY - r.top - r.height / 2) * 0.26;
        btn.style.setProperty('--mag-x', mx.toFixed(2) + 'px');
        btn.style.setProperty('--mag-y', my.toFixed(2) + 'px');
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      });
    });
  }

  if (!prefersReducedMotion) {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
      ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

  /* ---------- Safe Scroll Reveals & Number Count-Up ---------- */
  const fxTargets = document.querySelectorAll(
    '.offer-card, .navy-quote-card, .cofounder-item, .sprint-tab, .spc-region, .policy-card, .faq-row, .studio-stage, .bento-card, .case-study-row, .founder-spread, .sprint-scrubber, .payment-explorer, .milestone-explorer, .service-ledger-row, .showcase-card, .principle-cell, .process-step, .editorial-quote, .pillar-row, .retainer-card, .bundle-card, .rail-card, .milestone-card, .other-service-card, .service-deep-card'
  );
  if (fxTargets.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('fx-ready');
    const pendingFx = new Set();
    fxTargets.forEach((el, idx) => {
      el.classList.add('fx-item');
      el.style.setProperty('--stagger', ((idx % 4) * 55) + 'ms');
      pendingFx.add(el);
    });

    const markVisible = (el) => {
      el.classList.add('is-in');
      pendingFx.delete(el);
    };

    const fxObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            fxObserver.unobserve(entry.target);
          }
        });
        if (pendingFx.size === 0) window.removeEventListener('scroll', onScrollCheck);
      },
      { threshold: 0.02, rootMargin: '80px 0px 80px 0px' }
    );

    let scrollCheckRaf = 0;
    function onScrollCheck() {
      if (scrollCheckRaf || pendingFx.size === 0) return;
      scrollCheckRaf = requestAnimationFrame(() => {
        scrollCheckRaf = 0;
        const limit = window.innerHeight + 80;
        pendingFx.forEach((el) => {
          if (el.getBoundingClientRect().top < limit) {
            markVisible(el);
            fxObserver.unobserve(el);
          }
        });
        if (pendingFx.size === 0) window.removeEventListener('scroll', onScrollCheck);
      });
    }

    fxTargets.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight + 60) {
        markVisible(el);
      } else {
        fxObserver.observe(el);
      }
    });

    if (pendingFx.size > 0) {
      window.addEventListener('scroll', onScrollCheck, { passive: true });
    }
  }

  function animateNumericValue(el) {
    if (!el || el.dataset.counted || prefersReducedMotion) return;
    const raw = el.textContent.trim();
    if (/^[<>]/.test(raw)) return;
    const match = raw.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    if (!Number.isFinite(target) || target === 0) return;

    el.dataset.counted = '1';
    const decimals = (numStr.split('.')[1] || '').length;
    const floorStart = target >= 10 ? target * 0.72 : 0;
    const start = performance.now();
    const duration = 380;

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = floorStart + (target - floorStart) * eased;
      el.textContent = prefix + (decimals ? current.toFixed(decimals) : Math.round(current)) + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    }
    requestAnimationFrame(tick);
  }

  const countTargets = document.querySelectorAll('.bento-stat [data-count], .navy-stats-row strong, .proof-metric strong, .window-kpi .wk-val');
  if (countTargets.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateNumericValue(entry.target);
            countObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    countTargets.forEach((el) => countObs.observe(el));
  }

  /* ---------- Unified Interactive Tab Switcher (Stage, Playbook, Sprint, Payments, Screens) ---------- */
  function initTabGroup(rootEl, tabAttr, panelAttr, onSwitch) {
    if (!rootEl) return;
    const tabs = rootEl.querySelectorAll(`[${tabAttr}]`);
    const panels = rootEl.querySelectorAll(`[${panelAttr}]`);
    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute(tabAttr);
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          const show = p.getAttribute(panelAttr) === target;
          p.hidden = !show;
          if (show && typeof onSwitch === 'function') {
            onSwitch(p, target);
          }
        });
      });
    });
  }

  const voiceControllers = new Set();

  function stopAllVoiceSims(exceptRoot) {
    voiceControllers.forEach((ctrl) => {
      if (ctrl.root !== exceptRoot) ctrl.stop(false);
    });
  }

  initTabGroup(document.querySelector('[data-hero-demo]'), 'data-hero-mode', 'data-hero-pane', (panel, target) => {
    const sim = panel.querySelector('[data-voice-sim]');
    if (target === 'ai' && sim && sim._voiceCtrl) {
      stopAllVoiceSims(sim);
      sim._voiceCtrl.start();
    } else {
      stopAllVoiceSims(null);
    }
  });
  initTabGroup(document.querySelector('[data-hero-pane="web"]'), 'data-web-sample', 'data-web-panel');
  initTabGroup(document.querySelector('[data-hero-stage]'), 'data-stage-tab', 'data-stage-panel');
  initTabGroup(document.querySelector('[data-playbook-wrap]'), 'data-playbook-tab', 'data-playbook-panel');
  initTabGroup(document.querySelector('[data-sprint-scrubber]'), 'data-sprint-tab', 'data-sprint-panel');
  initTabGroup(document.querySelector('[data-rail-explorer]'), 'data-rail-tab', 'data-rail-panel');
  initTabGroup(document.querySelector('[data-milestone-explorer]'), 'data-milestone-tab', 'data-milestone-panel');

  document.querySelectorAll('[data-screen-switcher]').forEach((sw) => {
    initTabGroup(sw, 'data-screen-tab', 'data-screen-panel', (panel) => {
      panel.querySelectorAll('.window-kpi .wk-val').forEach((valEl) => {
        delete valEl.dataset.counted;
        animateNumericValue(valEl);
      });
    });
  });

  /* ---------- Live Lahore Studio Timezone Clock ---------- */
  function updateLahoreClocks() {
    const els = document.querySelectorAll('[data-lahore-clock]');
    if (!els.length) return;
    let timeText = 'PKT (UTC+5)';
    try {
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Karachi',
        weekday: 'short',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
      timeText = fmt.format(new Date()) + ' PKT';
    } catch (_) {}

    els.forEach((el) => {
      if (el.classList.contains('footer-time')) {
        el.innerHTML = 'Lahore &middot; ' + escapeHtml(timeText) + ' &middot; Direct reply under 4 hours';
      } else {
        el.textContent = timeText;
      }
    });
  }
  updateLahoreClocks();
  setInterval(updateLahoreClocks, 30000);

  /* ---------- Hero Service Preview Workbench ---------- */
  const wbTabs = document.querySelectorAll('[data-wb-tab]');
  const wbPanels = document.querySelectorAll('[data-wb-panel]');
  wbTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-wb-tab');
      wbTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      wbPanels.forEach((p) => {
        p.hidden = p.getAttribute('data-wb-panel') !== target;
      });
    });
  });

  /* ---------- Smooth CSS-Grid FAQ Accordion ---------- */
  document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('[data-faq-item]');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (row) row.classList.toggle('is-open', !expanded);
    });
  });

  /* ---------- Sample Build Filter ---------- */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const showcaseCards = document.querySelectorAll('[data-category]');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      showcaseCards.forEach((card) => {
        const match = cat === 'all' || card.getAttribute('data-category') === cat;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-in');
          card.classList.remove('is-entering');
          void card.offsetWidth;
          card.classList.add('is-entering');
        }
      });
    });
  });

  /* ---------- Sample Details Modal ---------- */
  const modal = document.querySelector('[data-demo-modal]');
  const modalTitle = document.querySelector('[data-modal-title]');
  const modalBadge = document.querySelector('[data-modal-badge]');
  const modalBody = document.querySelector('[data-modal-body]');
  const modalCloseBtns = document.querySelectorAll('[data-modal-close]');

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (modal && window.__DEMO_DATA__) {
    document.querySelectorAll('[data-open-demo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-demo');
        const item = window.__DEMO_DATA__.find((d) => d.id === id);
        if (!item) return;

        modalBadge.textContent = item.categoryLabel;
        modalTitle.textContent = item.title;
        modalBody.innerHTML = `
          <p style="margin-bottom:14px;">${escapeHtml(item.summary)}</p>
          <div class="modal-tab-bar" role="tablist">
            <button type="button" class="modal-tab-btn is-active" data-mtab="preview">UI Preview</button>
            <button type="button" class="modal-tab-btn" data-mtab="architecture">How It&apos;s Built</button>
          </div>

          <div data-mpanel="preview">
            <div class="showcase-window" style="border:1px solid var(--line);border-radius:var(--radius-sm);margin-bottom:16px;">
              <div class="window-chrome">
                <span class="window-url">${escapeHtml(item.preview.url)}</span>
                <span class="window-tag">${escapeHtml(item.code || 'Sample')}</span>
              </div>
              <div class="window-body">
                <div class="window-kpis">
                  ${item.preview.kpis
                    .map(
                      (k) => `
                    <div class="window-kpi">
                      <span class="wk-label">${escapeHtml(k.label)}</span>
                      <strong class="wk-val">${escapeHtml(k.val)}</strong>
                      <span class="wk-delta">${escapeHtml(k.delta)}</span>
                    </div>`
                    )
                    .join('')}
                </div>
                <div class="window-rows">
                  ${item.preview.rows
                    .map(
                      (r) => `
                    <div class="window-row">
                      <div><strong>${escapeHtml(r.col1)}</strong><span>${escapeHtml(r.col2)}</span></div>
                      <span class="row-status">${escapeHtml(r.status)}</span>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>
            </div>
          </div>

          <div data-mpanel="architecture" hidden>
            ${
              item.architecture
                ? `<div class="arch-layer-list">
                    ${item.architecture.layers
                      .map(
                        (l) => `
                      <div class="arch-layer-row">
                        <strong>${escapeHtml(l.name)}</strong>
                        <span>${escapeHtml(l.detail)}</span>
                      </div>`
                      )
                      .join('')}
                  </div>`
                : ''
            }
            <h4 style="font-size:14.5px;margin-bottom:8px;">Included Features &amp; Setup</h4>
            <ul class="clean-list" style="margin-bottom:16px;">
              ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid var(--line);">
            <span style="font-size:13px;color:var(--muted);">Typical Timeline: <strong style="color:var(--ink);">${escapeHtml(item.timeline.replace(/\s+typical build/i, ''))}</strong></span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="btn btn-accent btn-sm" href="${BASE_PREFIX}contact/?service=${encodeURIComponent(item.categoryLabel)}">Request Similar Build</a>
              <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent('Hi EG Tech! I viewed the ' + item.title + ' sample build and want to discuss a similar project.')}">Discuss on WhatsApp</a>
            </div>
          </div>
        `;

        const mTabs = modalBody.querySelectorAll('[data-mtab]');
        const mPanels = modalBody.querySelectorAll('[data-mpanel]');
        mTabs.forEach((mt) => {
          mt.addEventListener('click', () => {
            const target = mt.getAttribute('data-mtab');
            mTabs.forEach((x) => x.classList.toggle('is-active', x === mt));
            mPanels.forEach((p) => {
              p.hidden = p.getAttribute('data-mpanel') !== target;
            });
          });
        });

        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    modalCloseBtns.forEach((b) => b.addEventListener('click', closeModal));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  /* ---------- Instant Project Cost & Timeline Configurator ---------- */
  const estimatorEl = document.querySelector('[data-cost-estimator]');
  const EST_CFG = window.__ESTIMATOR__;
  if (estimatorEl && EST_CFG && EST_CFG.services) {
    const estServiceBtns = estimatorEl.querySelectorAll('[data-est-service]');
    const estTierBtns = estimatorEl.querySelectorAll('[data-est-tier]');
    const estAddonBtns = estimatorEl.querySelectorAll('[data-est-addon]');
    const totalEl = estimatorEl.querySelector('[data-est-total]');
    const marketEl = estimatorEl.querySelector('[data-est-market]');
    const savingsEl = estimatorEl.querySelector('[data-est-savings]');
    const noteEl = estimatorEl.querySelector('[data-est-note]');
    const timelineEl = estimatorEl.querySelector('[data-est-timeline]');
    const milestonesEl = estimatorEl.querySelector('[data-est-milestones]');
    const contactLinkEl = estimatorEl.querySelector('[data-est-contact-link]');
    const waLinkEl = estimatorEl.querySelector('[data-est-wa-link]');

    let activeServiceId = EST_CFG.services[0].id;
    let activeTierKey = EST_CFG.tiers[0].key;
    const activeAddons = new Set();
    let estInitialized = false;

    function formatMoney(usdAmount, countryCfg) {
      const rate = (countryCfg && countryCfg.fxRate) || 1;
      const step = (countryCfg && countryCfg.roundStep) || 5;
      const raw = usdAmount * rate;
      const rounded = Math.max(step, Math.round(raw / step) * step);
      const sep = countryCfg && countryCfg.code === 'PKR' ? ' ' : '';
      return (countryCfg ? countryCfg.symbol : '$') + sep + rounded.toLocaleString('en-US');
    }

    function updateEstimator() {
      const cfg = CURRENCIES[currentCountry] || CURRENCIES.usa;
      const svc = EST_CFG.services.find((s) => s.id === activeServiceId) || EST_CFG.services[0];
      const tier = EST_CFG.tiers.find((t) => t.key === activeTierKey) || EST_CFG.tiers[0];
      const chosenAddons = EST_CFG.addons.filter((a) => activeAddons.has(a.key));

      const addonUsd = chosenAddons.reduce((sum, a) => sum + a.usd, 0);
      const addonMarketUsd = chosenAddons.reduce((sum, a) => sum + a.marketUsd, 0);
      const addonWeeks = chosenAddons.reduce((sum, a) => sum + a.weekAdd, 0);

      let totalLabel;
      let marketLabel;
      const estUsd = Math.round(svc.numericPrice * tier.multiplier + addonUsd);
      const estMarketUsd = Math.round(svc.marketUsd * tier.multiplier + addonMarketUsd);

      if (tier.key === 'launch' && chosenAddons.length === 0 && cfg.prices && cfg.prices[svc.id + '_start']) {
        totalLabel = cfg.prices[svc.id + '_start'].replace(/^From\s+/i, '');
        marketLabel = cfg.prices[svc.id + '_market'].replace(/\+$/, '');
      } else {
        totalLabel = formatMoney(estUsd, cfg);
        marketLabel = formatMoney(estMarketUsd, cfg);
      }

      const savePct = Math.max(30, Math.round((1 - estUsd / estMarketUsd) * 100));
      const baseNums = svc.timeline.match(/\d+/g) || ['1', '3'];
      const isDays = /day/i.test(svc.timeline);
      let minUnit = Number(baseNums[0]);
      let maxUnit = Number(baseNums[1] || baseNums[0]);
      if (isDays) {
        const extraDays = Math.max(0, (tier.weekAdd + addonWeeks) * 5);
        minUnit = Math.max(3, minUnit + Math.floor(extraDays / 2));
        maxUnit = Math.max(minUnit + 2, maxUnit + extraDays);
      } else {
        minUnit = Math.max(1, minUnit + Math.max(0, Math.floor((tier.weekAdd + addonWeeks) / 2)));
        maxUnit = Math.max(minUnit + 1, maxUnit + tier.weekAdd + addonWeeks);
      }
      const timelineStr = minUnit + '–' + maxUnit + (isDays ? ' days' : ' weeks');
      const milestoneStr = estUsd >= 800 ? '40% / 30% / 30%' : '50% Upfront / 50% Staging';

      if (totalEl) {
        totalEl.textContent = totalLabel;
        if (estInitialized) triggerPricePulse(totalEl);
      }
      if (marketEl) marketEl.textContent = marketLabel;
      if (savingsEl) savingsEl.textContent = 'Save ' + savePct + '% vs Agency';
      if (noteEl) {
        noteEl.textContent = svc.shortName + ' · ' + tier.label + (chosenAddons.length ? ' + ' + chosenAddons.length + ' Add-on(s)' : '');
      }
      if (timelineEl) timelineEl.textContent = timelineStr;
      if (milestonesEl) milestonesEl.textContent = milestoneStr;

      const addonNames = chosenAddons.map((a) => a.label).join(', ');
      const scopeBrief =
        'Scope Estimate: ' +
        svc.name +
        ' (' +
        tier.label +
        ')' +
        (addonNames ? ' + Add-ons: ' + addonNames : '') +
        ' | Estimated ' +
        totalLabel +
        ' (' +
        timelineStr +
        ', ' +
        cfg.code +
        ')';

      if (contactLinkEl) {
        contactLinkEl.href =
          BASE_PREFIX +
          'contact/?service=' +
          encodeURIComponent(svc.name) +
          '&budget=' +
          encodeURIComponent(totalLabel) +
          '&brief=' +
          encodeURIComponent(scopeBrief);
      }
      if (waLinkEl) {
        waLinkEl.href =
          'https://wa.me/' +
          WHATSAPP_NUM +
          '?text=' +
          encodeURIComponent('Hi EG Tech! ' + scopeBrief + '. Can we review exact deliverables?');
      }
      estInitialized = true;
    }

    function selectService(id) {
      activeServiceId = id;
      estServiceBtns.forEach((b) => b.classList.toggle('is-selected', b.getAttribute('data-est-service') === id));
      updateEstimator();
    }

    estServiceBtns.forEach((btn) => {
      btn.addEventListener('click', () => selectService(btn.getAttribute('data-est-service')));
    });
    estTierBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTierKey = btn.getAttribute('data-est-tier');
        estTierBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
        updateEstimator();
      });
    });
    estAddonBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-est-addon');
        if (activeAddons.has(key)) {
          activeAddons.delete(key);
          btn.classList.remove('is-selected');
        } else {
          activeAddons.add(key);
          btn.classList.add('is-selected');
        }
        updateEstimator();
      });
    });

    document.querySelectorAll('[data-jump-service]').forEach((link) => {
      link.addEventListener('click', () => {
        const svcId = link.getAttribute('data-jump-service');
        if (svcId) selectService(svcId);
      });
    });

    document.addEventListener('egtech:currencychange', updateEstimator);
    updateEstimator();
  }

  applyCurrency(getSavedCountry(), false);

  /* ---------- Interactive Sandbox (/work/#ai-sandbox + AI Voice Simulator) ---------- */
  initTabGroup(document.querySelector('[data-sandbox-shell]'), 'data-sandbox-mode', 'data-sandbox-pane', (panel, target) => {
    const sim = panel.querySelector('[data-voice-sim]');
    if (target === 'voice' && sim && sim._voiceCtrl) {
      stopAllVoiceSims(sim);
      sim._voiceCtrl.start();
    } else {
      stopAllVoiceSims(null);
    }
  });

  const VOICE_SCENARIOS = {
    clinic: {
      title: 'Clinic Appointment Receptionist',
      latency: 'Answers calls 24/7 in English & Urdu',
      outcome: 'Appointment Confirmed · WhatsApp Reminder Sent',
      turns: [
        {
          role: 'ai',
          speaker: 'AI Receptionist',
          text: 'Hello, thanks for calling City Care Clinic! Would you like to book an appointment or check doctor timings?',
        },
        {
          role: 'caller',
          speaker: 'Customer',
          text: 'Hi, I need a consultation tomorrow afternoon if Dr. Sara is available.',
        },
        {
          role: 'ai',
          speaker: 'AI Receptionist',
          text: 'Dr. Sara has openings tomorrow at 4:00 PM or 5:30 PM. Shall I book 4:00 PM and send confirmation to your WhatsApp?',
        },
        {
          role: 'caller',
          speaker: 'Customer',
          text: 'Yes, 4:00 PM works great. Thank you!',
        },
      ],
    },
    followup: {
      title: 'Instant Website Lead Callback',
      latency: 'Calls form leads within 10 seconds automatically',
      outcome: 'Call Scheduled · Discovery Brief Saved to CRM',
      turns: [
        {
          role: 'ai',
          speaker: 'AI Callback Caller',
          text: 'Hi Ahmed, this is EG Tech following up on the website quote form you just submitted. Is now a good minute?',
        },
        {
          role: 'caller',
          speaker: 'Lead',
          text: 'Yes! Looking to launch a new service website next month.',
        },
        {
          role: 'ai',
          speaker: 'AI Callback Caller',
          text: 'Great — I have reserved tomorrow at 3:00 PM with our co-founder team and sent the confirmation link to your WhatsApp.',
        },
      ],
    },
    cod: {
      title: 'Cash-on-Delivery Confirmation Call',
      latency: 'Calls automatically before courier dispatch',
      outcome: 'Order #8492 Verified · Cleared to Ship',
      turns: [
        {
          role: 'ai',
          speaker: 'AI Order Caller',
          text: 'Assalam-o-Alaikum, this is an automated confirmation call from Aether Store for your order #8492 of Rs 6,450.',
        },
        {
          role: 'caller',
          speaker: 'Buyer',
          text: 'Yes, that is my order. Please deliver it to DHA Phase 5 Lahore.',
        },
        {
          role: 'ai',
          speaker: 'AI Order Caller',
          text: 'Confirmed for DHA Phase 5. Delivery is scheduled for tomorrow afternoon and we sent your tracking link on WhatsApp.',
        },
      ],
    },
    realestate: {
      title: 'Sales Lead Qualifier & Call Transfer',
      latency: 'Qualifies buyer budget & transfers warm calls',
      outcome: 'Serious Buyer Tagged · Connected to Sales Advisor',
      turns: [
        {
          role: 'ai',
          speaker: 'AI Sales Desk',
          text: 'Thanks for calling! Are you looking for a home to live in or an investment property?',
        },
        {
          role: 'caller',
          speaker: 'Caller',
          text: 'An investment property in Gulberg or DHA with rental income.',
        },
        {
          role: 'ai',
          speaker: 'AI Sales Desk',
          text: 'Perfect, I have noted your preference and am connecting you directly with our senior property advisor now.',
        },
      ],
    },
  };

  const VOLUME_ON_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  const VOLUME_OFF_SVG =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

  let sharedAudioCtx = null;
  let activeUtterance = null;

  function ensureAudioCtx() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume().catch(() => {});
      return sharedAudioCtx;
    } catch (_) {
      return null;
    }
  }

  function playStudioTone(kind) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const playBeep = (startOffset, freqA, freqB, dur, peak) => {
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now + startOffset);
        g.gain.exponentialRampToValueAtTime(peak, now + startOffset + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);
        g.connect(ctx.destination);

        [freqA, freqB].forEach((f) => {
          if (!f) return;
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + startOffset);
          osc.connect(g);
          osc.start(now + startOffset);
          osc.stop(now + startOffset + dur + 0.02);
        });
      };

      if (kind === 'connect') {
        playBeep(0, 440, 554.37, 0.14, 0.032);
        playBeep(0.16, 587.33, 880, 0.18, 0.036);
      } else if (kind === 'complete') {
        playBeep(0, 659.25, 0, 0.1, 0.025);
        playBeep(0.11, 880, 0, 0.15, 0.028);
      }
    } catch (_) {}
  }

  function pickVoice(role) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const enVoices = voices.filter((v) => /^en/i.test(v.lang || ''));
    const pool = enVoices.length ? enVoices : voices;
    if (role === 'ai') {
      return (
        pool.find((v) => /aria|jenny|samantha|zira|hazel|susan|natural|google us english/i.test(v.name)) ||
        pool[0]
      );
    }
    return (
      pool.find((v) => /david|mark|daniel|guy|ryan|george|male|uk english male/i.test(v.name)) ||
      pool[1] ||
      pool[0]
    );
  }

  if ('speechSynthesis' in window && typeof window.speechSynthesis.getVoices === 'function') {
    window.speechSynthesis.getVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        window.speechSynthesis.getVoices();
      });
    }
  }

  document.querySelectorAll('[data-voice-sim]').forEach((simRoot) => {
    const scenarioBtns = simRoot.querySelectorAll('[data-voice-scenario]');
    const titleEl = simRoot.querySelector('[data-voice-title]');
    const latencyEl = simRoot.querySelector('[data-voice-latency]');
    const outcomeEl = simRoot.querySelector('[data-voice-outcome]');
    const statusEl = simRoot.querySelector('[data-voice-status]');
    const waveEl = simRoot.querySelector('[data-voice-wave]');
    const playBtn = simRoot.querySelector('[data-voice-play]');
    const muteBtn = simRoot.querySelector('[data-voice-mute]');
    const logEl = simRoot.querySelector('[data-voice-log]');

    let activeKey = 'clinic';
    let playbackTimers = [];
    let playbackToken = 0;
    let isPlaying = false;
    let isMuted = false;

    function cancelSpeech() {
      activeUtterance = null;
      if (
        'speechSynthesis' in window &&
        (window.speechSynthesis.speaking || window.speechSynthesis.pending)
      ) {
        try {
          window.speechSynthesis.cancel();
        } catch (_) {}
      }
    }

    function clearTimers() {
      playbackTimers.forEach((id) => clearTimeout(id));
      playbackTimers = [];
    }

    function stopScenario(restoreFullTranscript) {
      playbackToken += 1;
      clearTimers();
      cancelSpeech();
      isPlaying = false;
      if (waveEl) waveEl.classList.remove('is-playing');
      if (playBtn) playBtn.textContent = 'Play Call Demo';
      if (statusEl) statusEl.textContent = 'Ready · Click Play';
      if (logEl) {
        logEl.querySelectorAll('.vsc-line.is-speaking').forEach((n) => n.classList.remove('is-speaking'));
        if (restoreFullTranscript) {
          const sc = VOICE_SCENARIOS[activeKey] || VOICE_SCENARIOS.clinic;
          logEl.innerHTML = '';
          sc.turns.forEach((t) => logEl.appendChild(createTurnNode(t)));
        }
      }
    }

    function createTurnNode(turn) {
      const wrap = document.createElement('div');
      wrap.className = 'vsc-line ' + (turn.role === 'ai' ? 'is-ai' : 'is-caller');
      const sp = document.createElement('span');
      sp.className = 'vsc-speaker';
      sp.textContent = turn.speaker;
      const p = document.createElement('p');
      p.textContent = turn.text;
      wrap.appendChild(sp);
      wrap.appendChild(p);
      return wrap;
    }

    function updateMuteUi() {
      if (!muteBtn) return;
      muteBtn.setAttribute('aria-pressed', String(isMuted));
      muteBtn.classList.toggle('is-muted', isMuted);
      muteBtn.innerHTML = isMuted ? VOLUME_OFF_SVG : VOLUME_ON_SVG;
      muteBtn.title = isMuted ? 'Unmute call audio' : 'Mute call audio';
    }

    function loadScenario(key, showAll) {
      stopScenario(false);
      const sc = VOICE_SCENARIOS[key] || VOICE_SCENARIOS.clinic;
      activeKey = key;
      scenarioBtns.forEach((b) => {
        const active = b.getAttribute('data-voice-scenario') === key;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (titleEl) titleEl.textContent = sc.title;
      if (latencyEl) latencyEl.textContent = sc.latency;
      if (outcomeEl) outcomeEl.textContent = sc.outcome;
      if (statusEl) statusEl.textContent = 'Ready · Click Play';
      if (playBtn) playBtn.textContent = 'Play Call Demo';
      if (logEl) {
        logEl.innerHTML = '';
        if (showAll) {
          sc.turns.forEach((t) => logEl.appendChild(createTurnNode(t)));
        }
      }
    }

    function speakTurn(turn, idx, sc, myToken) {
      if (myToken !== playbackToken) return;
      let turnNode = null;
      if (logEl) {
        logEl.querySelectorAll('.vsc-line.is-speaking').forEach((n) => n.classList.remove('is-speaking'));
        turnNode = createTurnNode(turn);
        turnNode.classList.add('is-speaking');
        logEl.appendChild(turnNode);
        logEl.scrollTop = logEl.scrollHeight;
      }

      const fallbackMs = Math.max(1500, Math.min(3800, turn.text.length * 46));
      let settled = false;
      let watchdogId = 0;

      const advance = () => {
        if (settled || myToken !== playbackToken) return;
        settled = true;
        if (watchdogId) clearTimeout(watchdogId);
        if (turnNode) turnNode.classList.remove('is-speaking');

        if (idx < sc.turns.length - 1) {
          const pauseId = setTimeout(() => speakTurn(sc.turns[idx + 1], idx + 1, sc, myToken), 260);
          playbackTimers.push(pauseId);
        } else {
          isPlaying = false;
          if (waveEl) waveEl.classList.remove('is-playing');
          if (statusEl) statusEl.textContent = 'Call Completed · CRM Synced';
          if (playBtn) playBtn.textContent = 'Replay Call';
          if (!isMuted) playStudioTone('complete');
        }
      };

      const canSpeak =
        !isMuted && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';

      if (canSpeak) {
        try {
          const utter = new SpeechSynthesisUtterance(turn.text);
          const v = pickVoice(turn.role);
          if (v) utter.voice = v;
          utter.lang = (v && v.lang) || 'en-US';
          utter.rate = turn.role === 'ai' ? 1.05 : 1.0;
          utter.pitch = turn.role === 'ai' ? 1.06 : 0.92;
          activeUtterance = utter;

          utter.onend = advance;
          utter.onerror = advance;
          // Watchdog ensures playback finishes even if an OS lacks TTS voices
          watchdogId = setTimeout(advance, fallbackMs + 3800);
          playbackTimers.push(watchdogId);
          window.speechSynthesis.speak(utter);
          return;
        } catch (_) {}
      }

      watchdogId = setTimeout(advance, fallbackMs);
      playbackTimers.push(watchdogId);
    }

    function playScenario() {
      stopAllVoiceSims(simRoot);
      const sc = VOICE_SCENARIOS[activeKey] || VOICE_SCENARIOS.clinic;
      const hadSpeech =
        'speechSynthesis' in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending);
      loadScenario(activeKey, false);

      isPlaying = true;
      const myToken = playbackToken;
      if (waveEl) waveEl.classList.add('is-playing');
      if (statusEl) statusEl.textContent = isMuted ? 'Visual Call Active (Muted)...' : 'Live AI Call Speaking...';
      if (playBtn) playBtn.textContent = 'Stop Demo';

      if (!isMuted) playStudioTone('connect');

      const startDelay = hadSpeech ? 90 : 0;
      if (startDelay === 0) {
        speakTurn(sc.turns[0], 0, sc, myToken);
      } else {
        const startId = setTimeout(() => speakTurn(sc.turns[0], 0, sc, myToken), startDelay);
        playbackTimers.push(startId);
      }
    }

    scenarioBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeKey = btn.getAttribute('data-voice-scenario') || 'clinic';
        playScenario();
      });
    });

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (isPlaying) {
          stopScenario(true);
        } else {
          playScenario();
        }
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        updateMuteUi();
        if (isMuted) cancelSpeech();
        if (statusEl && isPlaying) {
          statusEl.textContent = isMuted ? 'Visual Call Active (Muted)...' : 'Live AI Call Speaking...';
        }
      });
    }

    const ctrl = {
      root: simRoot,
      start: playScenario,
      stop: (restore = true) => stopScenario(restore),
    };
    simRoot._voiceCtrl = ctrl;
    voiceControllers.add(ctrl);

    updateMuteUi();
    loadScenario('clinic', true);
  });

  const aiLog = document.querySelector('[data-ai-log]');
  const sandboxForm = document.querySelector('[data-ai-form], [data-sandbox-form]');
  const sandboxInput = document.querySelector('[data-ai-input], [data-sandbox-input]');

  function buildSandboxReply(rawQuery) {
    const q = (rawQuery || '').toLowerCase();
    const cfg = CURRENCIES[currentCountry] || CURRENCIES.usa;
    const p = cfg.prices || {};
    const parts = [];

    if (/cost|price|pricing|budget|how much|rate|quote|compare/.test(q)) {
      parts.push(
        p.ai_pricing ||
          'US Launch Rates (USD): Brand/UI from $199, Websites from $399, AI Voice & Bots from $449, Stores from $499, Custom Software from $950, plus $119–$149/mo retainers (and localized PKR rates in Pakistan).'
      );
    }
    if (/voice|call|calling|phone|reception|twilio|vapi|retell|audio/.test(q)) {
      parts.push(
        'AI Voice Calling & Receptionists (' +
          (p.ai_start || 'From $449') +
          ', 1–3 weeks) run on Twilio/SIP + Vapi/Retell + OpenAI Realtime at sub-second latency to book clinic/sales calls, verify orders, and sync call recordings to CRM.'
      );
    }
    if (/erp|crm|clinic|inventory|dashboard|portal|pos|saas|custom software/.test(q)) {
      parts.push(
        'Custom Software & Dashboards (' +
          (p.software_start || 'From $950') +
          ', 3–8 weeks) run on React, Node.js, Python & PostgreSQL with role-based permissions, automated PDF invoicing, and full code handover.'
      );
    }
    if (/shopify|store|ecommerce|e-commerce|checkout|cod|dawn|liquid/.test(q)) {
      parts.push(
        'Shopify & Online Stores (' +
          (p.shopify_start || 'From $499') +
          ', 1–4 weeks) use custom Dawn/Liquid code with bundle cart upsells, plus optional AI COD voice/WhatsApp order confirmation before courier dispatch.'
      );
    }
    if (/ai|bot|chatbot|whatsapp|rag|automate|automation|agent/.test(q) && !/voice|call|calling/.test(q)) {
      parts.push(
        'Grounded AI Voice & WhatsApp Cloud API agents (' +
          (p.ai_start || 'From $449') +
          ', 1–3 weeks) answer strictly from your pricing PDFs/catalogs and escalate cleanly to humans.'
      );
    }
    if (/web|website|site|landing|seo|next|wordpress|freight|logistics|rfq/.test(q)) {
      parts.push(
        'Business Websites (' +
          (p.web_start || 'From $399') +
          ', 1–3 weeks) ship with clean mobile layouts, Google Search structure, fast speed caching, and Email + WhatsApp lead capture.'
      );
    }
    if (/pay|payment|paypal|wise|payoneer|bank|iban|swift|raast|ibft/.test(q)) {
      parts.push(
        'Clients pay via Payoneer card links, US ACH / UK Faster Payments / AU BSB, Wise/Remitly IBAN, SWIFT, or Pakistan Raast/IBFT.'
      );
    }
    if (/nda|owner|ownership|ip|source code|git|founder|cofounder|hammad|ali|imran|naqvi/.test(q)) {
      parts.push(
        'Every project includes 100% client code & IP ownership, mutual NDAs, and direct collaboration with co-founders Muhammad Hammad Rashid (+92 339 620 1181) and Ali Imran Naqvi — AI Systems & Full-Stack (+92 300 169 1175).'
      );
    }

    if (parts.length > 0) return parts.join(' ');
    return 'Send this project idea via the Contact page or WhatsApp Hammad (+92 339 620 1181) / Ali (+92 300 169 1175) for a fixed quote in ' + cfg.code + '.';
  }

  const sandboxMap = {
    voice: 'How does AI voice calling and COD confirmation work?',
    pricing: 'Compare pricing across all services',
    clinic: 'How does Clinic ERP work?',
    shopify: 'What is in a Shopify build with COD confirmation calls?',
    handoff: 'Connect me with co-founders Muhammad Hammad Rashid or Ali Imran Naqvi',
  };

  function appendSandboxMessage(text, isUser) {
    if (!aiLog) return;
    const msg = document.createElement('div');
    msg.className = 'chat-msg ' + (isUser ? 'chat-user' : 'chat-bot');
    msg.textContent = text;
    aiLog.appendChild(msg);
    aiLog.scrollTop = aiLog.scrollHeight;
  }

  if (aiLog) {
    document.querySelectorAll('[data-ai-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-ai-prompt');
        const query = sandboxMap[key] || btn.textContent.trim();
        appendSandboxMessage(btn.textContent.trim(), true);
        setTimeout(() => {
          appendSandboxMessage(buildSandboxReply(query), false);
        }, 160);
      });
    });

    if (sandboxForm && sandboxInput) {
      sandboxForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = sandboxInput.value.trim();
        if (!val) return;
        sandboxInput.value = '';
        appendSandboxMessage(val, true);
        setTimeout(() => {
          appendSandboxMessage(buildSandboxReply(val), false);
        }, 160);
      });
    }
  }

  /* ---------- Contact Form & Live WhatsApp Brief Builder ---------- */
  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    const servicePills = contactForm.querySelectorAll('[data-service-pill]');
    const budgetPills = contactForm.querySelectorAll('[data-budget-pill]');
    const nameInput = contactForm.querySelector('#lead-name');
    const emailInput = contactForm.querySelector('#lead-email');
    const companyInput = contactForm.querySelector('#lead-company');
    const briefInput = contactForm.querySelector('#lead-brief');
    const honeypotInput = contactForm.querySelector('#lead-website');
    const waPreview = document.querySelector('[data-wa-preview]');
    const waSendBtn = document.querySelector('[data-wa-send]');
    const formAlert = contactForm.querySelector('[data-form-alert]');
    const submitBtn = contactForm.querySelector('[data-submit-btn]');

    const selectedServices = new Set();
    let selectedBudget = 'Not sure yet';

    const params = new URLSearchParams(window.location.search);
    const preService = params.get('service');
    const preBrief = params.get('brief');
    const preBudget = params.get('budget');
    if (preService) {
      servicePills.forEach((pill) => {
        if (pill.textContent.toLowerCase().includes(preService.toLowerCase().slice(0, 6))) {
          pill.classList.add('is-selected');
          selectedServices.add(pill.textContent.trim());
        }
      });
    }
    if (preBrief && briefInput && !briefInput.value) {
      briefInput.value = preBrief;
    }
    if (preBudget) {
      budgetPills.forEach((p) => p.classList.remove('is-selected'));
      selectedBudget = preBudget;
    }

    function buildWhatsappMessage() {
      const cfg = CURRENCIES[currentCountry] || CURRENCIES.usa;
      const lines = ['Hi EG Tech!'];
      if (cfg) lines.push('Country / Currency: ' + cfg.country + ' (' + cfg.code + ')');
      if (nameInput && nameInput.value.trim()) lines.push('Name: ' + nameInput.value.trim());
      if (companyInput && companyInput.value.trim()) lines.push('Company: ' + companyInput.value.trim());
      if (selectedServices.size > 0) lines.push('Services: ' + Array.from(selectedServices).join(', '));
      if (selectedBudget && selectedBudget !== 'Not sure yet') lines.push('Estimated Budget: ' + selectedBudget);
      if (briefInput && briefInput.value.trim()) lines.push('Project Brief: ' + briefInput.value.trim());
      return lines.join('\n');
    }

    function syncPreview() {
      const msg = buildWhatsappMessage();
      if (waPreview) waPreview.textContent = msg;
      if (waSendBtn) waSendBtn.href = 'https://wa.me/' + WHATSAPP_NUM + '?text=' + encodeURIComponent(msg);
    }

    servicePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const val = pill.textContent.trim();
        if (selectedServices.has(val)) {
          selectedServices.delete(val);
          pill.classList.remove('is-selected');
        } else {
          selectedServices.add(val);
          pill.classList.add('is-selected');
        }
        syncPreview();
      });
    });

    budgetPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        budgetPills.forEach((p) => p.classList.remove('is-selected'));
        pill.classList.add('is-selected');
        selectedBudget = pill.textContent.trim();
        syncPreview();
      });
    });

    [nameInput, companyInput, briefInput].forEach((el) => {
      if (el) el.addEventListener('input', syncPreview);
    });
    document.addEventListener('egtech:currencychange', () => {
      const activeBudget = contactForm.querySelector('[data-budget-pill].is-selected');
      if (activeBudget) selectedBudget = activeBudget.textContent.trim();
      syncPreview();
    });
    syncPreview();

    function showAlert(type, html) {
      if (!formAlert) return;
      formAlert.className = 'form-alert is-visible ' + (type === 'success' ? 'is-success' : 'is-error');
      formAlert.innerHTML = html;
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (honeypotInput && honeypotInput.value) return;

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const brief = briefInput.value.trim();

      if (!name || !email || !brief) {
        showAlert('error', 'Please enter your name, email address, and a short project summary.');
        return;
      }

      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Brief...';

      const payload = {
        name,
        email,
        company: companyInput ? companyInput.value.trim() : '',
        services: Array.from(selectedServices),
        budget: selectedBudget,
        brief,
        website: honeypotInput ? honeypotInput.value : '',
      };

      try {
        const res = await fetch(BASE_PREFIX + 'api/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          showAlert(
            'success',
            `<strong>Brief received for ${SITE_EMAIL}.</strong> Expect a direct response within a few hours. Want an immediate chat? <a href="https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(buildWhatsappMessage())}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">Send a copy on WhatsApp &rarr;</a>`
          );
          contactForm.reset();
          selectedServices.clear();
          servicePills.forEach((p) => p.classList.remove('is-selected'));
          syncPreview();
        } else {
          throw new Error(data.error || 'Mail delivery fallback');
        }
      } catch (_) {
        const mailSubject = 'Project Inquiry from ' + name;
        const mailBody = buildWhatsappMessage() + '\nReply Email: ' + email;
        const mailto = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
        showAlert(
          'error',
          `Direct mail server could not complete immediately — click to <a href="${mailto}" style="text-decoration:underline;font-weight:700;">open your email app to ${SITE_EMAIL}</a> or <a href="https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(buildWhatsappMessage())}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">send via WhatsApp</a>.`
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });
  }
})();
