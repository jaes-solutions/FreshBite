(() => {
  'use strict';
  const key = 'freshbite_cookie_consent_v1';
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  let consent = null;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && saved.version === 1 && typeof saved.external === 'boolean' && Number.isFinite(saved.savedAt) && Date.now() >= saved.savedAt && Date.now() - saved.savedAt < lifetime) consent = saved;
  } catch (_) { /* Keep optional services disabled if storage is unavailable. */ }
  const banner = document.createElement('section');
  banner.className = 'fb-cookie-banner';
  banner.setAttribute('aria-label', 'Cookie preferences');
  banner.innerHTML = `<div class="fb-cookie-copy"><h2>Your privacy, your choice</h2><p>We store your cookie preferences in your browser. With your permission, we also load Google Maps, which may use cookies and collect information about your visit. You can change your choice at any time.</p><a href="cookie-policy.html">Read our Cookie Policy</a></div><div class="fb-cookie-actions"><button type="button" data-choice="accept">Accept optional cookies</button><button type="button" data-choice="reject">Reject optional cookies</button><button type="button" data-choice="settings">Cookie settings</button></div>`;
  banner.hidden = !!consent;
  document.body.append(banner);
  const dialog = document.createElement('dialog');
  dialog.className = 'fb-cookie-dialog';
  dialog.setAttribute('aria-labelledby', 'fb-cookie-title');
  dialog.innerHTML = `<h2 id="fb-cookie-title">Cookie settings</h2><p>Choose whether to allow optional services. Your preference applies across this website.</p><div class="fb-cookie-category"><h3>Preference storage <span>Always active</span></h3><p>Remembers your privacy choice in this browser for six months. It is not used for advertising.</p></div><div class="fb-cookie-category"><label for="fb-external"><strong>External services</strong><input type="checkbox" id="fb-external"></label><p>Allows Google Maps on our contact page. Google may use cookies and process information about your device and visit. Disabled until you agree.</p></div><p><a href="cookie-policy.html">Cookie Policy</a> · <a href="privacy-notice.html">Privacy Notice</a></p><div class="fb-cookie-actions"><button type="button" data-choice="save">Save preferences</button><button type="button" data-choice="reject">Reject optional cookies</button><button type="button" data-choice="close">Close</button></div>`;
  document.body.append(dialog);
  const checkbox = dialog.querySelector('input');
  function apply() {
    document.querySelectorAll('iframe[data-cookie-src]').forEach(frame => {
      const enabled = !!consent?.external;
      if (enabled && !frame.hasAttribute('src')) frame.src = frame.dataset.cookieSrc;
      if (!enabled) frame.removeAttribute('src');
      frame.hidden = !enabled;
      let placeholder = frame.previousElementSibling;
      if (!placeholder?.classList.contains('fb-map-placeholder')) {
        placeholder = document.createElement('div');
        placeholder.className = 'fb-map-placeholder';
        placeholder.innerHTML = '<p>Google Maps is disabled to respect your privacy.</p><button type="button" data-cookie-settings>Manage cookie settings</button><a href="https://www.google.com/maps/search/?api=1&query=Fresh+Bite+Co+London+Ltd+Hayes" target="_blank" rel="noopener noreferrer">Open directions on Google Maps (external site)</a>';
        frame.before(placeholder);
      }
      placeholder.hidden = enabled;
    });
  }
  function openSettings() {
    checkbox.checked = !!consent?.external;
    if (!dialog.open) dialog.showModal();
  }
  function save(external) {
    consent = { version: 1, external, savedAt: Date.now() };
    try { localStorage.setItem(key, JSON.stringify(consent)); } catch (_) { /* Choice still applies to this page. */ }
    banner.hidden = true;
    if (dialog.open) dialog.close();
    apply();
  }
  document.addEventListener('click', event => {
    if (event.target.closest('[data-cookie-settings]')) { event.preventDefault(); openSettings(); return; }
    const button = event.target.closest('[data-choice]');
    if (!button || (!banner.contains(button) && !dialog.contains(button))) return;
    switch (button.dataset.choice) {
      case 'accept': save(true); break;
      case 'reject': save(false); break;
      case 'settings': openSettings(); break;
      case 'save': save(checkbox.checked); break;
      case 'close': dialog.close(); break;
    }
  });
  window.addEventListener('storage', event => { if (event.key === key) window.location.reload(); });
  apply();
})();
