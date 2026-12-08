/* Banner de cookies (RGPD / CNIL) - LP "+ de 500 Receitas Anti-inflamatorias".
   Texto do banner vive no HTML (#cc); aqui so o comportamento.
   - Nada de medicao/publicidade antes da escolha: Meta Pixel e GA4 so carregam aqui, depois do consentimento.
   - Aceitar e Recusar com o mesmo peso; fechar (X ou Esc) na 1a escolha = recusar.
   - Escolha em localStorage por 6 meses; "Gerenciar cookies" (.js-cookie-manage) reabre o painel.
   - Retirar consentimento ja dado: apaga cookies _ga/_fbp e recarrega (scripts ja carregados nao saem sem reload).
   IDs: <script src="js/consent.js" data-meta-pixel="{{META_PIXEL_ID}}" data-ga4="{{GA4_ID}}">
   Marcador {{...}} nao trocado = nada carrega (scripts/aplicar_config.py troca pelos IDs reais). */
(function () {
  'use strict';
  var KEY = 'cc-consent';
  var VERSION = 1;
  var MAX_AGE = 183 * 864e5; /* ~6 meses */
  var root = document.getElementById('cc');
  if (!root) return;

  var me = document.currentScript;
  var cfg = {
    pixel: (me && me.getAttribute('data-meta-pixel')) || '',
    ga4: (me && me.getAttribute('data-ga4')) || ''
  };
  var main = root.querySelector('.cc-main');
  var panel = root.querySelector('.cc-panel');
  var swA = root.querySelector('#cc-analytics');
  var swM = root.querySelector('#cc-marketing');
  var btnCustom = root.querySelector('[data-cc="custom"]');
  var loaded = {};
  var lastFocus = null;

  function valid(id) { return !!id && id.indexOf('{{') < 0 && /^[A-Za-z0-9-]{4,30}$/.test(id); }

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (!c || c.v !== VERSION || typeof c.t !== 'number' || Date.now() - c.t > MAX_AGE) return null;
      return c;
    } catch (e) { return null; }
  }

  function write(a, m) {
    var c = { v: VERSION, t: Date.now(), analytics: !!a, marketing: !!m };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { /* modo privado: vale so nesta visita */ }
    return c;
  }

  /* ---- pontos de carga (so depois do consentimento) ---- */
  function loadPixel() {
    if (loaded.pixel || !valid(cfg.pixel)) return;
    loaded.pixel = true;
    /* Meta Pixel (codigo base oficial) */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', cfg.pixel);
    window.fbq('track', 'PageView');
  }

  function loadAnalytics() {
    if (loaded.ga || !valid(cfg.ga4)) return;
    loaded.ga = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', cfg.ga4);
  }

  function apply(c) {
    if (c.analytics) loadAnalytics();
    if (c.marketing) loadPixel();
    document.documentElement.setAttribute('data-cc', (c.analytics ? 'a' : '') + (c.marketing ? 'm' : '') || 'none');
    try { document.dispatchEvent(new CustomEvent('cc:change', { detail: c })); } catch (e) { /* navegador antigo */ }
  }

  function clearTrackingCookies() {
    var host = location.hostname.split('.');
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_fbp|_fbc)/.test(name)) return;
      document.cookie = name + '=; Max-Age=0; path=/';
      for (var i = 0; i < host.length - 1; i++) {
        document.cookie = name + '=; Max-Age=0; path=/; domain=.' + host.slice(i).join('.');
      }
    });
  }

  /* ---- interface ---- */
  function showPanel(on) {
    panel.hidden = !on;
    main.hidden = on;
    btnCustom.setAttribute('aria-expanded', on ? 'true' : 'false');
    root.classList.toggle('cc--panel', on);
    if (on) {
      swA.checked = !!(current && current.analytics);
      swM.checked = !!(current && current.marketing);
    }
  }

  function open(withPanel, fromUser) {
    lastFocus = fromUser ? document.activeElement : null;
    root.hidden = false;
    showPanel(!!withPanel);
    if (fromUser) {
      var t = root.querySelector(withPanel ? '#cc-ptitle' : '#cc-title');
      if (t) t.focus();
    }
  }

  function close() {
    root.hidden = true;
    showPanel(false);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    lastFocus = null;
  }

  function choose(a, m) {
    var prev = current;
    current = write(a, m);
    close();
    if (prev && ((prev.analytics && !a) || (prev.marketing && !m))) {
      clearTrackingCookies();
      location.reload();
      return;
    }
    apply(current);
  }

  function dismiss() {
    /* X / Esc: na primeira escolha conta como recusa; depois so fecha sem mudar */
    if (!current) choose(false, false); else close();
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cc]');
    if (!b) return;
    var act = b.getAttribute('data-cc');
    if (act === 'accept') choose(true, true);
    else if (act === 'refuse') choose(false, false);
    else if (act === 'custom') { showPanel(true); root.querySelector('#cc-ptitle').focus(); }
    else if (act === 'save') choose(swA.checked, swM.checked);
    else if (act === 'close') dismiss();
  });

  root.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.preventDefault(); dismiss(); }
  });

  document.addEventListener('click', function (e) {
    var m = e.target.closest('.js-cookie-manage');
    if (m) { e.preventDefault(); open(true, true); return; }
    /* evento de clique no CTA, so se a publicidade foi aceita (o pixel ja esta carregado) */
    var cta = e.target.closest('a.btn');
    if (cta && loaded.pixel && window.fbq) window.fbq('track', 'InitiateCheckout');
  });

  var current = read();
  if (current) apply(current);
  else {
    /* mostra so depois das fontes: o cartao preso no rodape nao muda de altura na troca de fonte (CLS) */
    var shown = false;
    var show = function () { if (!shown && !current) { shown = true; open(false, false); } };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(show, show);
    setTimeout(show, 1200);
  }

  window.ccConsent = {
    get: function () { return current; },
    open: function () { open(true, true); }
  };
})();
