/* Tafseelk static data layer — runs the whole store in the browser.
   Base catalogue comes from /data/store.json (exported from SQLite);
   every mutation is kept in localStorage so it survives reloads. */
(function () {
  const LS = 'tfk_overlay_v2';
  const DEMO_CUSTOMER_PW = 'tafseelk123';
  const DEMO_ADMIN_PW = 'Tafseelk@2026';
  let D = null, O = null;

  const emptyOverlay = () => ({
    cart: { items: [], promo: null },
    orders: [], nextOrderId: 5000,
    stock: {}, edits: {}, statuses: {}, returns: [], reviews: [],
    wishlists: [], addresses: [], addressDeletes: [], promos: [], promoOff: {},
    cats: [], catOff: {}, session: { customer: null, admin: null },
    promoUsed: {}, seq: {},
  });
  function load() {
    try { O = Object.assign(emptyOverlay(), JSON.parse(localStorage.getItem(LS) || '{}')); }
    catch (e) { O = emptyOverlay(); }
  }
  const save = () => localStorage.setItem(LS, JSON.stringify(O));
  const money = (n) => Math.round((Number(n) || 0) * 100) / 100;
  const fail = (msg, extra) => { const e = new Error(msg); e.data = Object.assign({ error: msg }, extra || {}); e.status = 400; throw e; };

  const brandOf = (p) => D.brands.find(b => b.id === p.brand);
  const catOf = (p) => D.categories.find(c => c.id === p.cat);
  const variantsOf = (p) => p.v.map(v => Object.assign({}, v, { q: Math.max(0, v.q + (O.stock[v.id] || 0)) }));
  const productOf = (id) => {
    const p = D.products.find(x => x.id === Number(id));
    if (!p) return null;
    const e = O.edits[p.id] || {};
    const merged = Object.assign({}, p, e);
    merged.v = variantsOf(p);
    merged.rating = e.rating !== undefined ? e.rating : p.rating;
    merged.rc = e.rc !== undefined ? e.rc : p.rc;
    return merged;
  };
  const allProducts = () => D.products.map(p => productOf(p.id));
  const stockOf = (p) => p.v.reduce((s, v) => s + v.q, 0);

  const card = (p) => {
    const b = brandOf(p), c = catOf(p);
    return {
      id: p.id, slug: p.slug, name_ar: p.name_ar, name_en: p.name_en,
      price: p.price, compare_at_price: p.cmp, discount: p.cmp ? Math.round((1 - p.price / p.cmp) * 100) : 0,
      rating: p.rating, rating_count: p.rc, sold: p.sold, is_flash: !!p.flash, flash_ends_at: p.fend, created_at: p.created,
      brand: { ar: b.ar, en: b.en, slug: b.slug }, category: { ar: c.ar, en: c.en, slug: c.slug },
      image: p.im[0], in_stock: stockOf(p) > 0, stock: stockOf(p),
      colors: [...new Set(p.v.map(v => v.c))], color_hexes: [...new Set(p.v.map(v => v.h))],
    };
  };
  const SIZE_ORDER = ['XS','S','M','L','XL','XXL'];
  function sizeRank(s) {
    const i = SIZE_ORDER.indexOf(s);
    if (i >= 0) return i;
    const n = parseFloat(String(s).replace(/[^0-9.]/g, ''));
    if (!isNaN(n)) return 100 + n;
    return 999;
  }
  const sortCards = (list, sort) => {
    const s = { price_asc: (a, b) => a.price - b.price, price_desc: (a, b) => b.price - a.price, newest: (a, b) => new Date(b.created_at) - new Date(a.created_at), popular: (a, b) => b.sold - a.sold, rating: (a, b) => b.rating - a.rating, discount: (a, b) => b.discount - a.discount }[sort] || ((a, b) => b.sold - a.sold);
    return list.sort(s);
  };

  // ---------------------------------------------------------------- cart
  const cartItems = () => O.cart.items.map(it => {
    const p = productOf(it.productId);
    const v = p ? p.v.find(x => x.id === it.variantId) : null;
    if (!p || !v) return null;
    return { id: it.variantId, quantity: it.qty, unit_price: p.price, variant_id: v.id, size: v.s, color_ar: v.c, color_hex: v.h, stock: v.q, product_id: p.id, slug: p.slug, name_ar: p.name_ar, name_en: p.name_en, brand_ar: brandOf(p).ar, img: p.im[0] };
  }).filter(Boolean);
  function cartState(govId) {
    const items = cartItems();
    const subtotal = money(items.reduce((s, i) => s + i.unit_price * i.quantity, 0));
    const promo = O.cart.promo ? D.promos.concat(O.promos).find(p => p.code === O.cart.promo) : null;
    let discount = 0, freeShip = false, promoError = null;
    if (promo) {
      const now = new Date().toISOString();
      if (promo.active === 0 || O.promoOff[promo.code]) promoError = 'expired';
      else if (now < promo.start || now > promo.end) promoError = 'expired';
      else if (subtotal < promo.min) promoError = 'min_total';
      else if (promo.type === 'percent') discount = Math.min(money(subtotal * promo.value / 100), promo.max || Infinity);
      else if (promo.type === 'fixed') discount = Math.min(promo.value, subtotal);
      else if (promo.type === 'shipping') freeShip = true;
    }
    const gov = govId ? D.governorates.find(g => g.id === Number(govId)) : null;
    const shipping = !gov ? null : (freeShip || subtotal >= 1500 ? 0 : gov.fee);
    return {
      id: 1, items, subtotal, discount: money(discount),
      promo: promo ? { code: promo.code, type: promo.type, value: promo.value, description_ar: promo.ar, description_en: promo.en } : null,
      promo_error: promoError, shipping, shipping_fee_base: gov ? gov.fee : null, cod_fee: gov ? gov.cod : 0,
      governorate: gov, free_shipping_threshold: 1500, total: money(subtotal - discount + (shipping || 0)),
      count: items.reduce((s, i) => s + i.quantity, 0),
    };
  }
  const setQty = (variantId, qty) => {
    const v = variantsOf(productOf(cartItems().find(i => i.variant_id === variantId)?.product_id || 0)).find(x => x.id === variantId);
    const ex = O.cart.items.find(i => i.variantId === variantId);
    if (qty <= 0) { O.cart.items = O.cart.items.filter(i => i.variantId !== variantId); save(); return; }
    const stock = ex ? (productOf(ex.productId).v.find(x => x.id === variantId) || {}).q || 0 : 0;
    if (qty > stock) fail('insufficient_stock', { available: stock });
    if (ex) ex.qty = qty; else O.cart.items.push({ variantId, productId: 0, qty });
    save();
  };

  // ---------------------------------------------------------------- orders
  const allOrders = () => D.orders.concat(O.orders).map(o => Object.assign({}, o, { status: O.statuses[o.id] || o.status }));
  const orderItems = (id) => D.items.concat(O.items || []).filter(i => i.o === id);
  const orderEvents = (id) => D.events.concat(O.events || []).filter(e => e.o === id);
  const orderShipment = (id) => D.shipments.concat(O.shipments || []).find(s => s.o === id);
  const orderPayment = (id) => D.payments.concat(O.payments || []).find(p => p.o === id);
  const pushEvent = (orderId, status, ar, en) => {
    O.events = O.events || [];
    O.events.push({ id: 900000 + O.events.length, o: orderId, s: status, ar, en, at: new Date().toISOString() });
  };

  // ---------------------------------------------------------------- router
  async function handle(path, opts = {}) {
    if (!D) { D = await (await fetch('data/store.json')).json(); load(); }
    const method = (opts.method || 'GET').toUpperCase();
    const body = opts.body || {};
    const [p, query] = path.split('?');
    const q = Object.fromEntries(new URLSearchParams(query || ''));
    const seg = p.split('/').filter(Boolean);
    const me = O.session.customer ? D.customers.find(c => c.id === O.session.customer) : null;
    const admin = O.session.admin ? D.admins.find(a => a.id === O.session.admin) : null;
    const needUser = () => { if (!me) fail('login_required'); return me; };
    const needAdmin = () => { if (!admin) fail('admin_required'); return admin; };

    // ---------------- bootstrap / catalogue
    if (p === '/bootstrap') {
      return {
        categories: D.categories.filter(c => !c.parent).map(c => ({ id: c.id, slug: c.slug, name_ar: c.ar, name_en: c.en, children: D.categories.filter(k => k.parent === c.id).map(k => ({ id: k.id, slug: k.slug, name_ar: k.ar, name_en: k.en })) })),
        brands: D.brands.map(b => ({ slug: b.slug, name_ar: b.ar, name_en: b.en, tagline_ar: b.tag_ar, tagline_en: b.tag_en })),
        governorates: D.governorates.map(g => ({ id: g.id, slug: g.slug, name_ar: g.ar, name_en: g.en, shipping_fee: g.fee, cod_fee: g.cod, delivery_days_min: g.dmin, delivery_days_max: g.dmax })),
        promo_hints: D.promos.filter(x => x.active).map(x => ({ code: x.code, description_ar: x.ar, description_en: x.en, min_order_total: x.min, type: x.type, value: x.value })),
        me: me ? { id: me.id, full_name: me.name, email: me.email, phone: me.phone } : null,
        cart_count: O.cart.items.reduce((s, i) => s + i.qty, 0),
        settings: { free_shipping_threshold: 1500, currency: 'EGP' },
      };
    }
    if (p === '/home') {
      const cards = allProducts().map(card);
      const cats = D.categories.filter(c => c.parent).map(c => ({
        id: c.id, slug: c.slug, name_ar: c.ar, name_en: c.en,
        count: cards.filter(p => p.category.slug === c.slug).length,
        image: (cards.filter(p => p.category.slug === c.slug).sort((a, b) => b.rating - a.rating)[0] || {}).image,
      }));
      const brands = D.brands.slice(0, 8).map(b => ({ slug: b.slug, name_ar: b.ar, name_en: b.en, count: cards.filter(p => p.brand.slug === b.slug).length }));
      return {
        flash: sortCards(cards.filter(p => p.is_flash && p.compare_at_price), 'discount').slice(0, 8),
        best: sortCards([...cards], 'popular').slice(0, 8),
        fresh: sortCards([...cards], 'newest').slice(0, 8),
        featured: sortCards(cards.filter(p => p.featured !== 0), 'rating').slice(0, 8),
        categories: cats, brands,
        stats: { products: D.products.length, orders: allOrders().length, reviews: D.reviews.length, customers: D.customers.length },
      };
    }
    if (p === '/products') {
      let list = allProducts().map(card);
      const catSlug = q.category;
      if (catSlug) {
        const cat = D.categories.find(c => c.slug === catSlug);
        const ids = cat ? [cat.id, ...D.categories.filter(k => k.parent === cat.id).map(k => k.id)] : [];
        list = list.filter(x => ids.includes(D.categories.find(c => c.slug === x.category.slug).id));
      }
      if (q.q) { const s = q.q.toLowerCase(); list = list.filter(x => (x.name_ar + ' ' + x.name_en + ' ' + x.brand.ar + ' ' + x.brand.en).toLowerCase().includes(s)); }
      if (q.brand) { const bs = String(q.brand).split(','); list = list.filter(x => bs.includes(x.brand.slug)); }
      if (q.size) { const ss = String(q.size).split(','); list = list.filter(x => productOf(x.id).v.some(v => ss.includes(v.s) && v.q > 0)); }
      if (q.color) { const cs = String(q.color).split(','); list = list.filter(x => productOf(x.id).v.some(v => cs.includes(v.c))); }
      if (q.min) list = list.filter(x => x.price >= Number(q.min));
      if (q.max) list = list.filter(x => x.price <= Number(q.max));
      if (q.rating) list = list.filter(x => x.rating >= Number(q.rating));
      if (q.in_stock === '1') list = list.filter(x => x.stock > 0);
      if (q.deals === '1') list = list.filter(x => x.compare_at_price);
      sortCards(list, q.sort);
      const perPage = Math.min(Number(q.perPage) || 12, 48), page = Math.max(Number(q.page) || 1, 1);
      const catProducts = catSlug
        ? D.products.filter(pr => { const c = D.categories.find(x => x.slug === catSlug); if (!c) return true; const ids = [c.id, ...D.categories.filter(k => k.parent === c.id).map(k => k.id)]; return ids.includes(pr.cat); })
        : D.products;
      const facets = {
        brands: D.brands.filter(b => catProducts.some(pr => pr.brand === b.id)).map(b => ({ slug: b.slug, name_ar: b.ar, name_en: b.en, n: catProducts.filter(pr => pr.brand === b.id).length })).sort((a, b) => b.n - a.n),
        sizes: Object.entries(catProducts.reduce((m, pr) => { pr.v.forEach(v => { if (v.q > 0) m[v.s] = (m[v.s] || 0) + 1; }); return m; }, {})).map(([size, n]) => ({ size, n })).sort((a, b) => sizeRank(a.size) - sizeRank(b.size)),
        colors: Object.values(catProducts.reduce((m, pr) => { pr.v.forEach(v => { if (!m[v.c]) m[v.c] = { color_ar: v.c, color_hex: v.h, n: 0 }; m[v.c].n++; }); return m; }, {})).sort((a, b) => b.n - a.n),
        price: { lo: Math.min(...catProducts.map(x => x.price)), hi: Math.max(...catProducts.map(x => x.price)) },
      };
      return { total: list.length, page, perPage, pages: Math.ceil(list.length / perPage), items: list.slice((page - 1) * perPage, page * perPage), facets };
    }
    if (p === '/suggest') {
      const s = String(q.q || '').toLowerCase();
      if (s.length < 2) return { products: [], categories: [], brands: [] };
      return {
        products: D.products.filter(x => (x.name_ar + ' ' + x.name_en).toLowerCase().includes(s)).slice(0, 6).map(x => ({ slug: x.slug, name_ar: x.name_ar, name_en: x.name_en, price: x.price, img: x.im[0] })),
        categories: D.categories.filter(c => (c.ar + ' ' + c.en).toLowerCase().includes(s)).slice(0, 4).map(c => ({ slug: c.slug, name_ar: c.ar, name_en: c.en })),
        brands: D.brands.filter(b => (b.ar + ' ' + b.en).toLowerCase().includes(s)).slice(0, 3).map(b => ({ slug: b.slug, name_ar: b.ar, name_en: b.en })),
      };
    }
    if (seg[0] === 'products' && seg.length === 2 && method === 'GET') {
      const p0 = allProducts().find(x => x.slug === seg[1]);
      if (!p0) fail('not_found');
      const b = brandOf(p0), c = catOf(p0);
      const reviews = D.reviews.concat(O.reviews).filter(r => r.p === p0.id).sort((a, b2) => new Date(b2.at) - new Date(a.at)).slice(0, 12).map(r => ({ id: r.id, rating: r.rating, title_ar: r.title, body_ar: r.body, photo_url: r.photo, is_verified: r.ver, helpful_count: r.help, created_at: r.at, full_name: (D.customers.find(cu => cu.id === r.cust) || {}).name || 'عميل' }));
      const allRev = D.reviews.concat(O.reviews).filter(r => r.p === p0.id);
      const breakdown = [5, 4, 3, 2, 1].map(s => ({ stars: s, count: allRev.filter(r => r.rating === s).length }));
      const related = allProducts().filter(x => x.cat === p0.cat && x.id !== p0.id).sort((a, b2) => b2.rating - a.rating).slice(0, 8).map(card);
      const sizes = [...new Set(p0.v.map(v => v.s))];
      const colors = []; p0.v.forEach(v => { if (!colors.find(c2 => c2.hex === v.h)) colors.push({ ar: v.c, hex: v.h }); });
      return {
        id: p0.id, slug: p0.slug, name_ar: p0.name_ar, name_en: p0.name_en, description_ar: p0.dar, description_en: p0.den,
        fabric_ar: p0.far, fabric_en: p0.fen, care_ar: p0.car, care_en: p0.cen,
        price: p0.price, compare_at_price: p0.cmp, discount: p0.cmp ? Math.round((1 - p0.price / p0.cmp) * 100) : 0,
        rating: p0.rating, rating_count: p0.rc, sold: p0.sold,
        brand: { ar: b.ar, en: b.en, slug: b.slug }, category: { ar: c.ar, en: c.en, slug: c.slug },
        seller: (function () { const sl = (D.sellers || []).find(x => x.id === p0.seller); return sl ? { ar: sl.ar, en: sl.en, city: sl.city, rating: sl.rating, orders: sl.orders, verified: sl.verified } : null; })(),
        images: p0.im.map((u, i) => ({ url: u, position: i })),
        variants: p0.v.map(v => ({ id: v.id, size: v.s, color_ar: v.c, color_hex: v.h, stock: v.q, price_override: null, is_active: 1 })),
        sizes, colors, reviews, breakdown, related,
        stock_total: stockOf(p0), is_flash: !!p0.flash, flash_ends_at: p0.fend,
      };
    }
    return routes2(p, method, q, body, seg, { me, admin, needUser, needAdmin });
  }

  function routes2(p, method, q, body, seg, ctx) {
    const { me, admin, needUser, needAdmin } = ctx;
    // ---------------- cart
    if (p === '/cart') return cartState(q.gov);
    if (p === '/cart/items' && method === 'POST') {
      const p0 = productOf(D.products.find(x => x.v.some(v => v.id === Number(body.variant_id)))?.id);
      const v = p0.v.find(x => x.id === Number(body.variant_id));
      if (!v) fail('variant_not_found');
      const ex = O.cart.items.find(i => i.variantId === v.id);
      const target = (ex ? ex.qty : 0) + Math.max(1, Number(body.quantity) || 1);
      if (target > v.q) fail('insufficient_stock', { available: v.q });
      if (ex) ex.qty = target; else O.cart.items.push({ variantId: v.id, productId: p0.id, qty: Math.max(1, Number(body.quantity) || 1) });
      save(); return cartState(body.gov);
    }
    if (seg[0] === 'cart' && seg[1] === 'items' && method === 'PATCH') {
      const id = Number(seg[2]);
      const it = O.cart.items.find(i => i.variantId === id);
      if (!it) fail('item_not_found');
      const v = productOf(it.productId).v.find(x => x.id === id);
      const qty = Math.max(0, Number(body.quantity) || 0);
      if (qty === 0) O.cart.items = O.cart.items.filter(i => i.variantId !== id);
      else { if (qty > v.q) fail('insufficient_stock', { available: v.q }); it.qty = qty; }
      save(); return cartState(body.gov);
    }
    if (seg[0] === 'cart' && seg[1] === 'items' && method === 'DELETE') {
      O.cart.items = O.cart.items.filter(i => i.variantId !== Number(seg[2])); save(); return cartState(q.gov);
    }
    if (p === '/cart/promo' && method === 'POST') {
      const code = String(body.code || '').trim().toUpperCase();
      const promo = D.promos.concat(O.promos).find(x => x.code === code);
      if (!promo) fail('invalid_code');
      O.cart.promo = code; save();
      const st = cartState(body.gov);
      if (st.promo_error) { O.cart.promo = null; save(); fail(st.promo_error); }
      return st;
    }
    if (p === '/cart/promo' && method === 'DELETE') { O.cart.promo = null; save(); return cartState(q.gov); }

    // ---------------- auth
    if (p === '/auth/login' && method === 'POST') {
      const c = D.customers.find(x => x.email.toLowerCase() === String(body.email || '').toLowerCase());
      if (!c || String(body.password) !== DEMO_CUSTOMER_PW) fail('bad_credentials');
      O.session.customer = c.id; save();
      return { ok: true, customer: { id: c.id, full_name: c.name, email: c.email, phone: c.phone } };
    }
    if (p === '/auth/register' && method === 'POST') {
      if (!body.email || !body.password) fail('invalid');
      const id = 9000 + D.customers.length + (O.customers || []).length;
      O.customers = O.customers || [];
      O.customers.push({ id, name: body.full_name || body.email, email: body.email, phone: body.phone || '', created: new Date().toISOString() });
      O.session.customer = id; save();
      return { ok: true, customer: { id, full_name: body.full_name, email: body.email, phone: body.phone } };
    }
    if (p === '/auth/logout') { O.session.customer = null; save(); return { ok: true }; }
    if (p === '/me') {
      if (!me) return { customer: null };
      const addr = O.addresses.concat(D.addresses).filter(a => a.cust === me.id && !O.addressDeletes.includes(a.id));
      return {
        customer: { id: me.id, full_name: me.name, email: me.email, phone: me.phone },
        addresses: addr.map(a => Object.assign({}, a, { gov_ar: (D.governorates.find(g => g.id === a.gov) || {}).ar, gov_en: (D.governorates.find(g => g.id === a.gov) || {}).en })),
        orders_count: allOrders().filter(o => o.cust === me.id).length,
        wishlist_count: O.wishlists.filter(w => w.cust === me.id).length,
      };
    }

    // ---------------- checkout
    if (p === '/checkout' && method === 'POST') {
      const gov = D.governorates.find(g => g.id === Number(body.governorate_id));
      if (!gov) fail('governorate_required');
      const st = cartState(gov.id);
      if (!st.items.length) fail('empty_cart');
      for (const it of st.items) if (it.quantity > it.stock) fail('insufficient_stock', { available: it.stock });
      if (!body.recipient_name || !body.phone || !body.street || !body.city) fail('address_required');
      const method2 = body.payment_method === 'card' ? 'card' : 'cod';
      
      let customer = me;
      if (!customer) {
        const email = String(body.email || '').toLowerCase();
        if (!email) fail('email_required');
        customer = D.customers.concat(O.customers || []).find(c => c.email.toLowerCase() === email);
        if (!customer) {
          const id = 9500 + (O.customers || []).length;
          O.customers = O.customers || []; O.customers.push({ id, name: body.recipient_name, email, phone: body.phone, created: new Date().toISOString() });
          customer = { id };
        }
      }
      const ship = st.subtotal >= 1500 ? 0 : gov.fee + (body.shipping_method === 'express' ? 40 : 0);
      const cod = method2 === 'cod' ? gov.cod : 0;
      const total = money(st.subtotal - st.discount + ship + cod);
      const id = O.nextOrderId++;
      const num = 'TFK-' + (27000 + id);
      const now = new Date().toISOString();
      const from = new Date(Date.now() + gov.dmin * 864e5).toISOString(), to = new Date(Date.now() + gov.dmax * 864e5).toISOString();
      O.orders.push({ id, num, cust: customer.id, status: 'placed', pm: method2, ps: method2 === 'card' ? 'paid' : 'pending', sub: st.subtotal, disc: st.discount, ship, cod, total, promo: st.promo ? st.promo.code : null, recip: body.recipient_name, phone: body.phone, gov: gov.id, city: body.city, area: body.area || null, street: body.street, bld: body.building || null, floor: body.floor || null, apt: body.apartment || null, land: body.landmark || null, sm: body.shipping_method || 'standard', note: body.note || null, at: now });
      O.items = O.items || [];
      st.items.forEach(it => {
        O.items.push({ id: 500000 + O.items.length, o: id, p: it.product_id, v: it.variant_id, nar: it.name_ar, nen: it.name_en, br: it.brand_ar, size: it.size, car: it.color_ar, hex: it.color_hex, img: it.img, price: it.unit_price, qty: it.quantity, line: money(it.unit_price * it.quantity) });
        O.stock[it.variant_id] = (O.stock[it.variant_id] || 0) - it.quantity;
      });
      O.payments = O.payments || []; O.shipments = O.shipments || [];
      O.payments.push({ id: 700000 + id, o: id, m: method2, s: method2 === 'card' ? 'paid' : 'pending', amt: total, ref: method2 === 'card' ? 'TXN-' + Math.floor(Math.random() * 900000 + 100000) : null, last4: method2 === 'card' ? 'TEST' : null, at: method2 === 'card' ? now : null });
      O.shipments.push({ id: 800000 + id, o: id, carrier: 'أرامكس', track: 'EG' + Math.floor(Math.random() * 900000000 + 100000000), s: 'pending', from, to, shipped: null, delivered: null });
      pushEvent(id, 'placed', 'تم استلام الطلب', 'Order received');
      if (st.promo) O.promoUsed[st.promo.code] = (O.promoUsed[st.promo.code] || 0) + 1;
      O.cart = { items: [], promo: null };
      save();
      return { ok: true, order_number: num, order_id: id, grand_total: total, eta_from: from, eta_to: to };
    }

    // ---------------- account
    if (p === '/account/orders') {
      needUser();
      return { orders: allOrders().filter(o => o.cust === me.id).sort((a, b) => new Date(b.at) - new Date(a.at)).map(o => {
        const its = orderItems(o.id);
        return Object.assign({}, o, { item_count: its.reduce((s, i) => s + i.qty, 0), thumb: (its[0] || {}).img, item_names: its.slice(0, 3).map(i => i.nar) });
      }) };
    }
    if (seg[0] === 'account' && seg[1] === 'orders' && seg[2]) {
      needUser();
      const o = allOrders().find(x => x.num === seg[2] && x.cust === me.id);
      if (!o) fail('not_found');
      return { order: o, items: orderItems(o.id), events: orderEvents(o.id).sort((a, b) => new Date(a.at) - new Date(b.at)), shipment: orderShipment(o.id), payment: orderPayment(o.id), returns: D.returns.concat(O.returns).filter(r => r.o === o.id), governorate: D.governorates.find(g => g.id === o.gov) };
    }
    if (p === '/account/wishlist') {
      needUser();
      const ids = O.wishlists.filter(w => w.cust === me.id).map(w => w.p);
      return { items: ids.map(id => card(productOf(id))).filter(Boolean) };
    }
    if (seg[0] === 'account' && seg[1] === 'wishlist' && method === 'POST') {
      needUser();
      const pid = Number(seg[2]);
      const ex = O.wishlists.find(w => w.cust === me.id && w.p === pid);
      if (ex) O.wishlists = O.wishlists.filter(w => w !== ex); else O.wishlists.push({ id: 1000 + O.wishlists.length, cust: me.id, p: pid, at: new Date().toISOString() });
      save();
      return { ok: true, saved: !ex, count: O.wishlists.filter(w => w.cust === me.id).length };
    }
    if (p === '/account/addresses' && method === 'POST') {
      needUser();
      const id = 6000 + O.addresses.length;
      O.addresses.push({ id, cust: me.id, label: body.label || 'العنوان', name: body.recipient_name || me.name, phone: body.phone || me.phone, gov: Number(body.governorate_id), city: body.city, area: body.area || null, street: body.street, bld: body.building || null, floor: body.floor || null, apt: body.apartment || null, land: body.landmark || null, def: 0 });
      save(); return { ok: true, id };
    }
    if (seg[0] === 'account' && seg[1] === 'addresses' && method === 'DELETE') {
      needUser(); O.addressDeletes.push(Number(seg[2])); save(); return { ok: true };
    }
    if (p === '/account/returns' && method === 'POST') {
      needUser();
      const o = allOrders().find(x => x.num === body.order_number && x.cust === me.id);
      if (!o) fail('order_not_found');
      const it = orderItems(o.id).find(i => i.id === Number(body.order_item_id));
      if (!it) fail('item_required');
      O.returns.push({ id: 4000 + O.returns.length, o: o.id, item: it.id, cust: me.id, reason: body.reason || 'طلب استرجاع', s: 'requested', amt: it.line, at: new Date().toISOString() });
      pushEvent(o.id, 'return_requested', 'تم تسجيل طلب الاسترجاع', 'Return requested');
      save(); return { ok: true };
    }
    if (seg[0] === 'products' && seg[2] === 'reviews' && method === 'POST') {
      needUser();
      const pid = Number(seg[1]);
      const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
      O.reviews.push({ id: 3000 + O.reviews.length, p: pid, cust: me.id, rating, title: body.title || null, body: String(body.body || ''), photo: null, ver: 0, help: 0, at: new Date().toISOString() });
      const revs = D.reviews.concat(O.reviews).filter(r => r.p === pid);
      O.edits[pid] = Object.assign({}, O.edits[pid], { rating: Math.round(revs.reduce((s, r) => s + r.rating, 0) / revs.length * 10) / 10, rc: revs.length });
      save(); return { ok: true };
    }

    // ---------------- admin
    if (p === '/admin/login' && method === 'POST') {
      const a = D.admins.find(x => x.email.toLowerCase() === String(body.email || '').toLowerCase());
      if (!a || String(body.password) !== DEMO_ADMIN_PW) fail('bad_credentials');
      O.session.admin = a.id; save();
      return { ok: true, admin: { id: a.id, name: a.name, email: a.email, role: a.role } };
    }
    if (p === '/admin/me') return { admin: admin ? { id: admin.id, name: admin.name, email: admin.email, role: admin.role } : null };
    if (p === '/admin/stats') {
      needAdmin();
      const os = allOrders(), items2 = D.items.concat(O.items || []);
      const rev = (f) => money(os.filter(f).reduce((s, o) => s + o.total, 0));
      const delivered = os.filter(o => o.status === 'delivered');
      const byMonth = {};
      os.forEach(o => { const m = o.at.slice(0, 7); byMonth[m] = byMonth[m] || { m, revenue: 0, orders: 0 }; byMonth[m].revenue += o.total; byMonth[m].orders++; });
      const topP = {};
      items2.forEach(i => { const o = os.find(x => x.id === i.o); if (!o || o.status === 'cancelled') return; topP[i.p] = topP[i.p] || { product_id: i.p, product_name_ar: i.nar, qty: 0, revenue: 0 }; topP[i.p].qty += i.qty; topP[i.p].revenue += i.line; });
      const byGov = {}, byCat = {};
      os.forEach(o => { const g = D.governorates.find(x => x.id === o.gov); if (!g) return; byGov[g.ar] = byGov[g.ar] || { name_ar: g.ar, orders: 0, revenue: 0 }; byGov[g.ar].orders++; byGov[g.ar].revenue += o.total; });
      items2.forEach(i => { const pr = D.products.find(x => x.id === i.p); if (!pr) return; const c = D.categories.find(x => x.id === pr.cat); if (!c) return; byCat[c.ar] = byCat[c.ar] || { name_ar: c.ar, revenue: 0, units: 0 }; byCat[c.ar].revenue += i.line; byCat[c.ar].units += i.qty; });
      const low = [];
      allProducts().forEach(pr => pr.v.forEach(v => { if (v.q <= 4) low.push({ id: v.id, sku: 'TFK', size: v.s, color_ar: v.c, stock: v.q, name_ar: pr.name_ar, slug: pr.slug }); }));
      return {
        revenue: { delivered: money(delivered.reduce((s, o) => s + o.total, 0)), all: rev(o => o.status !== 'cancelled'), month: rev(o => o.at >= new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()) },
        orders: { total: os.length, placed: os.filter(o => o.status === 'placed').length, confirmed: os.filter(o => o.status === 'confirmed').length, shipped: os.filter(o => o.status === 'shipped').length, delivered: delivered.length, returned: os.filter(o => o.status === 'returned').length },
        aov: money(os.reduce((s, o) => s + o.total, 0) / Math.max(1, os.length)),
        customers: D.customers.length + (O.customers || []).length,
        products: D.products.length,
        low_stock: low.sort((a, b) => a.stock - b.stock).slice(0, 12),
        top_products: Object.values(topP).sort((a, b) => b.revenue - a.revenue).slice(0, 8),
        returns: { open: D.returns.concat(O.returns).filter(r => r.s === 'requested').length, total: D.returns.length + O.returns.length, refunded: money(D.returns.filter(r => r.s === 'refunded').reduce((s, r) => s + r.amt, 0)) },
        by_month: Object.values(byMonth).sort((a, b) => a.m < b.m ? -1 : 1).slice(-8),
        by_governorate: Object.values(byGov).sort((a, b) => b.revenue - a.revenue).slice(0, 6),
        by_category: Object.values(byCat).sort((a, b) => b.revenue - a.revenue).slice(0, 6),
        recent_orders: os.slice().sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 8).map(o => ({ id: o.id, order_number: o.num, status: o.status, grand_total: o.total, placed_at: o.at, ship_recipient: o.recip })),
      };
    }
    if (p === '/admin/products') {
      needAdmin();
      let list = allProducts();
      if (q.q) { const s = q.q.toLowerCase(); list = list.filter(x => (x.name_ar + ' ' + x.name_en).toLowerCase().includes(s)); }
      const perPage = 12, page = Math.max(1, Number(q.page) || 1);
      return { total: list.length, page, pages: Math.ceil(list.length / perPage), items: list.slice((page - 1) * perPage, page * perPage).map(x => ({ id: x.id, slug: x.slug, name_ar: x.name_ar, price: x.price, is_active: 1, sold_count: x.sold, brand_ar: brandOf(x).ar, cat_ar: catOf(x).ar, stock: stockOf(x), img: x.im[0] })) };
    }
    if (seg[0] === 'admin' && seg[1] === 'products' && seg[2]) {
      needAdmin();
      const x = productOf(Number(seg[2]));
      if (!x) fail('not_found');
      if (method === 'PATCH') {
        O.edits[x.id] = Object.assign({}, O.edits[x.id], body);
        save();
        return { ok: true, product: Object.assign({}, x, body) };
      }
      return { product: { id: x.id, name_ar: x.name_ar, price: x.price, compare_at_price: x.cmp, is_active: 1, is_featured: x.feat }, variants: x.v.map(v => ({ id: v.id, size: v.s, color_ar: v.c, color_hex: v.h, stock: v.q, sku: 'TFK-' + String(x.id).padStart(3, '0') + '-' + v.id })), images: x.im.map((u, i) => ({ url: u, position: i })) };
    }
    if (seg[0] === 'admin' && seg[1] === 'variants' && seg[3] === 'stock' && method === 'POST') {
      needAdmin();
      const vid = Number(seg[2]);
      const pr = allProducts().find(x => x.v.some(v => v.id === vid));
      if (!pr) fail('not_found');
      const base = D.products.find(x => x.id === pr.id).v.find(v => v.id === vid);
      O.stock[vid] = Number(body.stock) - base.q;
      save();
      return { ok: true, stock: Number(body.stock) };
    }
    if (p === '/admin/orders') {
      needAdmin();
      let list = allOrders();
      if (q.status) list = list.filter(o => o.status === q.status);
      if (q.q) { const s = q.q.toLowerCase(); list = list.filter(o => (o.num + o.recip + o.phone).toLowerCase().includes(s)); }
      list = list.sort((a, b) => new Date(b.at) - new Date(a.at));
      const perPage = 12, page = Math.max(1, Number(q.page) || 1);
      return { total: list.length, page, pages: Math.ceil(list.length / perPage), items: list.slice((page - 1) * perPage, page * perPage).map(o => Object.assign({}, o, { items: orderItems(o.id).reduce((s, i) => s + i.qty, 0), gov: (D.governorates.find(g => g.id === o.gov) || {}).ar })) };
    }
    if (seg[0] === 'admin' && seg[1] === 'orders' && seg[2]) {
      needAdmin();
      const o = allOrders().find(x => x.id === Number(seg[2]));
      if (!o) fail('not_found');
      if (method === 'PATCH' && seg[3] === 'status') {
        O.statuses[o.id] = body.status;
        const notes = { placed: ['تم استلام الطلب', 'Order received'], confirmed: ['تم تأكيد الطلب', 'Order confirmed'], shipped: ['خرج مع شركة الشحن', 'Handed to carrier'], delivered: ['تم التسليم', 'Delivered'], returned: ['تم استرجاع الطلب', 'Returned'], cancelled: ['تم إلغاء الطلب', 'Cancelled'] };
        pushEvent(o.id, body.status, notes[body.status][0], notes[body.status][1]);
        const sh = (O.shipments || []).find(s => s.o === o.id);
        if (sh) { sh.s = { placed: 'pending', confirmed: 'preparing', shipped: 'in_transit', delivered: 'delivered', returned: 'returned', cancelled: 'cancelled' }[body.status]; if (body.status === 'delivered') sh.delivered = new Date().toISOString(); if (body.status === 'shipped') sh.shipped = new Date().toISOString(); }
        save();
        return { ok: true, status: body.status };
      }
      return { order: Object.assign({}, o, { gov: (D.governorates.find(g => g.id === o.gov) || {}).ar }), items: orderItems(o.id), events: orderEvents(o.id), shipment: orderShipment(o.id), payment: orderPayment(o.id) };
    }
    if (p === '/admin/categories') {
      needAdmin();
      if (method === 'POST') { O.cats.push({ id: 900 + O.cats.length, slug: body.slug, ar: body.name_ar, en: body.name_en, parent: body.parent_id || null, pos: 99 }); save(); return { ok: true }; }
      return { categories: D.categories.concat(O.cats).map(c => ({ id: c.id, slug: c.slug, name_ar: c.ar, name_en: c.en, parent_id: c.parent, parent_ar: (D.categories.find(x => x.id === c.parent) || {}).ar, position: c.pos, is_active: O.catOff[c.id] ? 0 : 1, products: D.products.filter(x => x.cat === c.id).length })) };
    }
    if (seg[0] === 'admin' && seg[1] === 'categories' && method === 'PATCH') { needAdmin(); O.catOff[Number(seg[2])] = body.is_active ? 0 : 1; save(); return { ok: true }; }
    if (p === '/admin/brands') {
      needAdmin();
      if (method === 'POST') { D.brands.push({ id: 900 + D.brands.length, slug: body.slug, ar: body.name_ar, en: body.name_en }); return { ok: true }; }
      return { brands: D.brands.map(b => ({ id: b.id, slug: b.slug, name_ar: b.ar, name_en: b.en, products: D.products.filter(x => x.brand === b.id).length })) };
    }
    if (p === '/admin/promos') {
      needAdmin();
      if (method === 'POST') { O.promos.push({ id: 800 + O.promos.length, code: String(body.code).toUpperCase(), type: body.type, value: Number(body.value) || 0, min: Number(body.min_order_total) || 0, max: null, start: new Date().toISOString(), end: '2027-12-31T23:59:59+02:00', limit: null, used: 0, active: 1, ar: body.description_ar || '', en: '' }); save(); return { ok: true }; }
      return { promos: D.promos.concat(O.promos).map(x => ({ id: x.id, code: x.code, type: x.type, value: x.value, min_order_total: x.min, max_discount: x.max, starts_at: x.start, ends_at: x.end, usage_limit: x.limit, used_count: (x.used || 0) + (O.promoUsed[x.code] || 0), is_active: O.promoOff[x.code] ? 0 : x.active, description_ar: x.ar })) };
    }
    if (seg[0] === 'admin' && seg[1] === 'promos' && method === 'PATCH') { needAdmin(); const pr = D.promos.concat(O.promos).find(x => x.id === Number(seg[2])); if (pr) O.promoOff[pr.code] = body.is_active ? 0 : 1; save(); return { ok: true }; }
    if (p === '/admin/customers') {
      needAdmin();
      return { customers: D.customers.concat(O.customers || []).map(c => ({ id: c.id, full_name: c.name, email: c.email, phone: c.phone, created_at: c.created, orders: allOrders().filter(o => o.cust === c.id).length, spent: money(allOrders().filter(o => o.cust === c.id && o.status !== 'cancelled').reduce((s, o) => s + o.total, 0)) })).sort((a, b) => b.spent - a.spent).slice(0, 60) };
    }
    if (p === '/admin/returns') {
      needAdmin();
      return { returns: D.returns.concat(O.returns).map(r => { const o = allOrders().find(x => x.id === r.o) || {}; const it = (D.items.concat(O.items || [])).find(i => i.id === r.item) || {}; const c = D.customers.find(x => x.id === r.cust) || {}; return { id: r.id, order_number: o.num, full_name: c.name, product_name_ar: it.nar, reason_ar: r.reason, refund_amount: r.amt, status: r.s }; }) };
    }
    if (seg[0] === 'admin' && seg[1] === 'returns' && method === 'PATCH') { needAdmin(); const r = D.returns.concat(O.returns).find(x => x.id === Number(seg[2])); if (r) { r.s = body.status; save(); } return { ok: true }; }

    fail('not_found');
  }

  window.LocalAPI = { handle };
})();
