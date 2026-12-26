/* ==========================================================================
   Tafseelk — the rail home engine
   One endless rack. A garment sits forward in the middle, the rest hang
   behind it at smaller scale, the camera travels the rail on scroll, drag
   brings the next piece forward, colour changes in place, and pieces that
   fit the size you entered once get marked.
   Mount: RailHome.mount(element, { base: 'index.html', picks: [...], film: bool })
   ========================================================================== */
(function (global) {
  'use strict';

  var SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var money = function (n) { return Number(n || 0).toLocaleString('en-US') + ' ج.م'; };
  var reduced = function () {
    return global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>';
  var HOOK = '<svg class="hook" viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M32 11c0-4 3-6.5 6.4-6.5 3.2 0 5.6 2.1 5.6 5.1 0 2.9-2 4.2-4.2 5.2l-1.2.6"/><path d="M32 15.4 7 30.6h50L32 15.4z"/></svg>';

  var railOf = function (img) {
    return String(img || '').replace(/(^|\/)img\//, '$1img/rail-').replace(/\.(webp|jpg|jpeg|png)$/i, '.webp');
  };

  var STOPS = [
    { k: 'COLLECTION 01', t: 'العبايات', slug: 'women-abayas' },
    { k: 'COLLECTION 02', t: 'القمصان', slug: 'men-shirts' },
    { k: 'COLLECTION 03', t: 'الشنط والأحذية', slug: 'bags' }
  ];

  function mount(root, opts) {
    opts = opts || {};
    var base = opts.base || '';
    var R = {};

    root.innerHTML =
      '<div class="rh" id="rh">' +
        '<section class="rh-stage">' +
          '<div class="rh-copy" id="rhCopy">' +
            '<h1>على مقاسك.<br><span class="red">على مزاجك.</span></h1>' +
            '<p class="sub">٢٥٠ موديل من ١٢ براند مصري، بتتفصّل على مقاسك وتوصلك في ٢–٥ أيام.</p>' +
            '<div class="meta-row">' +
              '<span class="eyebrow ar"><i></i>مجموعة ٠١ — شتا ٢٠٢٦</span>' +
              '<button class="rh-chip" id="rhChip"><span class="dot"></span><span id="rhChipText">مقاسك؟ حدّده في ثانية</span></button>' +
            '</div>' +
          '</div>' +
          '<div class="rh-rack">' +
            '<div class="rh-rodwrap"><div class="rh-rod"></div></div>' +
            '<div class="rh-vp" id="rhVp"></div>' +
            '<div class="rh-info">' +
              '<div class="dots" id="rhDots"></div>' +
              '<div class="nm" id="rhNm"></div>' +
              '<div class="pr" id="rhPr"></div>' +
              '<div class="fit" id="rhFit" hidden>✓ بمقاسك</div>' +
            '</div>' +
            '<div class="rh-cta">' +
              '<a class="go" id="rhGo" href="' + base + '#/s">تسوّق دلوقتي ' + ARROW + '</a>' +
              '<span class="hint"><span class="bar"><span id="rhProg"></span></span> انزل — الستاند بيمشي معاك</span>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>' +
      '<div class="rh-sheet" id="rhSheet"><div class="box">' +
        '<h3>مقاسك</h3>' +
        '<p>اكتب طولك ووزنك مرة واحدة، ونعلّم على الستاند القطع اللي بمقاسك.</p>' +
        '<div class="fields">' +
          '<label>الطول (سم)<input id="rhH" type="number" inputmode="numeric" min="140" max="210" placeholder="176"></label>' +
          '<label>الوزن (كجم)<input id="rhW" type="number" inputmode="numeric" min="35" max="160" placeholder="78"></label>' +
        '</div>' +
        '<div class="acts">' +
          '<button class="btn btn-ink" id="rhGoFit">علّم على مقاسي</button>' +
          '<button class="btn btn-line" id="rhClose">إلغاء</button>' +
        '</div>' +
        '<div class="note">ده تقدير من الطول والوزن — الظبط النهائي في صفحة المقاسات.</div>' +
      '</div></div>';

    R.el = {
      journey: root.querySelector('#rh'),
      stage: root.querySelector('.rh-stage'),
      copy: root.querySelector('#rhCopy'),
      vp: root.querySelector('#rhVp'),
      dots: root.querySelector('#rhDots'),
      nm: root.querySelector('#rhNm'),
      pr: root.querySelector('#rhPr'),
      fitBadge: root.querySelector('#rhFit'),
      go: root.querySelector('#rhGo'),
      prog: root.querySelector('#rhProg'),
      chip: root.querySelector('#rhChip'),
      chipText: root.querySelector('#rhChipText'),
      sheet: root.querySelector('#rhSheet'),
      info: root.querySelector('.rh-info'),
      cta: root.querySelector('.rh-cta')
    };

    var items = [], nodes = [], step = 0, total = 1, cam = 0, camTarget = 0, drag = 0, dragVel = 0;
    var front = null, fit2 = null, raf = 0, running = true, lastCam = 0, swing = 0, faded = false;

    /* --------------------------------------------------------------- data */
    function start(picks) {
      var rail = (picks.rail || []).slice(0, 12);
      var html = '', ci = 0;
      rail.forEach(function (p, i) {
        if (i === 4 || i === 8 || i === 10) {
          var s = STOPS[ci++] || STOPS[0];
          html += '<div class="rh-card" data-card="1">' +
            '<span class="thread"></span>' +
            '<div class="sheet"><div class="k">' + esc(s.k) + '</div><h3>' + esc(s.t) + '</h3>' +
            '<a href="' + base + '#/c/' + esc(s.slug) + '">شوف القسم</a></div></div>';
        }
        var cols = (p.colors || []).slice(0, 4).map(function (c, k) {
          return '<button data-hex="' + esc(c.hex) + '" aria-label="' + esc(c.ar) + '" aria-pressed="' + (k === 0) + '" style="background:' + esc(c.hex) + '"></button>';
        }).join('');
        var off = p.cmp && p.cmp > p.price ? Math.round((1 - p.price / p.cmp) * 100) : 0;
        html += '<a class="rh-item" href="' + base + '#/p/' + esc(p.slug) + '" data-slug="' + esc(p.slug) + '"' +
          ' data-name="' + esc(p.name) + '" data-price="' + esc(money(p.price)) + '"' +
          ' data-colors="' + esc(JSON.stringify((p.colors || []).slice(0, 4))) + '"' +
          ' data-sizes="' + esc((p.sizes || []).join(',')) + '" data-rail="' + esc(railOf(p.img)) + '" data-photo="' + esc(p.img) + '">' +
          HOOK +
          '<div class="rh-tag"><span class="thread"></span><span class="paper">' + money(p.price) +
            (off ? ' <s>' + money(p.cmp) + '</s>' : '') + '</span></div>' +
          '<span class="shot">' +
            '<img class="show" src="' + esc(railOf(p.img)) + '" alt="' + esc(p.name) + '" loading="eager">' +
            '<img alt="" aria-hidden="true">' +
          '</span>' +
        '</a>';
      });
      R.el.vp.innerHTML = html;
      items = [].slice.call(R.el.vp.querySelectorAll('.rh-item'));
      nodes = [].slice.call(R.el.vp.querySelectorAll('.rh-item, .rh-card'));
      loadFit();
      setHh();
      fit();
      measure();
      loop();
    }

    /* ------------------------------------------------------------- layout */
    function setHh() {
      var j = R.el.journey;
      if (!j) return;
      /* measure from the journey itself, never from the sticky stage: once the
         stage is stuck its rect.top is 0 and --hh would become the scroll offset */
      var top = j.getBoundingClientRect().top + (global.scrollY || 0);
      R.el.journey.style.setProperty('--hh', Math.max(0, Math.round(top)) + 'px');
    }

    function fit() { setHh(); }

    var lastVW = -1;
    function measure(force) {
      var first = items[0];
      if (!first) return;
      if (!force && step > 4 && global.innerWidth === lastVW) return;
      var wf = first.offsetWidth || first.getBoundingClientRect().width || 0;
      if (!(wf > 4)) return;
      step = wf * 0.82;
      total = Math.max(step * nodes.length, step * 4);
      lastVW = global.innerWidth;
    }

    function wrap(v) {
      v = v % total;
      if (v > total / 2) v -= total;
      if (v < -total / 2) v += total;
      return v;
    }

    function layout() {
      if (!(step > 4) || !isFinite(cam)) { measure(true); return; }
      var wf = step / 0.82;
      var best = null, bestD = Infinity;
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var dx = wrap(i * step - cam);
        var at = Math.abs(dx) / step;
        var s = 1 / (1 + at * 0.42);
        var ty = Math.max(0, at < 0.5 ? -6 + at * 12 : at * 14 - 3);
        node.style.transform = 'translate3d(calc(-50% + ' + dx.toFixed(2) + 'px), ' + ty.toFixed(2) + 'px, 0) scale(' + s.toFixed(3) + ')';
        node.style.opacity = String(Math.max(0.88, 1 - at * 0.08).toFixed(3));
        node.style.zIndex = String(400 - Math.round(at * 40));
        if (node.classList.contains('rh-item')) {
          var tag = node.querySelector('.rh-tag');
          if (tag) {
            tag.style.setProperty('--side', dx < 0 ? '-1' : '1');
            tag.style.opacity = String(Math.max(0.18, 1 - Math.max(0, at - 0.45) * 0.75).toFixed(2));
          }
          if (Math.abs(dx) < bestD) { bestD = Math.abs(dx); best = node; }
        }
      }
      if (best && best !== front) {
        if (front) front.classList.remove('on');
        front = best;
        front.classList.add('on');
        paintFront();
      }
      /* price tags swing with the speed of the rail, then settle */
      var dv = cam - lastCam;
      lastCam = cam;
      swing = swing * 0.86 + dv * 1.6;
      var t = performance.now() / 1000;
      for (var k = 0; k < items.length; k++) {
        var tag = items[k].querySelector('.rh-tag');
        if (!tag) continue;
        var idle = reduced() ? 0 : Math.sin(t * 1.5 + k * 0.9) * 1.2;
        tag.style.transform = 'rotate(' + Math.max(-14, Math.min(14, swing + idle)).toFixed(2) + 'deg)';
      }
      void wf;
    }

    function paintFront() {
      if (!front) return;
      var d = front.dataset;
      var cols = [];
      try { cols = JSON.parse(d.colors || '[]'); } catch (e) { cols = []; }
      var hex = d.hex || (cols[0] && cols[0].hex) || '';
      R.el.nm.textContent = d.name || '';
      R.el.pr.textContent = d.price || '';
      R.el.dots.innerHTML = '';
      cols.forEach(function (c) {
        var b = document.createElement('button');
        b.dataset.hex = c.hex;
        b.style.background = c.hex;
        b.setAttribute('aria-label', c.ar || '');
        b.setAttribute('aria-pressed', String(c.hex === hex));
        b.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          swapColour(front, c.hex, b);
        });
        R.el.dots.appendChild(b);
      });
      R.el.go.href = base + '#/p/' + d.slug;
      var size = fit2 && fit2.size;
      R.el.fitBadge.hidden = !(size && (d.sizes || '').split(',').indexOf(size) >= 0);
    }

    /* ------------------------------------------------------------- colour */
    function swapColour(it, hex, btn) {
      var imgs = it.querySelectorAll('.shot img');
      var a = imgs[0], b = imgs[1];
      var showing = a.classList.contains('show') ? a : b;
      var hidden = showing === a ? b : a;
      var baseImg = it.dataset.rail || it.dataset.photo;
      var photo = it.dataset.photo || baseImg;
      var cols = [];
      try { cols = JSON.parse(it.dataset.colors || '[]'); } catch (e) { cols = []; }
      var firstHex = (cols[0] && cols[0].hex) || '';
      var want = String(hex || '').toLowerCase();
      var next = (firstHex && want === String(firstHex).toLowerCase()) ? baseImg
        : String(photo).replace(/\.(webp|jpg|jpeg|png)$/i, '') + '-c' + String(hex).replace('#', '').toLowerCase() + '.webp';
      it.dataset.hex = hex;
      if (hidden.getAttribute('src') === next) {
        hidden.classList.add('show'); showing.classList.remove('show');
      } else {
        hidden.onload = function () { hidden.classList.add('show'); showing.classList.remove('show'); hidden.onload = null; };
        hidden.onerror = function () { hidden.onload = null; };
        hidden.src = next;
      }
      if (it === front) paintFront();
    }

    /* ---------------------------------------------------------------- fit */
    function sizeFromFit(h, w) {
      var i = h < 160 ? 0 : h < 168 ? 1 : h < 176 ? 2 : h < 184 ? 3 : 4;
      var bmi = w / Math.pow(h / 100, 2);
      if (bmi >= 27 && i < 4) i++;
      if (bmi <= 19 && i > 0) i--;
      return SIZES[i];
    }

    function loadFit() {
      try { fit2 = JSON.parse(global.localStorage.getItem('tfk_fit') || 'null'); } catch (e) { fit2 = null; }
      paintFit();
    }

    function paintFit() {
      var size = fit2 && fit2.size;
      R.el.chip.classList.toggle('set', !!size);
      R.el.chipText.innerHTML = size ? 'مقاسك: <b>' + esc(size) + '</b>' : 'مقاسك؟ حدّده في ثانية';
      if (front) paintFront();
    }

    R.el.chip.addEventListener('click', function () {
      if (fit2) { fit2 = null; global.localStorage.removeItem('tfk_fit'); paintFit(); return; }
      R.el.sheet.classList.add('open');
      setTimeout(function () { root.querySelector('#rhH').focus(); }, 120);
    });
    root.querySelector('#rhClose').addEventListener('click', function () { R.el.sheet.classList.remove('open'); });
    root.querySelector('#rhGoFit').addEventListener('click', function () {
      var h = Number(root.querySelector('#rhH').value);
      var w = Number(root.querySelector('#rhW').value);
      if (!h || !w) return;
      fit2 = { h: h, w: w, size: sizeFromFit(h, w) };
      global.localStorage.setItem('tfk_fit', JSON.stringify(fit2));
      R.el.sheet.classList.remove('open');
      paintFit();
    });
    R.el.sheet.addEventListener('click', function (e) { if (e.target === R.el.sheet) R.el.sheet.classList.remove('open'); });

    /* -------------------------------------------------------------- motion */
    function progress() {
      var r = R.el.journey.getBoundingClientRect();
      var totalH = R.el.journey.offsetHeight - global.innerHeight;
      return totalH > 0 ? Math.min(1, Math.max(0, -r.top / totalH)) : 0;
    }

    var frameNo = 0, lastH = -1, lastCopyH = -1, frozenP = null;

    function loop() {
      raf = global.requestAnimationFrame(loop);
      if (!running) return;
      frameNo++;
      if (!(step > 4)) measure();
      if (frameNo % 15 === 0) {
        var h = R.el.stage.clientHeight, ch = R.el.copy.offsetHeight;
        if (h !== lastH || ch !== lastCopyH) {
          lastH = h; lastCopyH = ch;
          fit(); measure();
        }
      }
      var p = progress();
      var idle = reduced() ? 0 : Math.sin(performance.now() / 2400) * 7;
      camTarget = (frozenP !== null ? frozenP : p) * total + (frozenP !== null ? 0 : drag + idle);
      cam += (camTarget - cam) * 0.16;
      if (!reduced()) { drag += dragVel; dragVel *= 0.9; if (Math.abs(dragVel) < 0.02) dragVel = 0; }
      var nowFaded = p > 0.045;
      if (nowFaded !== faded) {
        faded = nowFaded;
        R.el.copy.classList.toggle('faded', faded);
        setTimeout(function () { fit(); measure(); }, 60);
        setTimeout(function () { fit(); measure(); }, 680);
      }
      R.el.prog.style.width = (10 + p * 90).toFixed(1) + '%';
      layout();
    }

    /* drag: bring the next piece forward */
    var down = false, downX = 0, lastMoveX = 0;
    R.el.vp.addEventListener('pointerdown', function (e) {
      down = true; downX = e.clientX; lastMoveX = e.clientX;
      dragVel = 0;
      R.el.vp.setPointerCapture && R.el.vp.setPointerCapture(e.pointerId);
    });
    R.el.vp.addEventListener('pointermove', function (e) {
      if (!down) return;
      var d = e.clientX - lastMoveX;
      lastMoveX = e.clientX;
      drag -= d;
      dragVel = -d * 0.55;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      R.el.vp.addEventListener(ev, function () { down = false; });
    });
    R.el.vp.addEventListener('click', function (e) {
      if (Math.abs(e.clientX - downX) > 6) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    global.addEventListener('resize', function () { setHh(); fit(); measure(); });
    document.addEventListener('visibilitychange', function () { running = !document.hidden; });

    /* ---------------------------------------------------------------- film */
    function film() {
      var q = new URLSearchParams(global.location.search);
      var speed = Number(q.get('speed') || 1);
      var startDelay = Number(q.get('delay') || 3000);
      var at = function (ms, fn) { setTimeout(fn, (startDelay + ms) * speed); };
      var scrollTo = function (pp, ms) {
        var totalH = R.el.journey.offsetHeight - global.innerHeight;
        var from = global.scrollY, to = pp * totalH, t0 = performance.now();
        var stepFn = function (now) {
          var k = Math.min(1, (now - t0) / ms);
          var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          global.scrollTo(0, from + (to - from) * e);
          if (k < 1) global.requestAnimationFrame(stepFn);
        };
        global.requestAnimationFrame(stepFn);
      };
      document.body.classList.add('film');
      try { global.localStorage.removeItem('tfk_fit'); } catch (e) {}
      fit2 = null; paintFit();
      at(1600, function () { var b = R.el.dots.querySelectorAll('button')[1]; if (b) b.click(); });
      at(3000, function () { var b = R.el.dots.querySelectorAll('button')[0]; if (b) b.click(); });
      at(4200, function () {
        R.el.chip.click();
        setTimeout(function () {
          root.querySelector('#rhH').value = '176';
          root.querySelector('#rhW').value = '78';
        }, 650);
      });
      at(6000, function () { root.querySelector('#rhGoFit').click(); });
      at(7400, function () { scrollTo(0.55, 5000); });
      at(13000, function () { scrollTo(1, 5200); });
    }


    /* deterministic film frame: ?t=<ms> renders the exact state at that moment */
    function filmAt(t) {
      document.body.classList.add('film');
      try { global.localStorage.removeItem('tfk_fit'); } catch (e) {}
      fit2 = null; paintFit();
      var ease = function (k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
      var totalH = R.el.journey.offsetHeight - global.innerHeight;
      var s = 0;
      if (t >= 7400) s = 0.55 * ease(Math.min(1, (t - 7400) / 5000));
      if (t >= 12400) s = 0.55;
      if (t >= 13000) s = 0.55 + 0.45 * ease(Math.min(1, (t - 13000) / 5200));
      global.scrollTo(0, s * totalH);
      var dots = R.el.dots.querySelectorAll('button');
      var ci = (t >= 1600 && t < 3000) ? 1 : 0;
      if (dots[ci]) dots[ci].click();
      if (t >= 4200 && t < 6000) {
        R.el.sheet.classList.add('open');
        if (t >= 4850) { root.querySelector('#rhH').value = '176'; root.querySelector('#rhW').value = '78'; }
      } else if (t >= 6000) {
        fit2 = { h: 176, w: 78, size: sizeFromFit(176, 78) };
        try { global.localStorage.setItem('tfk_fit', JSON.stringify(fit2)); } catch (e) {}
        paintFit();
      }
      measure();
      var p2 = progress();
      camTarget = p2 * total + drag; cam = camTarget;
      var f2 = p2 > 0.045;
      faded = f2; R.el.copy.classList.toggle('faded', f2);
      R.el.prog.style.width = (10 + p2 * 90).toFixed(1) + '%';
      layout();
    }
    R.filmAt = filmAt;
    R.state = function () { return { step: step, total: total, cam: cam, camTarget: camTarget, wf0: (items[0] ? items[0].offsetWidth : 0), rect0: (items[0] ? items[0].getBoundingClientRect().width : 0), n: nodes.length, vw: global.innerWidth }; };

    /* ---------------------------------------------------------------- boot */
    var picks = opts.picks;
    if (picks) {
      start(picks);
    } else {
      fetch(opts.picksUrl || 'data/hv-picks.json')
        .then(function (r) { return r.json(); })
        .then(start)
        .catch(function () { start({ rail: [] }); });
    }

    var qp = new URLSearchParams(global.location.search);
    if (qp.has('p')) {
      setTimeout(function () {
        var totalH = R.el.journey.offsetHeight - global.innerHeight;
        global.scrollTo(0, Number(qp.get('p')) * totalH);
      }, 350);
    }

    if (qp.has('cam')) {
      frozenP = Math.max(0, Math.min(1, Number(qp.get('cam')) || 0));
      document.body.classList.add('film');
      var ivc = setInterval(function () {
        if (document.querySelector('.rh-item')) {
          clearInterval(ivc);
          faded = frozenP > 0.045;
          R.el.copy.classList.toggle('faded', faded);
          cam = frozenP * total; layout();
        }
      }, 40);
    }
    if (qp.has('t')) {
      var tMs = Number(qp.get('t')) || 0;
      var tries = 0;
      var iv = setInterval(function () {
        tries++;
        if (document.querySelector('.rh-item') || tries > 80) {
          clearInterval(iv);
          filmAt(tMs);
          document.documentElement.setAttribute('data-t', String(tMs));
        }
      }, 40);
    }
    R.destroy = function () { running = false; cancelAnimationFrame(raf); };
    if (new URLSearchParams(global.location.search).has('film')) film();
    RailHome.__last = R;
    return R;
  }

  global.RailHome = { mount: mount };
})(window);
