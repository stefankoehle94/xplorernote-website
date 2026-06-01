/* XPLORERNOTE — Cookie Consent */

const COOKIE_KEY = 'xn_cookie_consent';

function getCookieConsent() {
  return localStorage.getItem(COOKIE_KEY);
}

function setCookieConsent(value) {
  localStorage.setItem(COOKIE_KEY, value);
}

function hideBanner() {
  const banner = document.getElementById('cookie-banner');
  if (banner) {
    banner.hidden = true;
    banner.setAttribute('aria-hidden', 'true');
  }
}

function showBanner() {
  const banner = document.getElementById('cookie-banner');
  if (banner) {
    banner.hidden = false;
    banner.removeAttribute('aria-hidden');
  }
}

function initCookies() {
  const consent = getCookieConsent();
  if (consent) {
    hideBanner();
    return;
  }

  showBanner();

  document.getElementById('cookie-accept')?.addEventListener('click', () => {
    setCookieConsent('accepted');
    hideBanner();
  });

  document.getElementById('cookie-decline')?.addEventListener('click', () => {
    setCookieConsent('declined');
    hideBanner();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCookies);
} else {
  initCookies();
}
