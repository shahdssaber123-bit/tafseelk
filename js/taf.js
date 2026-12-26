/* ==========================================================================
   Tafseelk — rail theme behaviour (loaded after app.js)
   Replaces the home, catalogue and product pages with the new language and
   re-skins the shell. Cart, checkout, account and admin keep their logic from
   app.js and pick up the new styles from taf.css.
   ========================================================================== */
(function () {
  const A = window;               // globals from app.js
  const T = {};

  /* ------------------------------------------------------------ helpers */
  T.hexOf = (h) => String(h || '').replace('#', '').toLowerCase();
  T.colourImg = (p, colour) => {
    const base = (p.images && p.images[0] && p.images[0].url) || '';
    const first = p.colors && p.colors[0] ? T.hexOf(p.colors[0].hex) : '';
    const match = (p.colors || []).find(c => c.ar === colour || T.hexOf(c.hex) === T.hexOf(colour));
    const want = match ? T.hexOf(match.hex) : T.hexOf(colour);
    if (!base || !want || want === first) return base;
    return base.replace(/\.(webp|jpg|jpeg|png)$/i, '') + '-c' + want + '.webp';
  };
  T.railImg = (url) => String(url || '').replace(/(^|\/)img\//, '$1img/rail-').replace(/\.(webp|jpg|jpeg|png)$/i, '.webp');
  T.price = (p) => money(p.price);
  T.pct = (p) => (p.compare_at_price ? Math.round((1 - p.price / p.compare_at_price) * 100) : 0);
  T.kicker = (ar, en) => (isAr() ? ar : en);

  /* ------------------------------------------------------------ chrome */
  A.headerHTML = function () {
    const b = S.boot || {};
    const cats = (b.categories || []).slice(0, 5);
    const count = S.cart ? S.cart.count : (b.cart_count || 0);
    const me = S.me || b.me;
    return `
<div class="tk-bar"><div class="tk-row">
  <div class="tk-side">
    <span>${T.kicker('شحن لكل المحافظات', 'Nationwide delivery')}</span>
    <span>${T.kicker('الدفع عند الاستلام', 'Cash on delivery')}</span>
    <span>${T.kicker('استرجاع ١٤ يوم', '14-day returns')}</span>
  </div>
  <div class="tk-mid">${T.kicker('على مقاسك · على مزاجك', 'CUT TO FIT · MADE IN EGYPT')}</div>
  <div class="tk-side">
    <span>${T.kicker('١٢ براند مصري', '12 Egyptian brands')}</span>
    <span>${T.kicker('٢٥٠ موديل', '250 styles')}</span>
  </div>
</div></div>

<div class="tk-head" id="tkhead"><div class="wrap tk-head-in">
  <nav class="tk-nav">
    <a href="#/s">${T.kicker('الكتالوج', 'Collection')}</a>
    <a href="#/page/about" class="hide-sm">${T.kicker('عن تفصيلك', 'About')}</a>
    <a href="#/c/women" class="hide-sm">${T.kicker('نسائي', 'Women')}</a>
    <a href="#/c/men" class="hide-sm">${T.kicker('رجالي', 'Men')}</a>
  </nav>

  <a class="tk-logo" href="#/">
    <span class="word">${T.kicker('تفصيلك', 'TAFSEELK')}</span>
    <span class="sub">EGYPT · SINCE 2026</span>
  </a>

  <div class="tk-tools">
    <div class="tk-search" id="tksearch">
      <input id="q" type="search" placeholder="${T.kicker('دوّر…', 'Search…')}" autocomplete="off">
      <button class="icon-btn" id="tksearchbtn" aria-label="search">${ico('search')}</button>
      <div class="suggest hidden" id="suggest"></div>
    </div>
    <button class="icon-btn" data-act="lang" data-v="${isAr() ? 'en' : 'ar'}" title="AR / EN">
      <span style="font-family:var(--f-lat);font-size:9px;letter-spacing:.1em">${isAr() ? 'EN' : 'ع'}</span>
    </button>
    <button class="icon-btn" data-act="account" aria-label="${T.kicker('حسابي', 'Account')}">${ico('user')}</button>
    <a class="icon-btn" href="#/account/wishlist" aria-label="${T.kicker('المفضلة', 'Wishlist')}">${ico('heart')}</a>
    <a class="icon-btn" href="#/cart" aria-label="${T.kicker('الحقيبة', 'Bag')}">${ico('bag')}${count ? `<span class="count">${count}</span>` : ''}</a>
  </div>
</div></div>`;
  };

  A.footerHTML = function () {
    return `
<footer class="tk-foot"><div class="wrap">
  <div class="foot-grid">
    <div class="foot-brand">
      <div class="word">${T.kicker('تفصيلك', 'TAFSEELK')}</div>
      <p>${T.kicker('عبايات وجلابيب وفساتين وقمصان وأحذية من ورش وبراندات مصرية. خامات حقيقية، مقاسات مظبوطة، وشحن لكل محافظات مصر.',
        'Abayas, galabeyas, dresses, shirts and shoes from Egyptian workshops. Real fabrics, honest sizing, delivery across Egypt.')}</p>
    </div>
    <div class="foot-col">
      <div class="kicker foot-h">${T.kicker('تسوق', 'Shop')}</div>
      <a href="#/c/women">${T.kicker('نسائي', 'Women')}</a>
      <a href="#/c/men">${T.kicker('رجالي', 'Men')}</a>
      <a href="#/c/kids">${T.kicker('أطفال', 'Kids')}</a>
      <a href="#/c/bags">${T.kicker('شنط', 'Bags')}</a>
    </div>
    <div class="foot-col">
      <div class="kicker foot-h">${T.kicker('مساعدة', 'Help')}</div>
      <a href="#/page/shipping">${T.kicker('الشحن والتوصيل', 'Shipping')}</a>
      <a href="#/page/returns">${T.kicker('الاسترجاع', 'Returns')}</a>
      <a href="#/page/sizes">${T.kicker('دليل المقاسات', 'Size guide')}</a>
      <a href="#/page/contact">${T.kicker('كلمنا', 'Contact')}</a>
    </div>
    <div class="foot-col">
      <div class="kicker foot-h">${T.kicker('عننا', 'Company')}</div>
      <a href="#/page/about">${T.kicker('عن تفصيلك', 'About')}</a>
      <a href="#/account/orders">${T.kicker('تتبع الطلب', 'Track order')}</a>
      <a href="#/admin">${T.kicker('لوحة التحكم', 'Admin')}</a>
    </div>
  </div>
  <div class="foot-base">
    <span>${T.kicker('اتعمل في مصر · القاهرة', 'MADE IN EGYPT · CAIRO')}</span>
    <span>${T.kicker('© ٢٠٢٦ تفصيلك', '© 2026 TAFSEELK')}</span>
  </div>
</div></footer>`;
  };

  A.shell = function (inner, activeCat, opts) {
    return `${A.headerHTML(activeCat)}<main>${inner}</main>${A.footerHTML()}`;
  };

  /* ------------------------------------------------------------ product card */
  A.productCard = function (p, eager) {
    const off = T.pct(p);
    return `<a class="card" href="#/p/${p.slug}">
      <span class="shot">
        <img src="${p.image}" alt="${esc(nm(p))}" ${eager ? '' : 'loading="lazy"'}>
        ${off ? `<span class="badge sale">−${off}%</span>` : (p.is_flash ? `<span class="badge">${T.kicker('جديد', 'New')}</span>` : '')}
        <button class="fav" data-act="wish" data-id="${p.id}" aria-label="wishlist">${ico('heart')}</button>
      </span>
      <span class="info">
        <span class="brand">${esc(isAr() ? p.brand.ar : p.brand.en)}</span>
        <span class="name">${esc(nm(p))}</span>
        <span class="price">${money(p.price)}${p.compare_at_price ? `<s>${money(p.compare_at_price)}</s>` : ''}</span>
      </span>
    </a>`;
  };

  /* ------------------------------------------------------------ home */
  A.renderHome = async function () {
    const h = await api('/home');
    const railItems = [...h.best, ...h.fresh].slice(0, 14);
    const newIn = h.fresh.slice(0, 8);
    const hanger = `<svg class="hanger" viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M32 11c0-4 3-6.5 6.4-6.5 3.2 0 5.6 2.1 5.6 5.1 0 2.9-2 4.2-4.2 5.2l-1.2.6"/>
      <path d="M32 15.4 7 30.6h50L32 15.4z"/></svg>`;

    const rail = railItems.map((p, i) => `
      <a class="rail-item${i === 0 ? ' is-on' : ''}" href="#/p/${p.slug}" data-i="${i}">
        ${hanger}
        <img class="rail-shot" src="${T.railImg(p.image)}" alt="${esc(nm(p))}"
             onerror="this.onerror=null;this.src='${p.image}'" loading="${i < 4 ? 'eager' : 'lazy'}">
        <div class="rail-cap-row"><span class="rail-pill">${T.kicker('تسوق', 'Shop')} <b>${money(p.price)}</b></span></div>
        <div class="rail-meta"><span class="nm">${esc(nm(p))}</span>${esc(isAr() ? p.brand.ar : p.brand.en)}</div>
      </a>`).join('');

    const html = `
<section class="hero"><div class="wrap">
  <div class="hero-top">
    <span>${T.kicker('مجموعة ٠١ — شتا ٢٠٢٦', 'COLLECTION 01 — WINTER 2026')}</span>
    <span>${T.kicker('٢٥٠ موديل · ١٢ براند', '250 STYLES · 12 BRANDS')}</span>
  </div>
  <h1>${T.kicker('على مقاسك.', 'CUT TO FIT.')} <em>${T.kicker('على مزاجك.', 'MADE FOR YOU.')}</em></h1>
  <p class="hero-sub">${T.kicker('عبايات وجلابيب وفساتين وقمصان وأحذية وشنط من ورش وبراندات مصرية، بتتفصل على مقاسك وبتوصل لباب البيت في ٢–٥ أيام عمل.',
    'Abayas, galabeyas, dresses and shirts from Egyptian workshops, cut to fit and delivered to your door in 2–5 working days.')}</p>
  <span class="hero-hint"><i></i>${T.kicker('اسحب الستاند وشوف القطع', 'DRAG THE RAIL TO BROWSE')}</span>
</div></section>

<section class="rail-sec"><div class="wrap"><div class="rail-shell">
  <div class="rod"></div>
  <div class="rail-track" id="railtrack">${rail}</div>
</div></div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head">
    <h2>${T.kicker('وصل حديثاً', 'New in')}</h2>
    <a class="more" href="#/s">${T.kicker('شوف الكل', 'See all')}</a>
  </div>
  <div class="grid g4">${newIn.map((p, i) => A.productCard(p, i < 4)).join('')}</div>
</div></section>

<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head"><h2>${T.kicker('تسوق بالقسم', 'Shop by category')}</h2></div>
  <div class="cat-strip">
    ${h.categories.slice(0, 14).map(c => `<a href="#/c/${c.slug}">${esc(nm(c))}<b>${c.count}</b></a>`).join('')}
  </div>
</div></section>`;

    document.getElementById('app').innerHTML = A.shell(html, null);
    T.initRail();
    T.initChrome();
    window.scrollTo(0, 0);
  };

  /* ------------------------------------------------------------ catalogue */
  A.renderCatalog = async function () {
    const { parts, q } = parseHash();
    const slug = parts[1] || '';
    const params = new URLSearchParams();
    if (slug) params.set('category', slug);
    ['q', 'brand', 'size', 'color', 'min', 'max', 'sort', 'deals', 'in_stock', 'page'].forEach(k => { if (q[k]) params.set(k, q[k]); });
    params.set('perPage', '12');
    const r = await api('/products?' + params.toString());
    const cats = (S.boot && S.boot.categories) || [];
    const cat = cats.find(c => c.slug === slug);
    const sub = (cat && cat.children) || [];
    const title = cat ? nm(cat) : (q.q ? `«${q.q}»` : T.kicker('كل الرف', 'The whole rail'));

    const chip = (k, v, label, on) => `<button data-act="facet-set" data-k="${k}" data-v="${esc(v)}" class="${on ? 'on' : ''}">${esc(label)}</button>`;
    const has = (k, v) => String(q[k] || '').split(',').filter(Boolean).includes(String(v));

    const html = `
<div class="wrap">
  <div class="cat-head">
    <h1>${esc(title)}</h1>
    <div class="sub">${num(r.total)} ${T.kicker('قطعة', 'pieces')}${cat && sub.length ? ' · ' + sub.map(s => esc(nm(s))).slice(0, 4).join(' · ') : ''}</div>
  </div>
  <div class="cat-tools">
    <span class="count">${T.kicker('عرض', 'Showing')} ${r.items.length} / ${num(r.total)}</span>
    <div style="display:flex;gap:10px;align-items:center">
      <button class="fbtn" data-act="toggle-filters">${T.kicker('الفلاتر', 'Filters')}</button>
      <select data-act="sort">
        ${[['popular', T.kicker('الأكثر مبيعاً', 'Most popular')], ['newest', T.kicker('الأحدث', 'Newest')], ['price_asc', T.kicker('السعر: من الأقل', 'Price: low to high')], ['price_desc', T.kicker('السعر: من الأعلى', 'Price: high to low')], ['discount', T.kicker('أعلى خصم', 'Biggest discount')]]
          .map(([v, l]) => `<option value="${v}" ${q.sort === v ? 'selected' : ''}>${l}</option>`).join('')}
      </select>
    </div>
  </div>
  <div class="cat-layout">
    <aside class="filters">
      <h4>${T.kicker('البراند', 'Brand')}</h4>
      ${r.facets.brands.slice(0, 10).map(b => `<label><input type="checkbox" data-act="facet" data-k="brand" data-v="${b.slug}" ${has('brand', b.slug) ? 'checked' : ''}> ${esc(isAr() ? b.name_ar : b.name_en)} <span style="color:var(--muted);font-size:10px">${b.n}</span></label>`).join('')}
      <h4>${T.kicker('المقاس', 'Size')}</h4>
      <div class="chips">${r.facets.sizes.map(s => chip('size', s.size, sname(s.size), has('size', s.size))).join('')}</div>
      <h4>${T.kicker('اللون', 'Colour')}</h4>
      <div class="chips">${r.facets.colors.slice(0, 12).map(c => chip('color', c.color_ar, cname(c.color_ar), has('color', c.color_ar))).join('')}</div>
      ${(q.brand || q.size || q.color || q.min || q.max || q.deals) ? `<p style="margin-top:16px"><a href="#/c/${slug}" class="more">${T.kicker('مسح الفلاتر', 'Clear filters')}</a></p>` : ''}
    </aside>
    <div>
      ${r.items.length ? `<div class="grid">${r.items.map(p => A.productCard(p)).join('')}</div>` : `<p style="padding:40px 0;color:var(--muted)">${T.kicker('مفيش نتايج مطابقة', 'No matching pieces')}</p>`}
      ${r.pages > 1 ? `<div class="pager">${Array.from({ length: r.pages }, (_, i) => `<button data-act="page" data-v="${i + 1}" class="${r.page === i + 1 ? 'on' : ''}">${i + 1}</button>`).join('')}</div>` : ''}
    </div>
  </div>
</div>`;
    document.getElementById('app').innerHTML = A.shell(html, slug);
    T.initChrome();
    window.scrollTo(0, 0);
  };

  /* ------------------------------------------------------------ product page */
  A.renderProduct = async function (slug) {
    const p = await api('/products/' + slug);
    const dq = parseHash().q || {};
    const wantColor = dq.color && p.colors.find(c => c.ar === dq.color) ? dq.color : p.colors[0].ar;
    const wantSize = dq.size && p.sizes.includes(dq.size) ? dq.size : null;
    S.pdp = { p, size: wantSize, color: wantColor, qty: 1, img: 0, gov: 1 };
    const firstHex = T.hexOf(p.colors[0].hex);
    const photo = T.colourImg(p, p.colors[0].hex);

    const html = `
<div class="wrap">
  <div class="pdp-top">
    <a href="#/" id="backrail">${T.kicker('→ رجوع للستاند', '← BACK TO THE RAIL')}</a>
    <span>${T.kicker('تفصيلك / ', 'TAFSEELK / ')}${esc(isAr() ? p.category.ar : p.category.en)} · ${T.kicker('قطعة', 'PIECE')} ${String(p.id).padStart(2, '0')}</span>
  </div>

  <div class="pdp">
    <div class="gallery">
      <div class="shot-frame">
        <div class="tags">
          ${p.discount ? `<span class="acc">−${p.discount}%</span>` : `<span>${T.kicker('جديد', 'New')}</span>`}
          <span id="tagColor">${cname(p.colors[0].ar)}</span>
        </div>
        <span class="zoom-ico">${ico('eye')}</span>
        <img id="mainimg" src="${photo}" alt="${esc(nm(p))}">
      </div>
      <div class="shot-note" id="shotNote">${T.kicker('صورة المنتج', 'Product photo')}</div>
    </div>

    <div class="pdp-info">
      <div class="pdp-crumb">
        <span class="kicker">/ ${esc(isAr() ? p.brand.ar : p.brand.en)} — ${esc(isAr() ? p.category.ar : p.category.en)}</span>
        <span class="stock-pill" id="stockPill">${T.kicker('متوفر', 'In stock')}</span>
      </div>
      <h1>${esc(nm(p))}</h1>
      <div class="pdp-sub">${esc(isAr() ? p.brand.ar : p.brand.en)} · ${esc(isAr() ? p.fabric_ar : p.fabric_en)}</div>

      <div class="pdp-price-row">
        <div>
          <span class="now">${money(p.price)}</span>
          ${p.compare_at_price ? `<span class="was">${money(p.compare_at_price)}</span><span class="save">${T.kicker('وفّر', 'Save')} ${p.discount}%</span>` : ''}
        </div>
        <span class="kicker">${num(p.sold)} ${T.kicker('قطعة اتباعت', 'sold')}</span>
      </div>

      <div class="opt">
        <div class="lbl"><span>${T.kicker('اللون', 'Colour')}: <b id="colorName">${cname(p.colors[0].ar)}</b></span><span>${p.colors.length} ${T.kicker('لون', 'colours')}</span></div>
        <div class="colors">
          ${p.colors.map(c => `<button class="color-dot ${c.ar === S.pdp.color ? 'on' : ''}" style="background:${esc(c.hex)}" title="${esc(cname(c.ar))}" data-act="color" data-v="${esc(c.ar)}"></button>`).join('')}
        </div>
      </div>

      <div class="opt">
        <div class="lbl"><span>${T.kicker('المقاس', 'Size')}</span><a href="#/page/sizes" data-act="size-guide" style="color:var(--muted);text-decoration:none">${T.kicker('دليل المقاسات', 'Size guide')}</a></div>
        <div class="sizes" id="sizes">
          ${p.sizes.map(s => `<button class="size" data-act="size" data-v="${esc(s)}">${esc(sname(s))}</button>`).join('')}
        </div>
      </div>

      <div class="opt" style="display:flex;align-items:center;justify-content:space-between;gap:14px">
        <div class="lbl" style="margin:0"><span>${T.kicker('الكمية', 'Quantity')}</span></div>
        <div class="qty"><button data-act="qty" data-v="-1">−</button><span id="qtyv">1</span><button data-act="qty" data-v="1">+</button></div>
      </div>

      <p class="pdp-desc">${esc(isAr() ? p.description_ar : p.description_en)}</p>

      <div class="pdp-buy">
        <button class="btn cta" data-act="add-cart">${ico('bag')} ${T.kicker('ضيف للحقيبة', 'ADD TO BAG')} — ${money(p.price)}</button>
      </div>
      <div class="stock-note" id="stocknote"><span class="dot"></span><span>${T.kicker('متوفر في المخزن', 'In stock')}</span></div>

      <div class="pdp-facts">
        <span>${ico('truck')} ${T.kicker('شحن لكل المحافظات', 'Delivery nationwide')}</span>
        <span>${ico('cash')} ${T.kicker('الدفع عند الاستلام', 'Cash on delivery')}</span>
        <span>${ico('refresh')} ${T.kicker('استرجاع ١٤ يوم', '14-day returns')}</span>
        <span>${ico('shield')} ${T.kicker('خامات أصلية', 'Real fabrics')}</span>
      </div>

      <div class="delivery">
        <div class="row">${ico('pin')} <span>${T.kicker('التوصيل لـ', 'Deliver to')}</span>
          <select data-act="gov">${(S.boot.governorates || []).map(g => `<option value="${g.id}">${esc(isAr() ? g.name_ar : g.name_en)}</option>`).join('')}</select>
        </div>
        <div class="row" id="etarow">${ico('clock')} <span id="eta">${T.kicker('التوصيل المتوقع', 'Estimated delivery')}: 2–5 ${T.kicker('أيام عمل', 'working days')}</span></div>
      </div>

      <div class="acc">
        <details open><summary>${T.kicker('تفاصيل المنتج', 'Details')}</summary><div class="body">${esc(isAr() ? p.description_ar : p.description_en)}</div></details>
        <details><summary>${T.kicker('الخامة', 'Fabric')}</summary><div class="body">${esc(isAr() ? p.fabric_ar : p.fabric_en)}</div></details>
        <details><summary>${T.kicker('العناية', 'Care')}</summary><div class="body">${esc(isAr() ? p.care_ar : p.care_en)}</div></details>
        <details><summary>${T.kicker('الشحن والاسترجاع', 'Shipping & returns')}</summary><div class="body">${T.kicker('شحن لكل محافظات مصر خلال ٢–٥ أيام عمل، والدفع عند الاستلام متاح. الاسترجاع خلال ١٤ يوم من التسليم بشرط إن القطعة ما اتلبستش والتابلوه موجود.',
          'Delivery across Egypt in 2–5 working days with cash on delivery. Returns within 14 days of delivery, unworn with tags attached.')}</div></details>
      </div>

      <div class="pdp-links">
        <a href="#/page/sizes">${T.kicker('دليل المقاسات', 'Size chart')}</a>
        <a href="#/page/shipping">${T.kicker('الشحن والاسترجاع', 'Shipping & returns')}</a>
      </div>
    </div>
  </div>

  <div class="mobile-buy">
    <div class="mb-price"><b>${money(p.price)}</b></div>
    <button class="btn mb-add" data-act="add-cart">${T.kicker('ضيف للحقيبة', 'Add to bag')}</button>
  </div>

  ${p.related.length ? `<section class="sec"><div class="sec-head"><h2>${T.kicker('ممكن يعجبك كمان', 'You may also like')}</h2></div><div class="grid g4">${p.related.slice(0, 4).map(x => A.productCard(x)).join('')}</div></section>` : ''}
</div>`;

    document.getElementById('app').innerHTML = A.shell(html, p.category.slug);
    T.initChrome();
    A.updatePdp();
    window.scrollTo(0, 0);
  };

  /* keep the new PDP in sync with the selected colour / size */
  A.updatePdp = function () {
    const st = S.pdp;
    if (!st) return;
    const p = st.p;
    const img = document.getElementById('mainimg');
    const src = T.colourImg(p, st.color);
    if (img && img.getAttribute('src') !== src) {
      img.onerror = () => { img.onerror = null; img.src = p.images[0].url; };
      img.src = src;
    }
    const first = T.hexOf(p.colors[0].hex);
    const isPhoto = T.hexOf(st.color) === first;
    const note = document.getElementById('shotNote');
    if (note) note.textContent = isPhoto ? T.kicker('صورة المنتج', 'Product photo') : T.kicker('صورة اللون تقريبية', 'Colour preview');
    const tag = document.getElementById('tagColor');
    if (tag) tag.textContent = cname(st.color);
    document.querySelectorAll('.color-dot').forEach(b => b.classList.toggle('on', b.dataset.v === st.color));
    const cn = document.getElementById('colorName');
    if (cn) cn.textContent = cname(st.color);
    const qv = document.getElementById('qtyv');
    if (qv) qv.textContent = st.qty;
    document.querySelectorAll('#sizes .size').forEach(b => {
      const stock = p.variants.filter(v => v.size === b.dataset.v && v.color_ar === st.color).reduce((s, v) => s + v.stock, 0);
      b.classList.toggle('out', stock === 0);
      b.classList.toggle('on', b.dataset.v === st.size);
    });
    const stock = p.variants.filter(v => v.color_ar === st.color).reduce((s, v) => s + v.stock, 0);
    const noteEl = document.getElementById('stocknote');
    if (noteEl) {
      noteEl.className = 'stock-note' + (stock === 0 || stock < 6 ? ' low' : '');
      noteEl.innerHTML = `<span class="dot"></span><span>${stock === 0 ? T.kicker('خلص من المخزن', 'Out of stock') : stock < 6 ? `${T.kicker('باقي', 'Only')} ${stock} ${T.kicker('قطع', 'left')}` : T.kicker('متوفر في المخزن', 'In stock')}</span>`;
    }
    const pill = document.getElementById('stockPill');
    if (pill) pill.textContent = stock === 0 ? T.kicker('خلص', 'Sold out') : T.kicker('متوفر', 'In stock');
    const gov = (S.boot.governorates || []).find(g => String(g.id) === String(st.gov)) || (S.boot.governorates || [])[0];
    const eta = document.getElementById('eta');
    if (eta && gov) eta.textContent = `${T.kicker('التوصيل المتوقع', 'Estimated delivery')}: ${gov.delivery_days_min}–${gov.delivery_days_max} ${T.kicker('أيام عمل', 'working days')} · ${money(gov.shipping_fee)}`;
  };

  /* ------------------------------------------------------------ interactions */
  T.initChrome = function () {
    const head = document.getElementById('tkhead');
    if (head) {
      const onScroll = () => head.classList.toggle('scrolled', window.scrollY > 8);
      onScroll();
      window.removeEventListener('scroll', T._scroll);
      T._scroll = onScroll;
      window.addEventListener('scroll', T._scroll, { passive: true });
    }
    const box = document.getElementById('tksearch');
    const btn = document.getElementById('tksearchbtn');
    if (box && btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        box.classList.toggle('open');
        if (box.classList.contains('open')) box.querySelector('input').focus();
      });
    }
  };

  T.initRail = function () {
    const track = document.getElementById('railtrack');
    if (!track) return;
    let down = false, startX = 0, startLeft = 0, moved = 0;
    track.addEventListener('pointerdown', (e) => {
      down = true; moved = 0; startX = e.clientX; startLeft = track.scrollLeft;
      track.classList.add('dragging');
    });
    track.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      track.scrollLeft = startLeft - dx;
    });
    const up = () => { down = false; track.classList.remove('dragging'); };
    track.addEventListener('pointerup', up);
    track.addEventListener('pointerleave', up);
    track.addEventListener('pointercancel', up);
    track.addEventListener('click', (e) => { if (moved > 6) e.preventDefault(); }, true);
    // mark the item nearest the centre as active
    const markActive = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = null, bestD = Infinity;
      track.querySelectorAll('.rail-item').forEach((el) => {
        const c = el.offsetLeft + el.offsetWidth / 2;
        const d = Math.abs(c - mid);
        if (d < bestD) { bestD = d; best = el; }
      });
      track.querySelectorAll('.rail-item').forEach(el => el.classList.toggle('is-on', el === best));
    };
    track.addEventListener('scroll', () => { window.clearTimeout(T._railT); T._railT = window.setTimeout(markActive, 90); }, { passive: true });
    markActive();
  };

  /* after every route the shell changes: re-bind chrome */
  const _route = A.route;
  if (typeof _route === 'function') {
    A.route = function () { const r = _route.apply(this, arguments); T.initChrome(); return r; };
  }
  window.addEventListener('hashchange', () => window.setTimeout(T.initChrome, 60));
  document.addEventListener('DOMContentLoaded', () => window.setTimeout(T.initChrome, 60));
})();
