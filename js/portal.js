/* ZiloreMiniMap Portal Runtime v0.0.26 — Strict CSP (Safe DOM API, Zero Trackers) */
(function () {
  'use strict';

  var lang = (document.documentElement.getAttribute('lang') || 'ru').toLowerCase().indexOf('en') === 0 ? 'en' : 'ru';
  var CATALOG_URL = 'https://pay.zilore.app/api/v1/catalog';
  var TARGET_MS = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();

  function safeStorageGet(key) {
    try { return window.localStorage ? window.localStorage.getItem(key) : null; } catch (_) { return null; }
  }
  function safeStorageSet(key, val) {
    try { if (window.localStorage) window.localStorage.setItem(key, val); } catch (_) { }
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function ruPlural(n, f1, f2, f5) {
    var m100 = Math.abs(n) % 100;
    var m10 = m100 % 10;
    if (m100 > 10 && m100 < 20) return f5;
    if (m10 > 1 && m10 < 5) return f2;
    if (m10 === 1) return f1;
    return f5;
  }

  /* 1. Theme & Holiday Mode Persistence */
  function initPreferences() {
    var savedTheme = safeStorageGet('zilore_theme');
    if (savedTheme && /^theme-(?:auto|dark|oled|light)$/.test(savedTheme)) {
      var radio = document.getElementById(savedTheme);
      if (radio) radio.checked = true;
    }
    var themeIds = ['theme-auto', 'theme-dark', 'theme-oled', 'theme-light'];
    for (var i = 0; i < themeIds.length; i++) {
      (function (id) {
        var el = document.getElementById(id);
        if (el) el.addEventListener('change', function () { if (el.checked) safeStorageSet('zilore_theme', id); });
      })(themeIds[i]);
    }
    var snowOff = document.getElementById('snow-off');
    if (snowOff) {
      if (safeStorageGet('zilore_snow_off') === '1') snowOff.checked = true;
      snowOff.addEventListener('change', function () { safeStorageSet('zilore_snow_off', snowOff.checked ? '1' : '0'); });
    }
  }

  /* 2. Keyboard Accessibility (Esc closes Lightbox & Mobile Nav, Arrows browse screenshots) */
  function initNavigationUx() {
    var navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
      var navLinks = document.querySelectorAll('.nav-panel a[href^="#"]');
      for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function () { navToggle.checked = false; });
      }
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (navToggle && navToggle.checked) navToggle.checked = false;
        if (window.location.hash && window.location.hash.indexOf('#shot-') === 0) {
          window.location.hash = '#screenshots-grid';
        }
      }
    });
  }

  /* 3. Live New Year 2027 Countdown Timer (auto-pauses on hidden tab) */
  function initCountdown() {
    var box = document.getElementById('ny-countdown');
    if (!box) return;
    var elD = document.getElementById('ny-cd-days');
    var elH = document.getElementById('ny-cd-hours');
    var elM = document.getElementById('ny-cd-mins');
    var elS = document.getElementById('ny-cd-secs');
    var lblD = document.getElementById('ny-cd-days-lbl');
    var lblH = document.getElementById('ny-cd-hours-lbl');
    var lblM = document.getElementById('ny-cd-mins-lbl');
    var lblS = document.getElementById('ny-cd-secs-lbl');
    var note = document.getElementById('ny-cd-status');
    var timerId = 0;

    function tick() {
      var diff = TARGET_MS - Date.now();
      if (diff <= 0) {
        if (elD) elD.textContent = '00';
        if (elH) elH.textContent = '00';
        if (elM) elM.textContent = '00';
        if (elS) elS.textContent = '00';
        if (note) note.textContent = lang === 'en' ? 'Happy New Year 2027! Festive rates are active.' : 'С Новым 2027 Годом! Праздничные условия активны.';
        if (timerId) { window.clearInterval(timerId); timerId = 0; }
        return;
      }
      var totalSec = Math.floor(diff / 1000);
      var days = Math.floor(totalSec / 86400);
      var hours = Math.floor((totalSec % 86400) / 3600);
      var mins = Math.floor((totalSec % 3600) / 60);
      var secs = totalSec % 60;
      if (elD) elD.textContent = pad2(days);
      if (elH) elH.textContent = pad2(hours);
      if (elM) elM.textContent = pad2(mins);
      if (elS) elS.textContent = pad2(secs);
      if (lang === 'en') {
        if (lblD) lblD.textContent = days === 1 ? 'Day' : 'Days';
        if (lblH) lblH.textContent = hours === 1 ? 'Hour' : 'Hours';
        if (lblM) lblM.textContent = mins === 1 ? 'Min' : 'Mins';
        if (lblS) lblS.textContent = secs === 1 ? 'Sec' : 'Secs';
      } else {
        if (lblD) lblD.textContent = ruPlural(days, 'День', 'Дня', 'Дней');
        if (lblH) lblH.textContent = ruPlural(hours, 'Час', 'Часа', 'Часов');
        if (lblM) lblM.textContent = ruPlural(mins, 'Минута', 'Минуты', 'Минут');
        if (lblS) lblS.textContent = ruPlural(secs, 'Секунда', 'Секунды', 'Секунд');
      }
    }

    function startTimer() {
      tick();
      if (!timerId && (TARGET_MS - Date.now()) > 0) {
        timerId = window.setInterval(tick, 1000);
      }
    }
    function stopTimer() {
      if (timerId) { window.clearInterval(timerId); timerId = 0; }
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopTimer(); else startTimer();
    });
    startTimer();
  }

  /* 4. Real-Time Telegram Bot Price Synchronization (/api/v1/catalog -> Safe DOM API) */
  function renderBotCatalog(data) {
    if (!data || data.ok !== true || !Array.isArray(data.tiers) || data.tiers.length === 0) return;

    var container = document.getElementById('bot-pricing-tiers');
    var syncBadge = document.getElementById('bot-sync-badge');
    var promoEl = document.getElementById('bot-promo-banner');
    var nySummary = document.getElementById('ny-promo-summary');

    if (container) {
      while (container.firstChild) container.removeChild(container.firstChild);
      var parts = [];
      for (var i = 0; i < data.tiers.length && i < 12; i++) {
        var t = data.tiers[i];
        if (!t || typeof t.priceRub !== 'number' || !isFinite(t.priceRub) || t.priceRub < 0) continue;
        var price = Math.round(t.priceRub);
        var oldPrice = (typeof t.oldPriceRub === 'number' && isFinite(t.oldPriceRub) && t.oldPriceRub > price) ? Math.round(t.oldPriceRub) : 0;
        var title = String(lang === 'en' ? (t.titleEn || t.code || '') : (t.titleRu || t.code || '')).slice(0, 40);
        var inStock = t.inStock !== false;

        var codeClean = String(t.code || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
        var botUser = String(data.botUsername || 'ziloreminimap_bot').trim().replace(/^@/, '').replace(/[^a-zA-Z0-9_]/g, '') || 'ziloreminimap_bot';
        var pill = document.createElement('a');
        pill.className = 'tier-pill' + (oldPrice > 0 ? ' is-promo' : '');
        pill.href = codeClean ? ('https://t.me/' + botUser + '?start=buy_' + codeClean) : ('https://t.me/' + botUser);
        pill.target = '_blank';
        pill.rel = 'noopener noreferrer external';

        var head = document.createElement('span');
        head.className = 'tier-pill-title';
        head.textContent = title;
        pill.appendChild(head);

        var priceWrap = document.createElement('span');
        priceWrap.className = 'tier-pill-price';
        if (oldPrice > 0) {
          var oldEl = document.createElement('s');
          oldEl.className = 'tier-pill-old';
          oldEl.textContent = oldPrice + ' ₽';
          priceWrap.appendChild(oldEl);
        }
        var curEl = document.createElement('strong');
        curEl.textContent = price + ' ₽';
        priceWrap.appendChild(curEl);

        if (oldPrice > 0) {
          var pct = Math.max(1, Math.round((1 - price / oldPrice) * 100));
          var disc = document.createElement('span');
          disc.className = 'tier-pill-disc';
          disc.textContent = '-' + pct + '%';
          priceWrap.appendChild(disc);
        }
        pill.appendChild(priceWrap);

        var stDot = document.createElement('span');
        stDot.className = 'tier-pill-stock ' + (inStock ? 'is-in' : 'is-wait');
        stDot.textContent = inStock
          ? (lang === 'en' ? 'In stock' : 'В наличии')
          : (lang === 'en' ? 'Restocking' : 'Пополняется');
        pill.appendChild(stDot);

        var cta = document.createElement('span');
        cta.className = 'tier-pill-cta';
        cta.textContent = lang === 'en' ? 'Buy in 1 click ↗' : 'Купить в 1 клик ↗';
        pill.appendChild(cta);

        container.appendChild(pill);
        parts.push(title + ' — ' + price + ' ₽' + (oldPrice > 0 ? ' (' + (lang === 'en' ? 'was ' : 'вместо ') + oldPrice + ' ₽)' : ''));
      }

      if (nySummary && parts.length > 0) {
        nySummary.textContent = (lang === 'en'
          ? 'Live Telegram bot rates: '
          : 'Актуальные тарифы в боте: ') + parts.join(' · ') + '.';
      }
    }

    if (promoEl) {
      var bannerTxt = String(lang === 'en' ? (data.promoBannerEn || '') : (data.promoBannerRu || '')).trim().slice(0, 180);
      if (bannerTxt) {
        promoEl.textContent = bannerTxt;
        promoEl.hidden = false;
      }
    }

    if (syncBadge) {
      if (data.maintenanceMode) {
        syncBadge.textContent = lang === 'en' ? 'Bot maintenance' : 'Техработы в боте';
        syncBadge.className = 'pill-badge-neutral';
      } else {
        syncBadge.textContent = lang === 'en' ? 'Live · Synced with Bot' : 'Live · Цены из бота';
        syncBadge.className = 'pill-badge is-live';
      }
    }
    setStatusNode('st-bot', data.maintenanceMode ? 'warn' : 'ok', data.maintenanceMode
      ? (lang === 'en' ? 'Maintenance' : 'Техработы')
      : (lang === 'en' ? 'Online · Live Catalog' : 'Онлайн · Живой каталог'));
  }

  function syncBotPrices() {
    if (typeof window.fetch !== 'function') return;
    var ctrl = typeof window.AbortController === 'function' ? new window.AbortController() : null;
    var timeoutId = ctrl ? window.setTimeout(function () { ctrl.abort(); }, 3500) : 0;
    var opts = { method: 'GET', mode: 'cors', credentials: 'omit', cache: 'no-cache' };
    if (ctrl) opts.signal = ctrl.signal;

    window.fetch(CATALOG_URL, opts)
      .then(function (res) {
        if (!res || !res.ok) return null;
        return res.json();
      })
      .then(function (json) {
        if (json) renderBotCatalog(json);
      })
      .catch(function () { /* Graceful static fallback already rendered in HTML */ })
      .finally(function () { if (timeoutId) window.clearTimeout(timeoutId); });
  }


  /* 5. Live Infrastructure Status Sync (/status.json + live bot catalog result) */
  function setStatusNode(idPrefix, stateKind, labelText) {
    var dot = document.getElementById(idPrefix + '-dot');
    var txt = document.getElementById(idPrefix + '-state');
    if (dot) {
      dot.className = 'status-dot' + (stateKind === 'warn' ? ' is-warn' : (stateKind === 'down' ? ' is-down' : ''));
    }
    if (txt && labelText) txt.textContent = labelText;
  }

  function syncInfraStatus() {
    var strip = document.getElementById('live-status-strip');
    if (!strip || typeof window.fetch !== 'function') return;
    var ctrl = typeof window.AbortController === 'function' ? new window.AbortController() : null;
    var tid = ctrl ? window.setTimeout(function () { ctrl.abort(); }, 3000) : 0;
    var opts = { method: 'GET', credentials: 'omit', cache: 'no-cache' };
    if (ctrl) opts.signal = ctrl.signal;

    window.fetch('/status.json', opts)
      .then(function (r) { return r && r.ok ? r.json() : null; })
      .then(function (st) {
        if (!st) return;
        var relayOk = !st.relay || st.relay.state === 'operational';
        setStatusNode('st-relay', relayOk ? 'ok' : 'warn', relayOk
          ? (lang === 'en' ? 'Operational · PQ-TLS 1.3' : 'Работает · PQ-TLS 1.3')
          : (lang === 'en' ? 'Degraded' : 'Ограничен'));
        setStatusNode('st-dns', st.status === 'operational' ? 'ok' : 'warn', st.status === 'operational'
          ? (lang === 'en' ? 'Operational · DoH/DoT/DoQ' : 'Работает · DoH/DoT/DoQ')
          : (lang === 'en' ? 'Maintenance' : 'Обслуживание'));
        var meta = document.getElementById('live-status-meta');
        if (meta && st.security && typeof st.security.defensiveGates === 'number') {
          meta.textContent = 'v' + String(st.version || '0.0.26') + ' · ' + st.security.defensiveGates + (lang === 'en' ? ' gates · ' : ' гейтов · ') + String(st.security.xunitTests || '960+') + ' xUnit';
        }
      })
      .catch(function () { /* Static operational fallback remains visible */ })
      .finally(function () { if (tid) window.clearTimeout(tid); });
  }

  initPreferences();
  initNavigationUx();
  initCountdown();
  syncInfraStatus();
  syncBotPrices();
})();
