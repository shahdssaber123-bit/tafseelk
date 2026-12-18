/* In-site assistant: answers from the store's own catalogue and policies. */
(function () {
  const lang = () => (localStorage.getItem('tfk_lang') || 'ar');
  const ar = () => lang() === 'ar';
  const money = (n) => ar() ? Number(n).toLocaleString('en-US') + ' ج.م' : 'EGP ' + Number(n).toLocaleString('en-US');
  const API = (p, o) => window.TFK_API(p, o);

  const CATS = [
    { k: ['عباي', 'abaya'], slug: 'women-abayas', ar: 'العبايات', en: 'abayas' },
    { k: ['جلابي', 'galabey', 'caftan', 'قفطان'], slug: 'women-galabeya', ar: 'الجلابيب', en: 'galabeyas' },
    { k: ['فستان', 'dress'], slug: 'women-dresses', ar: 'الفساتين', en: 'dresses' },
    { k: ['بلوز', 'تونيك', 'blouse', 'tunic'], slug: 'women-tops', ar: 'البلوزات', en: 'blouses' },
    { k: ['جيب', 'تنور', 'skirt'], slug: 'women-skirts', ar: 'التنانير', en: 'skirts' },
    { k: ['بنطلون', 'trouser', 'pants'], slug: 'women-trousers', ar: 'البناطيل', en: 'trousers' },
    { k: ['طرح', 'حجاب', 'hijab', 'scarf'], slug: 'women-hijab', ar: 'الطرح', en: 'hijabs' },
    { k: ['قميص', 'shirt'], slug: 'men-shirts', ar: 'القمصان', en: 'shirts' },
    { k: ['تيشيرت', 'tee', 't-shirt'], slug: 'men-tees', ar: 'التيشيرتات', en: 'tees' },
    { k: ['جاكيت', 'jacket', 'معطف', 'coat'], slug: 'men-jackets', ar: 'الجاكيتات', en: 'jackets' },
    { k: ['حذاء', 'كوتشي', 'shoe', 'sneaker', 'صندل'], slug: 'men-shoes', ar: 'الأحذية', en: 'shoes' },
    { k: ['شنطة', 'bag', 'حقيبة'], slug: 'bags', ar: 'الشنط', en: 'bags' },
    { k: ['أطفال', 'اطفال', 'kids', 'طفل'], slug: 'kids', ar: 'ملابس الأطفال', en: 'kids' },
    { k: ['اكسسوار', 'إكسسوار', 'حزام', 'belt', 'مجوهرات', 'jewel'], slug: 'accessories', ar: 'الإكسسوارات', en: 'accessories' },
  ];
  const COLORS = [
    { k: ['أسود', 'اسود', 'black'], v: 'أسود' }, { k: ['بيج', 'beige'], v: 'بيج' }, { k: ['كحلي', 'navy'], v: 'كحلي' },
    { k: ['زيتي', 'olive'], v: 'زيتي' }, { k: ['أبيض', 'ابيض', 'white'], v: 'أوف وايت' }, { k: ['رمادي', 'grey', 'gray'], v: 'رمادي' },
    { k: ['بني', 'brown'], v: 'بني' }, { k: ['خمري', 'burgundy'], v: 'خمري' },
  ];

  const replies = {
    hello: { ar: ['أهلاً بيك في تفصيلك 👋 أقدر أدورلك على قطعة، أقولك الشحن لمحافظتك، أو أتابع طلبك.'], en: ['Welcome to Tafseelk 👋 I can find a piece, quote shipping to your governorate, or check an order.'] },
    shipping: { ar: ['بنشحن لكل الـ27 محافظة خلال 2–5 أيام عمل. القاهرة والجيزة 45 ج.م، الدلتا والإسكندرية 55–60، الصعيد 65–75، سيناء والبحر الأحمر ومطروح 85. الشحن مجاني فوق 1500 ج.م.'], en: ['We deliver to all 27 governorates in 2–5 working days. Cairo and Giza EGP 45, Delta and Alexandria 55–60, Upper Egypt 65–75, Sinai, Red Sea and Matrouh 85. Free over EGP 1,500.'] },
    returns: { ar: ['عندك 14 يوم من التسليم ترجع القطعة بشرط إنها ما اتلبستش والتابلوه موجود. اطلب الاسترجاع من صفحة طلباتك.'], en: ['14 days from delivery to return an item, unworn with tags. Request it from your orders page.'] },
    cod: { ar: ['الدفع عند الاستلام متاح في كل المحافظات برسوم تحصيل 10 ج.م، وكمان فيزا وماستركارد على الموقع.'], en: ['Cash on delivery works everywhere with a EGP 10 collection fee. Card payment is available too.'] },
    sizes: { ar: ['المقاسات: S صدر 92سم، M 98، L 104، XL 110، XXL 116. الأحذية بالمقاس الأوروبي. لو بين مقاسين خد الأكبر.'], en: ['S 92cm chest, M 98, L 104, XL 110, XXL 116. Shoes are EU sizes. Between sizes, take the larger.'] },
    deals: { ar: ['دلوقتي في عروض لحد 40٪ على عبايات وجاكيتات وأحذية. دي أقوى الخصومات:'], en: ['Right now up to 40% off abayas, jackets and shoes. Best discounts:'] },
    best: { ar: ['الأكثر مبيعاً عندنا:'], en: ['Our best sellers:'] },
    order: { ar: ['افتح صفحة طلباتك وهتلاقي حالة كل طلب وتاريخ التتبع. لو محتاج مساعدة في طلب معين قولي رقمه.'], en: ['Open your orders page to see each order’s status and tracking. Give me the order number if you want details.'] },
    contact: { ar: ['كلمنا على واتساب 0100 000 0000 من 10ص لـ 10م، أو hello@tafseelk.eg.'], en: ['WhatsApp 0100 000 0000 from 10am to 10pm, or hello@tafseelk.eg.'] },
    fallback: { ar: ['مش لاقي إجابة أكيدة للسؤال ده. أقدر أدورلك على موديل معين، أو أقولك الشحن والاسترجاع. جرّب: "عباية سودا تحت 2000".'], en: ['I do not have a certain answer for that. I can search a style, or explain shipping and returns. Try: "black abaya under 2000".'] },
  };
  const pick = (k) => (replies[k] || replies.fallback)[ar() ? 'ar' : 'en'][0];

  function parseQuery(text) {
    const t = text.toLowerCase();
    const cat = CATS.find(c => c.k.some(k => t.includes(k)));
    const color = COLORS.find(c => c.k.some(k => t.includes(k)));
    const m = t.match(/(\d{3,5})/);
    const under = m ? Number(m[1]) : null;
    return { cat, color, under, q: text };
  }

  async function answer(text) {
    const t = text.toLowerCase();
    if (/^(هاي|اهلا|أهلا|hi|hello|hey|ازيك)/.test(t)) return { text: pick('hello') };
    if (/شحن|توصيل|deliver|ship/.test(t)) return { text: pick('shipping') };
    if (/استرجاع|ارجاع|return|refund/.test(t)) return { text: pick('returns') };
    if (/دفع|كاش|cod|payment|فيزا|card/.test(t)) return { text: pick('cod') };
    if (/مقاس|size|مقاسات/.test(t)) return { text: pick('sizes') };
    if (/طلب|order|تتبع|track/.test(t)) return { text: pick('order'), link: ['#/account/orders', ar() ? 'طلباتي' : 'My orders'] };
    if (/تواصل|واتساب|contact|ايميل|email/.test(t)) return { text: pick('contact') };
    if (/عرض|عروض|خصم|deal|sale|discount/.test(t)) {
      const d = await API('/products?deals=1&sort=discount&perPage=3');
      return { text: pick('deals'), products: d.items };
    }
    if (/الاكثر|الأكثر|best|popular|مبيع/.test(t)) {
      const d = await API('/products?sort=popular&perPage=3');
      return { text: pick('best'), products: d.items };
    }
    const p = parseQuery(text);
    if (p.cat || p.color || p.under) {
      const qs = new URLSearchParams();
      if (p.cat) qs.set('category', p.cat.slug);
      if (p.color) qs.set('color', p.color.v);
      if (p.under) qs.set('max', String(p.under));
      qs.set('perPage', '3'); qs.set('sort', 'popular');
      const d = await API('/products?' + qs.toString());
      if (d.items.length) {
        const label = p.cat ? (ar() ? p.cat.ar : p.cat.en) : (ar() ? 'منتجات' : 'products');
        return {
          text: ar() ? `لقيت ${d.total} قطعة في ${label}${p.under ? ' تحت ' + money(p.under) : ''}. دي أحسن اختيارات:` : `Found ${d.total} ${label}${p.under ? ' under ' + money(p.under) : ''}. These are the best picks:`,
          products: d.items,
          link: ['#/c/' + (p.cat ? p.cat.slug : 'women'), ar() ? 'شوف الكل' : 'See all'],
        };
      }
      return { text: ar() ? 'مفيش نتايج بالمقاس ده. جرّب ترفع السعر شوية أو تشيل اللون.' : 'No matches with that filter. Try a higher budget or another colour.' };
    }
    return { text: pick('fallback') };
  }

  function productRow(p) {
    return `<a class="as-prod" href="#/p/${p.slug}"><img src="${p.image}" alt=""><div><b>${ar() ? p.name_ar : p.name_en}</b><span>${money(p.price)}</span></div></a>`;
  }

  function mount() {
    if (document.querySelector('.as-fab')) return;
    const fab = document.createElement('button');
    fab.className = 'as-fab'; fab.setAttribute('aria-label', ar() ? 'مساعد تفصيلك' : 'Tafseelk assistant');
    fab.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.2A8 8 0 1121 12z"/><path d="M9 11h6M9 14.5h3.5"/></svg>`;
    document.body.appendChild(fab);
    const panel = document.createElement('div');
    panel.className = 'as-panel';
    panel.innerHTML = `
      <div class="as-head"><div><b>${ar() ? 'مساعد تفصيلك' : 'Tafseelk assistant'}</b><span>${ar() ? 'بيسأل بيانات المتجر' : 'Answers from this store'}</span></div><button class="as-close" aria-label="close">✕</button></div>
      <div class="as-body"><div class="as-msg bot">${ar() ? 'أهلاً 👋 دورلك على إيه النهاردة؟' : 'Hi 👋 what are you looking for?'}</div>
        <div class="as-chips">${(ar() ? ['عباية تحت 2000', 'الشحن لمحافظتي', 'الأكثر مبيعاً', 'الاسترجاع'] : ['abaya under 2000', 'shipping', 'best sellers', 'returns']).map(c => `<button class="as-chip">${c}</button>`).join('')}</div>
      </div>
      <form class="as-form"><input placeholder="${ar() ? 'اكتب سؤالك…' : 'Ask anything…'}" aria-label="ask"><button type="submit" aria-label="send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 12l16-8-6 16-3-6-7-2z"/></svg></button></form>`;
    document.body.appendChild(panel);
    const body = panel.querySelector('.as-body'), input = panel.querySelector('.as-form input');

    async function send(text) {
      if (!text.trim()) return;
      const u = document.createElement('div'); u.className = 'as-msg user'; u.textContent = text; body.appendChild(u);
      body.scrollTop = body.scrollHeight;
      const think = document.createElement('div'); think.className = 'as-typing'; think.innerHTML = '<span></span><span></span><span></span>'; body.appendChild(think);
      body.scrollTop = body.scrollHeight;
      let r;
      try { r = await answer(text); } catch (e) { r = { text: replies.fallback[ar() ? 'ar' : 'en'][0] }; }
      think.remove();
      const b = document.createElement('div'); b.className = 'as-msg bot';
      b.innerHTML = `<p>${r.text}</p>${r.products ? r.products.map(productRow).join('') : ''}${r.link ? `<a class="as-link" href="${r.link[0]}">${r.link[1]} →</a>` : ''}`;
      body.appendChild(b); body.scrollTop = body.scrollHeight;
      window.UX && window.UX.Sound.open();
    }
    panel.querySelectorAll('.as-chip').forEach(c => c.addEventListener('click', () => send(c.textContent)));
    panel.querySelector('.as-form').addEventListener('submit', (e) => { e.preventDefault(); const v = input.value; input.value = ''; send(v); });
    panel.querySelector('.as-close').addEventListener('click', () => panel.classList.remove('open'));
    fab.addEventListener('click', () => {
      panel.classList.toggle('open');
      window.UX && window.UX.Sound.open();
      if (panel.classList.contains('open')) setTimeout(() => input.focus(), 120);
    });
  }
  window.addEventListener('load', mount);
  window.mountAssistant = mount;
})();
