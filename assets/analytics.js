/* ShopRTPA optional analytics. Only these five shopping pages may initialize it. */
(() => {
  'use strict';

  // Public project identifiers for the rescue's ShopRTPA properties.
  const GA_MEASUREMENT_ID = 'G-925EJEC4HS';
  const CLARITY_PROJECT_ID = 'zohqho7oyv';
  const ALLOWED_PAGES = new Set(['/', '/index.html', '/apparel.html', '/new-designs.html', '/rescue-classics.html', '/christmas-2026.html']);
  if (!ALLOWED_PAGES.has(location.pathname)) return;

  const CHOICE_KEY = 'shoprtpa.analytics.choice.v1';
  const CHOICE_PROBE_KEY = 'shoprtpa.analytics.choice.storage-check';
  const HISTORY_CHOICE_KEY = 'shoprtpaAnalyticsChoice';
  const CHOICE_LIFETIME = 180 * 24 * 60 * 60 * 1000;
  const COUNTRY_URL = 'https://api.country.is/';
  const COUNTRY_KEY = 'shoprtpa.analytics.country.v1';
  const COUNTRY_LIFETIME = 15 * 60 * 1000;
  const COUNTRY_TIMEOUT = 2500;
  const DONATION_ID = '5B9DBQVHYKR76';
  const gaConfigured = /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID);
  const clarityConfigured = /^[a-z0-9]+$/.test(CLARITY_PROJECT_ID);
  const vendors = {
    sweets: { name: "See's Candies", host: 'www.yumraising.com' },
    coffee: { name: 'Giving Bean', host: 'store.givingbean.com' },
    'grounds-and-hounds': { name: 'Grounds & Hounds', host: 'grounds-and-hounds-coffee-co.sjv.io' },
    favorites: { name: 'Litter-Robot', host: 'share.litter-robot.com' },
    tagsforhope: { name: 'TagsforHope', host: 'www.tagsforhope.com' },
    rada: { name: 'Rada Cutlery', host: 'radafundraising.myshopify.com' }
  };
  const collections = new Set(['all', 'new-designs', 'lost-pet-recovery', 'rescue-classics', 'christmas']);
  const detailVendors = { 'grounds-dialog': 'grounds-and-hounds', 'coffee-dialog': 'coffee', 'favorites-dialog': 'favorites', 'tagsforhope-dialog': 'tagsforhope' };
  const pageName = location.pathname === '/' || location.pathname === '/index.html' ? 'home' : location.pathname.slice(1, -5);
  let active = false;
  let activeMode = null;
  let providersLoaded = false;
  let region = { status: 'idle', country: null };
  let regionGeneration = 0;
  let regionController;
  let observer;
  const impressions = new Map();
  const timers = new Map();
  const visible = new Set();
  const viewed = new Set();
  let memoryOnlyChoice = false;

  const checkChoiceStorage = () => {
    try {
      const previous = localStorage.getItem(CHOICE_PROBE_KEY);
      try {
        localStorage.setItem(CHOICE_PROBE_KEY, '1');
        return localStorage.getItem(CHOICE_PROBE_KEY) === '1';
      } finally {
        if (previous === null) localStorage.removeItem(CHOICE_PROBE_KEY);
        else localStorage.setItem(CHOICE_PROBE_KEY, previous);
      }
    } catch (_) { return false; }
  };
  let choiceStorageAvailable = checkChoiceStorage();
  const historyChoice = record => {
    try {
      const state = history.state && typeof history.state === 'object' ? { ...history.state } : {};
      if (record) state[HISTORY_CHOICE_KEY] = record;
      else delete state[HISTORY_CHOICE_KEY];
      history.replaceState(state, '');
    } catch (_) { /* Unwritable preference storage also disables automatic starts. */ }
  };

  const privacySignal = () => navigator.globalPrivacyControl === true || ['1', 'yes'].includes(String(navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack).toLowerCase());
  const readChoice = () => {
    try {
      const fallback = history.state?.[HISTORY_CHOICE_KEY];
      if (fallback?.value === 'declined' && Number.isFinite(fallback.expires) && fallback.expires > Date.now()) {
        if (choiceStorageAvailable) {
          try {
            localStorage.setItem(CHOICE_KEY, JSON.stringify(fallback));
            if (JSON.parse(localStorage.getItem(CHOICE_KEY))?.value !== 'declined') throw new Error('Choice could not be saved');
            historyChoice(null);
          } catch (_) { choiceStorageAvailable = false; memoryOnlyChoice = true; }
        }
        return 'declined';
      }
    } catch (_) { /* Continue with the existing stored preference. */ }
    try {
      const choice = JSON.parse(localStorage.getItem(CHOICE_KEY));
      if (!choice || !['accepted', 'declined'].includes(choice.value) || !Number.isFinite(choice.expires) || choice.expires <= Date.now()) return null;
      // A stale acceptance cannot restart tracking after a failed withdrawal save.
      return choice.value === 'accepted' && !choiceStorageAvailable ? null : choice.value;
    } catch (_) { memoryOnlyChoice = true; return null; }
  };
  let choice = readChoice();
  const analyticsMode = () => {
    if (privacySignal() || choice === 'declined') return null;
    if (choice === 'accepted') return 'explicit';
    return choiceStorageAvailable && region.status === 'resolved' && region.country === 'US' ? 'regional' : null;
  };

  const notice = document.createElement('aside');
  notice.className = 'privacy-notice';
  notice.setAttribute('aria-label', 'Optional analytics');
  notice.hidden = true;
  notice.innerHTML = '<h2>Help us improve ShopRTPA?</h2><p>We use optional cookies and analytics to help improve your experience on ShopRTPA.</p><div class="privacy-actions"><button type="button" class="btn secondary" data-analytics-choice="accepted">Accept</button><button type="button" class="btn secondary" data-analytics-choice="declined">Decline</button><a class="privacy-details" href="#privacy-choices" data-privacy-choices>Learn more</a></div>';
  document.body.append(notice);

  const panel = document.createElement('dialog');
  panel.className = 'privacy-dialog';
  panel.id = 'privacy-choices';
  panel.setAttribute('aria-labelledby', 'privacy-title');
  panel.innerHTML = '<button type="button" class="privacy-close" aria-label="Close privacy choices">×</button><h2 id="privacy-title">Privacy choices</h2><p>Google Analytics measures visits, referral sources and shopping-link clicks. Microsoft Clarity creates heatmaps and session replays of clicks and scrolling to help us improve the shop. These services receive browser, device and network information. Advertising features are off, and search inputs are masked.</p><p>For visits identified as coming from the United States, optional analytics can start automatically. You can decline here at any time. For other or unknown locations, analytics stay off until you accept. Your saved choice and your browser’s Global Privacy Control or Do Not Track signal take priority.</p><p>Google Analytics may use analytics cookies when analytics are on. Clarity uses cookies only after you choose Accept; otherwise its United States regional measurement is cookie-free. When your browser allows it, we remember your choice for 180 days. Declining while analytics are on refreshes this page to stop them.</p><p>If there is no saved choice or browser privacy signal, Country.is uses your connection’s IP address to return a country. We keep only the country code for up to 15 minutes in this tab; we do not add it or the returned IP address to analytics events.</p><p>Purchases and donations finish on partner websites under their own privacy policies. This website does not ask for personal or payment information.</p><p class="privacy-status" role="status"></p><div class="privacy-actions"><button type="button" class="btn secondary" data-analytics-choice="accepted">Accept analytics</button><button type="button" class="btn secondary" data-analytics-choice="declined">Decline analytics</button></div><p class="privacy-links"><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy</a><a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft privacy</a><a href="https://country.is/" target="_blank" rel="noopener noreferrer">Country lookup service</a></p>';
  document.body.append(panel);

  const updateChoices = () => {
    const signal = privacySignal();
    notice.hidden = signal || choice !== null || panel.open || region.status !== 'resolved' || analyticsMode() === 'regional';
    panel.querySelector('.privacy-status').textContent = signal
      ? 'Your browser has a privacy signal enabled. Optional analytics stay off.'
      : choice === 'accepted' ? 'Your current choice: optional analytics accepted.'
      : choice === 'declined' ? 'Your current choice: optional analytics declined.'
      : !choiceStorageAvailable ? 'Optional analytics are off because your browser cannot save privacy choices. You can accept for this page.'
      : region.status !== 'resolved' ? 'Checking the regional setting. Optional analytics are currently off.'
      : region.country === 'US' ? 'Optional analytics are on for this United States visit. You have not saved a choice; you can decline below.'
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

  const cancelRegionLookup = () => {
    regionGeneration++;
    regionController?.abort();
    regionController = undefined;
    if (region.status === 'pending') region = { status: 'idle', country: null };
  };
  const resolveRegion = async () => {
    if (privacySignal() || choice !== null || !choiceStorageAvailable || region.status !== 'idle') return;
    try {
      const cached = JSON.parse(sessionStorage.getItem(COUNTRY_KEY));
      const age = Date.now() - cached?.at;
      if (cached && /^[A-Z]{2}$/.test(cached.country) && Number.isFinite(age) && age >= 0 && age < COUNTRY_LIFETIME) {
        region = { status: 'resolved', country: cached.country };
        reconcilePolicy();
        return;
      }
    } catch (_) { /* A lookup can still proceed when session storage is unavailable. */ }

    region = { status: 'pending', country: null };
    const generation = ++regionGeneration;
    let country = null;
    let timeout;
    updateChoices();
    try {
      const controller = new AbortController();
      regionController = controller;
      timeout = setTimeout(() => controller.abort(), COUNTRY_TIMEOUT);
      const response = await fetch(COUNTRY_URL, {
        mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer',
        cache: 'no-store', signal: controller.signal
      });
      if (!response.ok) throw new Error('Country lookup unavailable');
      const data = await response.json();
      if (typeof data.country === 'string' && /^[A-Z]{2}$/.test(data.country)) country = data.country;
    } catch (_) { /* Unknown location keeps analytics off and offers an explicit choice. */ }
    finally {
      clearTimeout(timeout);
      if (generation === regionGeneration) regionController = undefined;
    }
    // An explicit choice or browser privacy signal always beats a late response.
    if (generation !== regionGeneration) return;
    if (choice !== null || privacySignal()) {
      region = { status: 'idle', country: null };
      reconcilePolicy();
      return;
    }
    region = { status: 'resolved', country };
    if (country) {
      try { sessionStorage.setItem(COUNTRY_KEY, JSON.stringify({ country, at: Date.now() })); } catch (_) { /* Cache is optional. */ }
    }
    reconcilePolicy();
  };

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
    const mode = analyticsMode();
    if (!mode) return;
    if (active) {
      if (activeMode === mode) return;
      if (mode === 'explicit') {
        // This update follows a real Accept action, not regional eligibility.
        if (gaConfigured) window.gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
        if (clarityConfigured) window.clarity('consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' });
        activeMode = mode;
      } else {
        // Remove cookies/listeners from the previously explicit mode before changing basis.
        stopAnalytics();
      }
      return;
    }
    active = true;
    activeMode = mode;
    if (gaConfigured) {
      window['ga-disable-' + GA_MEASUREMENT_ID] = false;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { analytics_storage: mode === 'regional' ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      if (mode === 'explicit') window.gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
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
      // Regional US measurement is cookieless; only an explicit Accept grants storage.
      window.clarity('consentv2', { analytics_Storage: mode === 'explicit' ? 'granted' : 'denied', ad_Storage: 'denied' });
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
    activeMode = null;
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
  function reconcilePolicy() {
    const signal = privacySignal();
    if (signal || choice !== null) cancelRegionLookup();
    if (!choiceStorageAvailable && choice === null) region = { status: 'resolved', country: null };
    updateChoices();
    if (analyticsMode()) { startAnalytics(); return; }
    if (active) { stopAnalytics(); return; }
    if (!signal && choice === null && region.status === 'idle') void resolveRegion();
  }
  const saveChoice = value => {
    cancelRegionLookup();
    choice = value;
    const record = { value, expires: Date.now() + CHOICE_LIFETIME };
    try {
      localStorage.setItem(CHOICE_KEY, JSON.stringify(record));
      if (JSON.parse(localStorage.getItem(CHOICE_KEY))?.value !== value) throw new Error('Choice could not be saved');
      choiceStorageAvailable = true;
      memoryOnlyChoice = false;
      historyChoice(null);
    } catch (_) {
      choiceStorageAvailable = false;
      memoryOnlyChoice = true;
      // Carry a declined choice through withdrawal's refresh when WebStorage is unavailable.
      historyChoice(value === 'declined' ? record : null);
    }
    if (panel.open) panel.close();
    reconcilePolicy();
    if (value === 'declined' && !active) clearAnalyticsCookies();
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
    if (!document.hidden && !memoryOnlyChoice) choice = readChoice();
    reconcilePolicy();
    if (document.hidden) for (const target of timers.keys()) cancelTimer(target);
    else scheduleVisible();
  });
  document.addEventListener('close', scheduleVisible, true);
  window.addEventListener('storage', event => {
    if (event.key !== CHOICE_KEY && event.key !== null) return;
    choice = readChoice();
    reconcilePolicy();
  });
  window.addEventListener('pageshow', () => {
    const saved = memoryOnlyChoice ? choice : readChoice();
    if (saved !== choice) choice = saved;
    reconcilePolicy();
  });
  if (location.hash === '#privacy-choices') openChoices();
  reconcilePolicy();
})();
