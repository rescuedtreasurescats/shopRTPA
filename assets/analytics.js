/* ShopRTPA optional analytics. Only these five shopping pages may initialize it. */
(() => {
  'use strict';

  // Public project identifiers for the rescue's ShopRTPA properties.
  const GA_MEASUREMENT_ID = 'G-925EJEC4HS';
  const CLARITY_PROJECT_ID = 'zohqho7oyv';
  const ALLOWED_PAGES = new Set(['/', '/index.html', '/apparel.html', '/new-designs.html', '/rescue-classics.html', '/christmas-2026.html']);
  if (!ALLOWED_PAGES.has(location.pathname)) return;

  const CHOICE_KEY = 'shoprtpa.analytics.choice.v1';
  const CHOICE_LIFETIME = 180 * 24 * 60 * 60 * 1000;
  const DONATION_ID = '5B9DBQVHYKR76';
  const gaConfigured = /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID);
  const clarityConfigured = /^[a-z0-9]+$/.test(CLARITY_PROJECT_ID);
  const vendors = {
    sweets: { name: "See's Candies", host: 'www.yumraising.com' },
    coffee: { name: 'Giving Bean', host: 'store.givingbean.com' },
    favorites: { name: 'Litter-Robot', host: 'share.litter-robot.com' },
    tagsforhope: { name: 'TagsforHope', host: 'www.tagsforhope.com' },
    rada: { name: 'Rada Cutlery', host: 'radafundraising.myshopify.com' }
  };
  const collections = new Set(['all', 'new-designs', 'lost-pet-recovery', 'rescue-classics', 'christmas']);
  const detailVendors = { 'coffee-dialog': 'coffee', 'favorites-dialog': 'favorites', 'tagsforhope-dialog': 'tagsforhope' };
  const pageName = location.pathname === '/' || location.pathname === '/index.html' ? 'home' : location.pathname.slice(1, -5);
  let active = false;
  let providersLoaded = false;
  let observer;
  const impressions = new Map();
  const timers = new Map();
  const visible = new Set();
  const viewed = new Set();
  let memoryOnlyChoice = false;

  const privacySignal = () => navigator.globalPrivacyControl === true || ['1', 'yes'].includes(String(navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack).toLowerCase());
  const readChoice = () => {
    try {
      const choice = JSON.parse(localStorage.getItem(CHOICE_KEY));
      return choice && ['accepted', 'declined'].includes(choice.value) && choice.expires > Date.now() ? choice.value : null;
    } catch (_) { memoryOnlyChoice = true; return null; }
  };
  let choice = readChoice();

  const notice = document.createElement('aside');
  notice.className = 'privacy-notice';
  notice.setAttribute('aria-label', 'Optional analytics');
  notice.hidden = true;
  notice.innerHTML = '<h2>Help us improve ShopRTPA?</h2><p>With your permission, Google Analytics and Microsoft Clarity measure visits, clicks and scrolling. Optional analytics stay off until you accept.</p><div class="privacy-actions"><button type="button" class="btn secondary" data-analytics-choice="accepted">Accept</button><button type="button" class="btn secondary" data-analytics-choice="declined">Decline</button><a class="privacy-details" href="#privacy-choices" data-privacy-choices>Privacy details</a></div>';
  document.body.append(notice);

  const panel = document.createElement('dialog');
  panel.className = 'privacy-dialog';
  panel.id = 'privacy-choices';
  panel.setAttribute('aria-labelledby', 'privacy-title');
  panel.innerHTML = '<button type="button" class="privacy-close" aria-label="Close privacy choices">×</button><h2 id="privacy-title">Privacy choices</h2><p>With your permission, Google Analytics helps us understand visits, referral sources and shopping-link clicks. Microsoft Clarity creates heatmaps and session replays of clicks and scrolling so we can improve the shop.</p><p>These services may use cookies and receive browser and device information. Advertising features are off. Search inputs are masked, and this website does not ask for personal or payment information. Purchases and donations finish on partner websites under their own privacy policies.</p><p>Analytics stay off until you accept. We remember your choice on this browser for 180 days. You can change it here at any time. Declining after accepting refreshes this page to stop active analytics.</p><p class="privacy-status" role="status"></p><div class="privacy-actions"><button type="button" class="btn secondary" data-analytics-choice="accepted">Accept analytics</button><button type="button" class="btn secondary" data-analytics-choice="declined">Decline analytics</button></div><p class="privacy-links"><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy</a><a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft privacy</a></p>';
  document.body.append(panel);

  const updateChoices = () => {
    const signal = privacySignal();
    notice.hidden = signal || choice !== null || panel.open;
    panel.querySelector('.privacy-status').textContent = signal
      ? 'Your browser has a privacy signal enabled. Optional analytics stay off.'
      : choice === 'accepted' ? 'Your current choice: optional analytics accepted.'
      : choice === 'declined' ? 'Your current choice: optional analytics declined.'
      : 'Optional analytics are currently off. Choose whether to allow them.';
    panel.querySelector('[data-analytics-choice="accepted"]').disabled = signal;
  };
  const openChoices = () => {
    if (!panel.open) panel.showModal();
    document.body.classList.add('privacy-open');
    updateChoices();
  };
  panel.querySelector('.privacy-close').addEventListener('click', () => panel.close());
  panel.addEventListener('close', () => {
    document.body.classList.remove('privacy-open');
    updateChoices();
    scheduleVisible();
  });

  const safePageUrl = () => location.origin + location.pathname;
  const safeReferrer = () => {
    try { return document.referrer ? new URL(document.referrer).origin + '/' : ''; }
    catch (_) { return ''; }
  };
  const campaignFields = () => {
    const params = new URLSearchParams(location.search);
    const fields = {};
    // Keep common campaign labels, not arbitrary query strings or search terms.
    for (const [query, field] of [['utm_source', 'campaign_source'], ['utm_medium', 'campaign_medium'], ['utm_campaign', 'campaign_name']]) {
      const value = params.get(query);
      if (value && /^[a-z0-9 _.-]{1,100}$/i.test(value)) fields[field] = value;
    }
    return fields;
  };
  const addScript = (src, id) => {
    const script = document.createElement('script');
    script.id = id;
    script.async = true;
    script.src = src;
    document.head.append(script);
  };

  const track = (name, parameters = {}) => {
    if (!active || privacySignal()) return;
    if (gaConfigured) window.gtag('event', name, { page_group: pageName, ...parameters });
    if (clarityConfigured) {
      window.clarity('event', name);
      if (parameters.vendor_name) window.clarity('set', 'shop_vendor', parameters.vendor_name);
      if (parameters.collection_name) window.clarity('set', 'shop_collection', parameters.collection_name);
    }
  };
  const isVisible = target => {
    if (document.hidden || target.closest('[hidden]') || !target.getClientRects().length) return false;
    const modal = document.querySelector('dialog[open]');
    if (modal && !modal.contains(target)) return false;
    const rect = target.getBoundingClientRect();
    const width = Math.max(0, Math.min(rect.right, innerWidth) - Math.max(rect.left, 0));
    const height = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
    return rect.width > 0 && rect.height > 0 && width * height / (rect.width * rect.height) >= 0.4;
  };
  const cancelTimer = target => {
    clearTimeout(timers.get(target));
    timers.delete(target);
  };
  const schedule = target => {
    if (!active || timers.has(target) || !impressions.has(target) || !isVisible(target)) return;
    timers.set(target, setTimeout(() => {
      timers.delete(target);
      if (!active || !isVisible(target)) return;
      const item = impressions.get(target);
      if (item && !viewed.has(item.key)) {
        viewed.add(item.key);
        track(item.event, item.parameters);
      }
      observer?.unobserve(target);
      impressions.delete(target);
      visible.delete(target);
    }, 700));
  };
  function scheduleVisible() { for (const target of visible) schedule(target); }
  const productDetails = card => {
    if (!card) return null;
    const link = card.querySelector('a[href*="amazon.com/dp/"]');
    const id = card.dataset.productId || link?.href.match(/\/dp\/([A-Z0-9]{10})(?:[/?#]|$)/)?.[1];
    if (!id) return null;
    return { product_id: id, collection_name: card.dataset.collection, garment_style: card.dataset.style, site_area: 'catalog' };
  };
  const observe = (target, key, event, parameters) => {
    if (!target || viewed.has(key)) return;
    impressions.set(target, { key, event, parameters });
    observer.observe(target);
  };
  const startImpressions = () => {
    if (!('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          visible.add(entry.target);
          schedule(entry.target);
        } else {
          visible.delete(entry.target);
          cancelTimer(entry.target);
        }
      }
    }, { threshold: [0, 0.4] });
    for (const id of ['home', 'shop', 'apparel', 'donate', 'questions', 'tomorrow', 'lost-pet-recovery', 'accessories', 'white-lettering', 'black-lettering', 'christmas']) {
      const section = document.getElementById(id);
      observe(section?.querySelector('h1,h2'), 'section:' + id, 'section_view', { site_area: id });
    }
    for (const [id, vendor] of Object.entries(vendors)) {
      observe(document.querySelector('.partner-card#' + id + ' h3'), 'vendor:' + id, 'vendor_view', { vendor_name: vendor.name, site_area: id });
    }
    document.querySelectorAll('[data-product]').forEach(card => {
      const details = productDetails(card);
      if (details) observe(card.querySelector('.product-image-link') || card.querySelector('h3'), 'product:' + details.product_id, 'apparel_view', details);
    });
  };

  const startAnalytics = () => {
    if (active || privacySignal() || choice !== 'accepted') return;
    active = true;
    if (gaConfigured) {
      window['ga-disable-' + GA_MEASUREMENT_ID] = false;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      window.gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      window.gtag('set', 'ads_data_redaction', true);
      window.gtag('set', 'url_passthrough', false);
      window.gtag('js', new Date());
      window.gtag('config', GA_MEASUREMENT_ID, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: safePageUrl(),
        page_referrer: safeReferrer(),
        page_title: document.title,
        page_group: pageName,
        ...campaignFields()
      });
      addScript('https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID, 'shoprtpa-google-tag');
      providersLoaded = true;
    }
    if (clarityConfigured) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      window.clarity('consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' });
      window.clarity('set', 'shop_page', pageName);
      addScript('https://www.clarity.ms/tag/' + CLARITY_PROJECT_ID, 'shoprtpa-clarity-tag');
      providersLoaded = true;
    }
    startImpressions();
  };
  const clearAnalyticsCookies = () => {
    const names = document.cookie.split(';').map(cookie => cookie.split('=')[0].trim()).filter(name => /^(?:_ga(?:_|$)|_gid$|_gat(?:_|$)|_clck$|_clsk$)/.test(name));
    const domains = ['', location.hostname, '.' + location.hostname];
    const parts = location.hostname.split('.');
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    for (const name of names) for (const domain of domains) {
      document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax' + (domain ? '; domain=' + domain : '');
    }
  };
  const stopAnalytics = () => {
    active = false;
    observer?.disconnect();
    for (const target of timers.keys()) cancelTimer(target);
    if (gaConfigured) {
      window['ga-disable-' + GA_MEASUREMENT_ID] = true;
      window.gtag?.('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    }
    window.clarity?.('consentv2', { analytics_Storage: 'denied', ad_Storage: 'denied' });
    clearAnalyticsCookies();
    // A fresh page fully unloads both SDKs, including their automatic listeners.
    if (providersLoaded) location.reload();
  };
  const saveChoice = value => {
    choice = value;
    try {
      localStorage.setItem(CHOICE_KEY, JSON.stringify({ value, expires: Date.now() + CHOICE_LIFETIME }));
      memoryOnlyChoice = false;
    } catch (_) { memoryOnlyChoice = true; /* The in-page choice still applies when storage is unavailable. */ }
    if (panel.open) panel.close();
    updateChoices();
    if (value === 'accepted') startAnalytics();
    else stopAnalytics();
  };
  const placement = element => element.closest('dialog') ? 'details_dialog'
    : element.closest('.announcement') ? 'announcement'
    : element.closest('.main-nav') ? 'navigation'
    : element.closest('.site-footer') ? 'footer'
    : element.closest('#donate') ? 'donation_section'
    : element.closest('.partner-card') ? 'vendor_card'
    : element.closest('.hero') ? 'hero'
    : element.closest('[data-product]') ? (element.classList.contains('product-image-link') ? 'product_image' : 'product_button')
    : element.closest('.category-nav') ? 'category_navigation' : 'page_content';
  const collectionFor = url => {
    const selected = url.searchParams.get('collection');
    if (url.pathname === '/apparel.html') return collections.has(selected) ? selected : 'all';
    if (url.pathname === '/new-designs.html') return url.hash === '#lost-pet-recovery' ? 'lost-pet-recovery' : 'new-designs';
    if (url.pathname === '/rescue-classics.html') return 'rescue-classics';
    if (url.pathname === '/christmas-2026.html') return 'christmas';
    return null;
  };

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const control = event.target.closest('a,button');
    if (!control) return;
    if (control.hasAttribute('data-privacy-choices')) { event.preventDefault(); openChoices(); return; }
    const selected = control.dataset.analyticsChoice;
    if (selected === 'accepted' || selected === 'declined') { saveChoice(selected); return; }
    if (!active || privacySignal() || control.classList.contains('skip') || control.closest('[data-raffle-season]')) return;
    if (control.hasAttribute('data-collection-filter')) {
      const collection = control.dataset.collectionFilter;
      if (collections.has(collection)) track('collection_filter', { collection_name: collection, site_area: 'catalog' });
      return;
    }
    if (control.hasAttribute('data-dialog')) {
      const vendorId = detailVendors[control.dataset.dialog];
      if (vendorId) track('vendor_details', { vendor_name: vendors[vendorId].name, site_area: vendorId, link_position: placement(control) });
      else if (control.dataset.dialog === 'tomorrow-back-dialog') track('apparel_details', { collection_name: 'new-designs', site_area: 'tomorrow', link_position: placement(control) });
      return;
    }
    if (!control.hasAttribute('href')) return;
    let url;
    try { url = new URL(control.href, location.href); } catch (_) { return; }
    if (!['https:', 'http:'].includes(url.protocol)) return;
    if (url.hostname === 'www.paypal.com' && url.pathname === '/donate/' && url.searchParams.get('hosted_button_id') === DONATION_ID) {
      track('donation_click', { site_area: 'donate', link_position: placement(control), link_domain: 'paypal.com' });
      return;
    }
    const product = productDetails(control.closest('[data-product]'));
    if (['www.amazon.com', 'a.co'].includes(url.hostname) && product) {
      track('apparel_click', { ...product, link_position: placement(control), link_domain: 'amazon.com' });
      return;
    }
    if (url.hostname === 'www.amazon.com' && url.pathname === '/s') {
      track('apparel_click', { collection_name: 'all', site_area: 'apparel', link_position: placement(control), link_domain: 'amazon.com' });
      return;
    }
    for (const [id, vendor] of Object.entries(vendors)) {
      // The TagsforHope mission link is information, not a shopping referral.
      if (url.hostname === vendor.host && (id !== 'tagsforhope' || url.pathname === '/r/rescuedtreasurespetadopt')) {
        track('vendor_click', { vendor_name: vendor.name, site_area: id, link_position: placement(control), link_domain: vendor.host });
        return;
      }
    }
    if (url.origin === location.origin) {
      const collection = collectionFor(url);
      if (collection) track('collection_click', { collection_name: collection, site_area: 'apparel', link_position: placement(control) });
    }
  });
  document.querySelector('#garment-style')?.addEventListener('change', event => {
    track('garment_filter', { garment_style: event.target.value || 'all', site_area: 'catalog' });
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !memoryOnlyChoice) { choice = readChoice(); updateChoices(); }
    if ((privacySignal() || choice !== 'accepted') && active) { stopAnalytics(); return; }
    if (document.hidden) for (const target of timers.keys()) cancelTimer(target);
    else scheduleVisible();
  });
  document.addEventListener('close', scheduleVisible, true);
  window.addEventListener('storage', event => {
    if (event.key !== CHOICE_KEY && event.key !== null) return;
    choice = readChoice();
    updateChoices();
    if (choice === 'accepted') startAnalytics();
    else stopAnalytics();
  });
  window.addEventListener('pageshow', () => {
    const saved = memoryOnlyChoice ? choice : readChoice();
    if (saved !== choice) { choice = saved; updateChoices(); }
    if (privacySignal() || choice !== 'accepted') { if (active) stopAnalytics(); }
    else startAnalytics();
  });
  if (location.hash === '#privacy-choices') openChoices();
  updateChoices();
  startAnalytics();
})();
