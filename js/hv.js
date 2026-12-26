/* ==========================================================================
   Tafseelk — shared engine for the three home directions.
   Loads the real catalogue, renders the chrome, the hanging rail, the tiles,
   and owns all motion (reveal, sway, drag, marquee, film mode).
   ========================================================================== */
(function (global) {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => Number(n || 0).toLocaleString('en-US') + ' ج.م';
  const stem = (u) => String(u || '').replace(/\.(webp|jpg|jpeg|png)$/i, '');
  const reduced = () => global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ico = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="9" r="3.2"/><path d="M5.5 19c1-3.2 3.6-4.6 6.5-4.6s5.5 1.4 6.5 4.6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 4v15"/><path d="m6 13 6 6 6-6"/></svg>'
  };

  const HANGER = '<svg class="hanger" viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M32 11c0-4 3-6.5 6.4-6.5 3.2 0 5.6 2.1 5.6 5.1 0 2.9-2 4.2-4.2 5.2l-1.2.6"/><path d="M32 15.4 7 30.6h50L32 15.4z"/></svg>';

  /* ---------------------------------------------------------------- images */
  const colourImg = (p, hex) => {
    if (!p || !p.img) return '';
    const first = (p.colors && p.colors[0] && p.colors[0].hex) || '';
    const want = String(hex || '').replace('#', '').toLowerCase();
    if (!want || want === String(first).replace('#', '').toLowerCase()) return p.img;
    return stem(p.img) + '-c' + want + '.webp';
  };
  const railImg = (u) => String(u || '').replace(/img\//, 'img/rail-');

  /* ------------------------------------------------------------------- data */
  let DATA = null;
  const ready = (cb) => {
    if (DATA) return cb(DATA);
    Promise.all([
      fetch('data/hv-picks.json', { cache: 'no-store' }).then((r) => r.json())
    ]).then(([picks]) => {
      const rail = picks.rail.map((p) => Object.assign({ rail: railImg(p.img) }, p));
      DATA = { rail, new: picks.new, best: picks.best, feature: picks.feature, cats: picks.cats };
      cb(DATA);
    }).catch((err) => {
      console.error('hv data failed', err);
      document.documentElement.classList.add('hv-error');
    });
  };

  /* ----------------------------------------------------------------- chrome */
  const TICK = [
    ['شحن لكل المحافظات', ''], ['الدفع عند الاستلام', ''], ['استرجاع ١٤ يوم', ''],
    ['على مقاسك · على مزاجك', 'hot'], ['١٢ براند مصري', ''], ['٢٥٠ موديل', '']
  ];
  const ticker = () => {
    const one = TICK.map(([t, c]) => `<span class="${c}">${esc(t)}</span>`).join('');
    return `<div class="tick"><div class="tick-track">${one}${one}${one}${one}</div></div>`;
  };

  const header = (opts) => {
    const o = opts || {};
    const nav = [
      ['الكتالوج', 'index.html#/s'], ['نسائي', 'index.html#/c/women'], ['رجالي', 'index.html#/c/men'],
      ['أطفال', 'index.html#/c/kids'], ['عن تفصيلك', 'index.html#/page/about']
    ].map(([t, h]) => `<a href="${h}"${o.active === t ? ' style="color:var(--ink)"' : ''}>${t}</a>`).join('');
    const n = cartCount();
    return `<header class="vhead"><div class="wrap vhead-in">
      <nav class="vnav">${nav}</nav>
      <a class="vlogo" href="index.html" aria-label="تفصيلك"><span class="word">تفصيلك</span><span class="sub">EGYPT · SINCE 2026</span></a>
      <div class="vtools">
        <a class="vtool" href="index.html#/s" aria-label="بحث">${ico.search}</a>
        <a class="vtool" href="index.html#/account" aria-label="حسابي">${ico.user}</a>
        <a class="vtool" href="index.html#/account/wishlist" aria-label="المفضلة">${ico.heart}</a>
        <a class="vtool" href="index.html#/cart" aria-label="السلة">${ico.bag}<span class="n" id="hvCart" ${n ? '' : 'hidden'}>${n || 0}</span></a>
      </div>
    </div></header>`;
  };

  const cartCount = () => {
    try {
      const o = JSON.parse(global.localStorage.getItem('tfk_overlay_v2') || '{}');
      const lines = (o.cart && (o.cart.items || o.cart.lines)) || [];
      return lines.reduce((n, l) => n + (Number(l.qty || l.quantity || 1) || 1), 0);
    } catch (e) { return 0; }
  };

  const footer = () => `<footer class="vfoot"><div class="wrap vfoot-in">
      <span class="word">تفصيلك</span>
      <span>© ٢٠٢٦ تفصيلك — ملابس مصرية بمعايير عالمية</span>
      <span style="display:flex;gap:16px">
        <a href="index.html#/page/shipping">الشحن والاسترجاع</a>
        <a href="index.html#/page/sizes">دليل المقاسات</a>
        <a href="index.html#/page/about">عن تفصيلك</a>
      </span>
    </div></footer>`;

  /* ------------------------------------------------------------------- rail */
  const railItem = (p, i) => `
    <a class="rail-item${i === 0 ? ' on' : ''}" href="index.html#/p/${esc(p.slug)}" data-i="${i}" style="--sd:${(i * .37).toFixed(2)}s;--sw:${(6.2 + (i % 4) * .8).toFixed(1)}s;--amp:${(.55 + (i % 3) * .18).toFixed(2)}deg">
      ${HANGER}
      <span class="sway"><span class="sway-in">
        <img class="rail-shot" src="${esc(p.rail)}" alt="${esc(p.name)}" loading="${i < 5 ? 'eager' : 'lazy'}"
             onerror="this.onerror=null;this.src='${esc(p.img)}'">
      </span></span>
      <span class="rail-cap"><span class="rail-pill">تسوّق <b>${money(p.price)}</b></span></span>
      <span class="rail-meta"><span class="nm">${esc(p.name)}</span>${esc(p.brand)}</span>
    </a>`;

  const rail = (items) => `<div class="rail">
      <div class="rod"></div>
      <div class="rail-track" id="hvRail">${items.map(railItem).join('')}</div>
    </div>`;

  /* ------------------------------------------------------------------ tiles */
  const tile = (p, i, opt) => {
    const o = opt || {};
    const off = p.cmp && p.cmp > p.price ? Math.round((1 - p.price / p.cmp) * 100) : 0;
    const ratio = o.ratio || '3 / 4';
    return `<a class="tile" href="index.html#/p/${esc(p.slug)}" data-rv style="--d:${(i % 4) * .08}s">
      <span class="ph" style="aspect-ratio:${ratio}">
        ${off ? `<span class="tag red">−${off}%</span>` : (o.tag ? `<span class="tag">${esc(o.tag)}</span>` : '')}
        <img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">
      </span>
      <span class="meta"><span class="nm">${esc(p.name)}</span><span class="pr">${money(p.price)}${p.cmp && p.cmp > p.price ? `<s>${money(p.cmp)}</s>` : ''}</span></span>
      <span class="brand">${esc(p.brand)}</span>
    </a>`;
  };

  /* ------------------------------------------------------------------ motion */
  const reveals = (root) => {
    const els = (root || document).querySelectorAll('[data-rv]:not(.in)');
    if (!('IntersectionObserver' in global) || reduced()) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  };

  const drag = () => {
    const track = $('#hvRail');
    if (!track) return;
    let down = false, startX = 0, startLeft = 0, lastX = 0, vel = 0, raf = 0;
    const sways = () => track.querySelectorAll('.sway');
    const tilt = (deg) => sways().forEach((s) => { s.style.transform = deg ? `rotate(${deg.toFixed(2)}deg)` : ''; });
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true; startX = lastX = e.clientX; startLeft = track.scrollLeft; vel = 0;
      track.classList.add('dragging'); track.classList.add('tilting');
    });
    track.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      track.scrollLeft = startLeft - dx;
      vel = e.clientX - lastX; lastX = e.clientX;
      if (!reduced()) tilt(Math.max(-4.5, Math.min(4.5, vel * .55)));
    });
    const up = () => {
      if (!down) return;
      down = false; track.classList.remove('dragging');
      let k = Math.max(-4.5, Math.min(4.5, vel * .55));
      const settle = () => {
        k *= .88;
        tilt(Math.abs(k) < .08 ? 0 : k);
        if (Math.abs(k) >= .08) raf = requestAnimationFrame(settle);
        else { cancelAnimationFrame(raf); track.classList.remove('tilting'); }
      };
      if (reduced()) { tilt(0); track.classList.remove('tilting'); }
      else { cancelAnimationFrame(raf); settle(); }
      vel = 0;
    };
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => track.addEventListener(ev, up));
    // mark the item nearest the centre as the active one
    let t = 0;
    track.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = null, bestD = Infinity;
        track.querySelectorAll('.rail-item').forEach((el) => {
          const c = el.offsetLeft + el.offsetWidth / 2;
          const d = Math.abs(c - mid);
          if (d < bestD) { bestD = d; best = el; }
        });
        track.querySelectorAll('.rail-item').forEach((el) => el.classList.toggle('on', el === best));
      }, 90);
    }, { passive: true });
  };

  const sticky = () => {
    const head = $('.vhead');
    if (!head) return;
    const onScroll = () => head.classList.toggle('stuck', global.scrollY > 6);
    onScroll();
    global.addEventListener('scroll', onScroll, { passive: true });
  };

  const film = () => {
    if (global.HV_NO_FILM) return;
    const q = new URLSearchParams(location.search);
    if (!q.has('film')) return;
    document.body.classList.add('film');
    const hold = Number(q.get('hold') || 2600);
    const travel = Number(q.get('travel') || 15000);
    const t0 = performance.now();
    const max = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const step = (now) => {
      const t = now - t0;
      if (t < hold) global.scrollTo(0, 0);
      else if (t < hold + travel) {
        const k = (t - hold) / travel;
        const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        global.scrollTo(0, max() * e);
      } else global.scrollTo(0, max());
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* -------------------------------------------------------------------- boot */
  const mount = (cfg) => {
    ready((d) => {
      const t = $('#hvTicker'); if (t) t.innerHTML = ticker();
      const h = $('#hvHead'); if (h) h.innerHTML = header(cfg);
      const f = $('#hvFoot'); if (f) f.innerHTML = footer();
      cfg.render(d);
      reveals();
      drag();
      sticky();
      film();
      if (cfg.after) cfg.after(d);
    });
  };

  global.HV = { mount, ready, esc, money, ico, rail, railImg, colourImg, tile, reveals, HANGER, reduced };
})(window);
