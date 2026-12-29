// Contact link clicks, not confirmed bookings. Do not pass phone numbers or message text.
(function () {
  function channel(a) {
    if (a.protocol === 'tel:') return 'phone';
    if (a.protocol === 'viber:' && a.hostname === 'chat') return 'viber';
    if (a.hostname === 't.me' && /^\/gagarin2080\/?$/i.test(a.pathname)) return 'telegram';
  }

  document.addEventListener('click', function (event) {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const type = channel(link);
    if (!type) return;
    const card = link.closest('.tour-card');
    const heading = card ? card.querySelector('h3') :
      document.querySelector('h1:not([hidden])');
    const tour = (heading?.textContent || document.title).trim().slice(0, 90);
    if (typeof gtag === 'function') {
      gtag('event', 'contact_click', {
        contact_type: type, tour: tour, page: location.pathname
      });
    }
    if (typeof fbq === 'function') {
      fbq('track', 'Contact', { content_name: tour, contact_type: type });
    }
  }, true);
})();
