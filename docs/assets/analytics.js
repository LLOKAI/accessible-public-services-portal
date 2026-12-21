import { measurementId } from './analytics-config.js';

const consentKey = 'accessible-public-services-portal:analytics-consent';
const siteRoot = new URL('../', import.meta.url);
const settings = document.querySelector('[data-analytics-settings]');

if (/^G-[A-Z0-9]{8,16}$/.test(measurementId)) {
  initializeAnalytics();
}

function initializeAnalytics() {
  const disableFlag = `ga-disable-${measurementId}`;
  const cookiePrefix = 'apsp';
  const secureCookie = window.location.protocol === 'https:' ? ';Secure' : '';
  const toggle = settings?.querySelector('button');
  const status = settings?.querySelector('[role="status"]');
  const pageLocation = window.location.origin + window.location.pathname;
  let allowed = readConsent();
  let tagRequested = false;

  function gtag() {
    window.dataLayer.push(arguments);
  }

  function startTag() {
    tagRequested = true;
    window.dataLayer ??= [];
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('set', {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: pageLocation,
      page_referrer: '',
      ignore_referrer: true,
      cookie_domain: 'none',
      cookie_prefix: cookiePrefix,
      cookie_path: siteRoot.pathname,
      cookie_expires: 90 * 24 * 60 * 60,
      cookie_update: false,
      cookie_flags: `SameSite=Lax${secureCookie}`,
    });
    gtag('js', new Date());
    gtag('config', measurementId);
    gtag('event', 'page_view', { send_to: measurementId, page_location: pageLocation });

    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(tag);
  }

  function applyConsent() {
    window[disableFlag] = !allowed;
    if (allowed && !tagRequested) {
      startTag();
    }

    if (settings) {
      status.textContent = allowed ? settings.dataset.on : settings.dataset.off;
      toggle.textContent = allowed ? settings.dataset.withdraw : settings.dataset.allow;
      toggle.hidden = false;
    }
  }

  function clearAnalyticsCookies() {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (name === `${cookiePrefix}_ga` || name.startsWith(`${cookiePrefix}_ga_`)) {
        document.cookie = `${name}=; Max-Age=0; Path=${siteRoot.pathname}; SameSite=Lax${secureCookie}`;
      }
    }
  }

  function restoreConsent() {
    allowed = readConsent();
    applyConsent();
    if (!allowed) {
      clearAnalyticsCookies();
    }
  }

  toggle?.addEventListener('click', () => {
    allowed = !allowed;
    try {
      if (allowed) {
        localStorage.setItem(consentKey, measurementId);
      } else {
        localStorage.removeItem(consentKey);
      }
    } catch {
      // When storage is unavailable the choice applies to the current page.
    }
    applyConsent();
    if (!allowed) {
      clearAnalyticsCookies();
    }
  });

  window.addEventListener('storage', event => {
    if (event.storageArea === localStorage && (event.key === consentKey || event.key === null)) {
      restoreConsent();
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      restoreConsent();
    }
  });

  document.querySelector('[data-workshop-download]')?.addEventListener('click', () => {
    if (allowed) {
      gtag('event', 'workshop_checklist_download', { send_to: measurementId });
    }
  });

  applyConsent();
}

function readConsent() {
  try {
    return localStorage.getItem(consentKey) === measurementId;
  } catch {
    return false;
  }
}
