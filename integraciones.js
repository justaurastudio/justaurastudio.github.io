'use strict';

const measurementId = 'G-3KS51271YP';

function reportEvent(name) {
  if (typeof window.gtag === 'function') window.gtag('event', name);
}

if (/^G-[A-Z0-9]+$/.test(measurementId)) {
  const key = 'justaura-analytics';
  const consent = document.createElement('button');
  consent.type = 'button';
  document.querySelector('[data-analytics-controls], .contacts').after(consent);
  function startAnalytics() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
  }
  const enabled = localStorage.getItem(key) === 'yes';
  if (enabled) startAnalytics();
  consent.textContent = enabled ? 'Desactivar analítica' : 'Activar analítica';
  consent.onclick = () => {
    localStorage.setItem(key, enabled ? 'no' : 'yes');
    location.reload();
  };
  document.querySelector('.reel video')?.addEventListener('playing', () => reportEvent('showreel_start'), { once: true });
  document.querySelectorAll('.contact-action').forEach(link => {
    link.addEventListener('click', () => reportEvent('contact_click'));
  });
}

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const status = form.querySelector('[role=status]');
    const submit = form.querySelector('button');
    submit.disabled = true;
    status.textContent = 'Enviando…';
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Delivery failed');
      form.reset();
      status.textContent = 'Consulta enviada.';
      reportEvent('generate_lead');
    } catch {
      status.textContent = 'No se pudo confirmar el envío. Reintenta o escríbeme por correo.';
    } finally {
      submit.disabled = false;
    }
  });
}
