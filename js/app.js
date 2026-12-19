/* تفصيلك / Tafseelk — storefront SPA */
const S = { lang: localStorage.getItem('tfk_lang') || 'ar', boot: null, cart: null, me: null, admin: null, filters: {}, view: 'grid', qty: 1, pdp: null };

const I18N = {
  ar: {
    free_ship: 'شحن مجاني للطلبات فوق 1500 جنيه', returns: 'استرجاع مجاني خلال 14 يوم', cod: 'الدفع عند الاستلام متاح', support: 'دعم على واتساب من 10ص لـ 10م',
    search_ph: 'دور على عباية، قميص، حذاء، براند…', account: 'حسابي', wishlist: 'المفضلة', cart: 'السلة',
    home: 'الرئيسية', deals: 'العروض', all: 'كل الأقسام',
    hero_eyebrow: 'موسم الشتاء 2026', hero_title: 'هدوم مصرية بتفصيل يليق بيك', hero_sub: 'عبايات وجلابيب وفساتين وقمصان وأحذية من ورش وبراندات مصرية. خامات حقيقية، مقاسات مظبوطة، وشحن لكل محافظات مصر.',
    hero_cta: 'اتفرج على الجديد', hero_cta2: 'تسوق الأكثر مبيعاً', hero_s1: 'موديل', hero_s2: 'محافظة', hero_s3: 'يوم استرجاع',
    trust1: 'شحن لكل مصر', trust1s: '2–5 أيام عمل', trust2: 'دفع عند الاستلام', trust2s: 'أو فيزا وماستركارد', trust3: 'استرجاع 14 يوم', trust3s: 'من غير أسئلة', trust4: 'خامات أصلية', trust4s: 'من ورش مصرية',
    cat_title: 'تسوق حسب القسم', cat_sub: 'كل اللي محتاجه في مكان واحد', see_all: 'شوف الكل',
    flash_title: 'عروض بتخلص النهاردة', flash_sub: 'خصومات لحد 40٪ على موديلات مختارة', ends_in: 'ينتهي في',
    best: 'الأكثر مبيعاً', best_sub: 'اللي الناس بتشتريه كل يوم', newin: 'وصل حديثاً', newin_sub: 'أحدث الموديلات على الرف', featured: 'مختار ليك', featured_sub: 'قطع بنرشحها بنفسنا',
    brands_title: 'براندات مصرية', brands_sub: 'ورش وبيوت تصميم بنشتغل معاها مباشرة',
    ed1_title: 'الشتا بتفصيل', ed1_sub: 'معاطف وجاكيتات صوف بخامات تدفّي فعلاً', ed2_title: 'هدوم البيت', ed2_sub: 'جلابيب قطن مريحة لكل يوم', ed_link: 'اكتشف',
    news_title: 'اشترك يوصلك الجديد والعروض', news_sub: 'رسالة واحدة كل أسبوع، من غير زن.', news_btn: 'اشترك',
    f_shop: 'تسوق', f_help: 'مساعدة', f_about: 'عن تفصيلك', f_about_text: 'تفصيلك منصة مصرية بتجمع ورش وبراندات ملابس محلية في مكان واحد، بخامات حقيقية ومقاسات مظبوطة وتجربة شراء واضحة من أول الطلب لحد التسليم.',
    f_ship: 'الشحن والتوصيل', f_returns: 'الاسترجاع والاستبدال', f_size: 'دليل المقاسات', f_contact: 'كلمنا', f_track: 'تتبع الطلب', f_faq: 'أسئلة متكررة', f_terms: 'الشروط والأحكام', f_privacy: 'سياسة الخصوصية',
    rights: 'كل الحقوق محفوظة', made: 'اتعمل في مصر',
    sort_by: 'ترتيب حسب', sort_pop: 'الأكثر شعبية', sort_new: 'الأحدث', sort_price_asc: 'السعر: من الأقل', sort_price_desc: 'السعر: من الأعلى', sort_discount: 'أعلى خصم', sort_rating: 'أعلى تقييم',
    filters: 'الفلاتر', brand: 'البراند', size: 'المقاس', color: 'اللون', price: 'السعر', rating: 'التقييم', availability: 'التوفر', in_stock: 'المتوفر بس', from: 'من', to: 'لـ', clear: 'مسح', clear_all: 'مسح الكل', apply: 'تطبيق',
    results: 'نتيجة', no_results: 'مفيش نتايج مطابقة', no_results_sub: 'جرّب تشيل فلتر أو تدور بكلمة تانية', view: 'العرض',
    add_cart: 'أضف للسلة', added: 'تمت الإضافة للسلة', select_size: 'اختار المقاس', select_color: 'اختار اللون', out_stock: 'خلص من المخزن', low_stock: 'باقي كمية محدودة', in_stock_note: 'متوفر في المخزن',
    qty: 'الكمية', desc: 'تفاصيل المنتج', fabric: 'الخامة', care: 'العناية', shipping_returns: 'الشحن والاسترجاع', reviews: 'التقييمات', write_review: 'اكتب تقييم', related: 'ممكن يعجبك كمان',
    deliver_to: 'التوصيل لـ', delivery_est: 'التوصيل المتوقع', cod_note: 'الدفع عند الاستلام متاح (+ 10 جنيه)', size_guide: 'دليل المقاسات', zoom: 'مرّر على الصورة للتكبير',
    cart_title: 'سلة التسوق', cart_empty: 'السلة فاضية', cart_empty_sub: 'لسه مفيش حاجة في السلة، ابدأ من الأكثر مبيعاً', continue: 'كمّل تسوق', subtotal: 'المجموع الفرعي', shipping: 'الشحن', discount: 'الخصم', total: 'الإجمالي', checkout: 'إتمام الطلب', promo: 'كود الخصم', apply_promo: 'تطبيق', remove: 'شيل', free: 'مجاني', free_ship_hint: 'الشحن مجاني للطلبات فوق 1500 جنيه', calc_ship: 'الشحن بيتحسب حسب المحافظة في صفحة الدفع',
    checkout_title: 'إتمام الطلب', step1: 'العنوان', step2: 'الشحن', step3: 'الدفع', step4: 'مراجعة', new_addr: 'عنوان جديد', saved_addr: 'العناوين المحفوظة', recipient: 'الاسم', phone: 'الموبايل', gov: 'المحافظة', city: 'المدينة', area: 'الحي', street: 'الشارع', building: 'رقم العمارة', floor: 'الدور', apt: 'الشقة', landmark: 'علامة مميزة', save_addr: 'حفظ العنوان', ship_method: 'طريقة الشحن', standard: 'شحن عادي', standard_s: '2–5 أيام عمل', express: 'شحن سريع', express_s: '1–2 يوم عمل (+ 40 جنيه)', pay_method: 'طريقة الدفع', pay_cod: 'الدفع عند الاستلام', pay_cod_s: 'تدفع كاش للمندوب', pay_card: 'فيزا / ماستركارد', pay_card_s: 'دفع آمن (محاكاة)', card_number: 'رقم الكارت', card_name: 'الاسم على الكارت', expiry: 'تاريخ الانتهاء', cvv: 'CVV', review_order: 'مراجعة الطلب', place_order: 'تأكيد الطلب', order_note: 'ملاحظات على الطلب (اختياري)', items: 'منتج',
    order_ok: 'تم استلام طلبك', order_ok_sub: 'هنكلمك لتأكيد الطلب خلال ساعات قليلة', order_num: 'رقم الطلب', eta: 'التوصيل المتوقع', track_order: 'تتبع الطلب', shop_more: 'كمّل تسوق', order_details: 'تفاصيل الطلب',
    my_account: 'حسابي', my_orders: 'طلباتي', addresses: 'عناويني', my_wishlist: 'المفضلة', my_returns: 'طلبات الاسترجاع', logout: 'خروج', login: 'تسجيل الدخول', register: 'حساب جديد', email: 'الإيميل', password: 'الباسورد', login_hint: 'حساب تجربة: <b>sara@example.com</b> / <b>tafseelk123</b>', no_account: 'معندكش حساب؟', have_account: 'عندك حساب؟',
    order_placed: 'تم الطلب', order_confirmed: 'تم التأكيد', order_shipped: 'خرج للشحن', order_delivered: 'تم التسليم', order_returned: 'تم الاسترجاع', order_cancelled: 'ملغي',
    track: 'تتبع', details: 'التفاصيل', date: 'التاريخ', status: 'الحالة', amount: 'الإجمالي', order_items: 'منتجات الطلب', request_return: 'طلب استرجاع', return_reason: 'سبب الاسترجاع', send: 'إرسال',
    wishlist_empty: 'المفضلة فاضية', add_wish: 'أضف للمفضلة', removed_wish: 'اتشال من المفضلة', saved_wish: 'اتضاف للمفضلة',
    admin_login: 'دخول لوحة التحكم', admin_hint: 'حساب تجربة: <b>admin@tafseelk.eg</b> / <b>Tafseelk@2026</b>',
    dash: 'لوحة التحكم', a_products: 'المنتجات', a_orders: 'الطلبات', a_catalog: 'الأقسام والبراندات', a_promos: 'أكواد الخصم', a_customers: 'العملاء', a_returns: 'الاسترجاع',
    revenue: 'الإيرادات', orders_count: 'الطلبات', aov: 'متوسط الطلب', customers_count: 'العملاء', low_stock: 'مخزون منخفض', top_products: 'أعلى المنتجات', recent_orders: 'أحدث الطلبات', by_month: 'الإيرادات بالشهر', by_gov: 'المبيعات بالمحافظة', by_cat: 'المبيعات بالقسم',
    edit: 'تعديل', save: 'حفظ', stock: 'المخزون', price_lbl: 'السعر', active: 'مفعّل', featured: 'مميز', update_status: 'تغيير الحالة', search: 'بحث', loading: 'بيحمّل…',
  },
  en: {
    free_ship: 'Free shipping over EGP 1,500', returns: '14-day free returns', cod: 'Cash on delivery available', support: 'WhatsApp support 10am–10pm',
    search_ph: 'Search abayas, shirts, shoes, brands…', account: 'Account', wishlist: 'Wishlist', cart: 'Cart',
    home: 'Home', deals: 'Deals', all: 'All categories',
    hero_eyebrow: 'Winter season 2026', hero_title: 'Egyptian clothing, cut to fit you', hero_sub: 'Abayas, galabeyas, dresses, shirts and shoes from Egyptian workshops and brands. Real fabrics, honest sizing, delivery across Egypt.',
    hero_cta: 'Shop new in', hero_cta2: 'Shop best sellers', hero_s1: 'styles', hero_s2: 'governorates', hero_s3: 'day returns',
    trust1: 'Nationwide delivery', trust1s: '2–5 working days', trust2: 'Cash on delivery', trust2s: 'or Visa & Mastercard', trust3: '14-day returns', trust3s: 'no questions asked', trust4: 'Honest materials', trust4s: 'from Egyptian workshops',
    cat_title: 'Shop by category', cat_sub: 'Everything you need in one place', see_all: 'See all',
    flash_title: 'Deals ending today', flash_sub: 'Up to 40% off selected styles', ends_in: 'Ends in',
    best: 'Best sellers', best_sub: 'What people buy every day', newin: 'New in', newin_sub: 'The latest on the rail', featured: 'Picked for you', featured_sub: 'Pieces we recommend ourselves',
    brands_title: 'Egyptian brands', brands_sub: 'Workshops and studios we work with directly',
    ed1_title: 'Winter, tailored', ed1_sub: 'Coats and wool jackets that actually keep you warm', ed2_title: 'Home wear', ed2_sub: 'Comfortable cotton galabeyas for every day', ed_link: 'Discover',
    news_title: 'Get new arrivals and offers', news_sub: 'One email a week. No noise.', news_btn: 'Subscribe',
    f_shop: 'Shop', f_help: 'Help', f_about: 'About Tafseelk', f_about_text: 'Tafseelk brings Egyptian workshops and local clothing brands together in one place, with real fabrics, honest sizing and a clear buying experience from order to delivery.',
    f_ship: 'Shipping & delivery', f_returns: 'Returns & exchange', f_size: 'Size guide', f_contact: 'Contact us', f_track: 'Track order', f_faq: 'FAQ', f_terms: 'Terms', f_privacy: 'Privacy',
    rights: 'All rights reserved', made: 'Made in Egypt',
    sort_by: 'Sort by', sort_pop: 'Most popular', sort_new: 'Newest', sort_price_asc: 'Price: low to high', sort_price_desc: 'Price: high to low', sort_discount: 'Biggest discount', sort_rating: 'Top rated',
    filters: 'Filters', brand: 'Brand', size: 'Size', color: 'Colour', price: 'Price', rating: 'Rating', availability: 'Availability', in_stock: 'In stock only', from: 'From', to: 'To', clear: 'Clear', clear_all: 'Clear all', apply: 'Apply',
    results: 'results', no_results: 'No matching products', no_results_sub: 'Try removing a filter or searching another word', view: 'View',
    add_cart: 'Add to cart', added: 'Added to cart', select_size: 'Select a size', select_color: 'Select a colour', out_stock: 'Out of stock', low_stock: 'Low stock', in_stock_note: 'In stock',
    qty: 'Quantity', desc: 'Product details', fabric: 'Fabric', care: 'Care', shipping_returns: 'Shipping & returns', reviews: 'Reviews', write_review: 'Write a review', related: 'You may also like',
    deliver_to: 'Deliver to', delivery_est: 'Estimated delivery', cod_note: 'Cash on delivery available (+ EGP 10)', size_guide: 'Size guide', zoom: 'Hover the image to zoom',
    cart_title: 'Shopping cart', cart_empty: 'Your cart is empty', cart_empty_sub: 'Nothing here yet — start with the best sellers', continue: 'Continue shopping', subtotal: 'Subtotal', shipping: 'Shipping', discount: 'Discount', total: 'Total', checkout: 'Checkout', promo: 'Promo code', apply_promo: 'Apply', remove: 'Remove', free: 'Free', free_ship_hint: 'Free shipping on orders over EGP 1,500', calc_ship: 'Shipping is calculated by governorate at checkout',
    checkout_title: 'Checkout', step1: 'Address', step2: 'Shipping', step3: 'Payment', step4: 'Review', new_addr: 'New address', saved_addr: 'Saved addresses', recipient: 'Full name', phone: 'Phone', gov: 'Governorate', city: 'City', area: 'Area', street: 'Street', building: 'Building', floor: 'Floor', apt: 'Apartment', landmark: 'Landmark', save_addr: 'Save address', ship_method: 'Shipping method', standard: 'Standard', standard_s: '2–5 working days', express: 'Express', express_s: '1–2 working days (+ EGP 40)', pay_method: 'Payment method', pay_cod: 'Cash on delivery', pay_cod_s: 'Pay the courier in cash', pay_card: 'Visa / Mastercard', pay_card_s: 'Secure payment (simulated)', card_number: 'Card number', card_name: 'Name on card', expiry: 'Expiry', cvv: 'CVV', review_order: 'Review order', place_order: 'Place order', order_note: 'Order notes (optional)', items: 'items',
    order_ok: 'Order received', order_ok_sub: "We'll call you to confirm within a few hours", order_num: 'Order number', eta: 'Estimated delivery', track_order: 'Track order', shop_more: 'Continue shopping', order_details: 'Order details',
    my_account: 'My account', my_orders: 'My orders', addresses: 'Addresses', my_wishlist: 'Wishlist', my_returns: 'Returns', logout: 'Log out', login: 'Log in', register: 'Create account', email: 'Email', password: 'Password', login_hint: 'Demo account: <b>sara@example.com</b> / <b>tafseelk123</b>', no_account: 'No account yet?', have_account: 'Already have an account?',
    order_placed: 'Placed', order_confirmed: 'Confirmed', order_shipped: 'Shipped', order_delivered: 'Delivered', order_returned: 'Returned', order_cancelled: 'Cancelled',
    track: 'Track', details: 'Details', date: 'Date', status: 'Status', amount: 'Total', order_items: 'Items', request_return: 'Request return', return_reason: 'Return reason', send: 'Send',
    wishlist_empty: 'Your wishlist is empty', add_wish: 'Add to wishlist', removed_wish: 'Removed from wishlist', saved_wish: 'Saved to wishlist',
    admin_login: 'Admin sign in', admin_hint: 'Demo account: <b>admin@tafseelk.eg</b> / <b>Tafseelk@2026</b>',
    dash: 'Dashboard', a_products: 'Products', a_orders: 'Orders', a_catalog: 'Categories & brands', a_promos: 'Promo codes', a_customers: 'Customers', a_returns: 'Returns',
    revenue: 'Revenue', orders_count: 'Orders', aov: 'Avg. order', customers_count: 'Customers', low_stock: 'Low stock', top_products: 'Top products', recent_orders: 'Recent orders', by_month: 'Revenue by month', by_gov: 'Sales by governorate', by_cat: 'Sales by category',
    edit: 'Edit', save: 'Save', stock: 'Stock', price_lbl: 'Price', active: 'Active', featured: 'Featured', update_status: 'Update status', search: 'Search', loading: 'Loading…',
  }
};
const t = (k) => (I18N[S.lang] && I18N[S.lang][k]) || I18N.ar[k] || k;
const isAr = () => S.lang === 'ar';
const nm = (o) => (o && (isAr() ? o.name_ar : o.name_en)) || '';

// ---------------------------------------------------------------- helpers
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const COLOR_EN = { 'أحمر': 'Red', 'أزرق': 'Blue', 'أسود': 'Black', 'أصفر': 'Yellow', 'أوف وايت': 'Off-white', 'بني': 'Brown', 'بيج': 'Beige', 'خمري': 'Burgundy', 'ذهبي': 'Gold', 'رمادي': 'Grey', 'زيتي': 'Olive', 'فضي': 'Silver', 'كحلي': 'Navy', 'وردي': 'Pink' };
const cname = (ar) => isAr() ? ar : (COLOR_EN[ar] || ar);
const SIZE_EN = { 'مقاس واحد': 'One size' };
const sname = (sz) => { const v = String(sz == null ? '' : sz); if (isAr()) return v; if (SIZE_EN[v]) return SIZE_EN[v]; return v.replace(/سنين|سنة/g, 'yrs').replace(/\s+/g, ' ').trim(); };
const CITY_EN = { 'القاهرة': 'Cairo', 'الجيزة': 'Giza', 'الإسكندرية': 'Alexandria', 'المنصورة': 'Mansoura', 'أسيوط': 'Assiut' };
const cityName = (ar) => { const v = String(ar == null ? '' : ar).trim(); return isAr() ? v : (CITY_EN[v] || v); };
const money = (n) => (isAr() ? Number(n || 0).toLocaleString('en-US') + ' ج.م' : 'EGP ' + Number(n || 0).toLocaleString('en-US'));
const num = (n) => Number(n || 0).toLocaleString('en-US');
const dateFmt = (iso) => { if (!iso) return ''; const d = new Date(iso); return d.toLocaleDateString(isAr() ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
const dateTime = (iso) => { if (!iso) return ''; const d = new Date(iso); return d.toLocaleDateString(isAr() ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short' }) + ' · ' + d.toLocaleTimeString(isAr() ? 'ar-EG-u-nu-latn' : 'en-GB', { hour: '2-digit', minute: '2-digit' }); };
const ico = (name, cls = '') => {
  const p = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6"/>',
    heart: '<path d="M12 20s-7-4.4-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.6-7 9-7 9z"/>',
    bag: '<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
    truck: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
    cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>',
    refresh: '<path d="M4 12a8 8 0 0113.6-5.7L20 8"/><path d="M20 4v4h-4"/><path d="M20 12a8 8 0 01-13.6 5.7L4 16"/><path d="M4 20v-4h4"/>',
    leaf: '<path d="M5 19c8 0 13-4.5 13-13-8.5 0-13 4.5-13 13z"/><path d="M5 19c2-5 5-8 9-10"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    grid: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
    list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    box: '<path d="M3 8l9-4 9 4-9 4-9-4z"/><path d="M3 8v8l9 4 9-4V8"/>',
    tag: '<path d="M4 4h7l9 9-7 7-9-9V4z"/><circle cx="8.5" cy="8.5" r="1.2"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><path d="M16 6.5a3 3 0 010 5.6"/><path d="M17.5 19c0-2 .6-3.6-1-4.7"/>',
    chart: '<path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pin: '<path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    star: '<path d="M12 3l2.9 6.2 6.6.9-4.8 4.7 1.2 6.6L12 18.3 6.1 21.4l1.2-6.6L2.5 10.1l6.6-.9L12 3z"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  }[name] || '';
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
};
const STAR_SVG = '<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" style="vertical-align:-1px"><path d="M12 2l2.9 6.2 6.6.9-4.8 4.7 1.2 6.6L12 17.3 6.1 20.4l1.2-6.6L2.5 9.1l6.6-.9L12 2z"/></svg>';
const stars = (r, n) => {
  let out = '<span class="stars">';
  for (let i = 1; i <= 5; i++) out += `<svg viewBox="0 0 24 24" class="${i <= Math.round(r) ? '' : 'off'}"><path d="M12 2l2.9 6.2 6.6.9-4.8 4.7 1.2 6.6L12 17.3 6.1 20.4l1.2-6.6L2.5 9.1l6.6-.9L12 2z"/></svg>`;
  out += '</span>';
  return n !== undefined ? out + `<span>(${num(n)})</span>` : out;
};
function toast(msg, type = '') {
  if (window.UX) { type === 'err' ? window.UX.Sound.err() : window.UX.Sound.ok(); }
  const el = document.createElement('div');
  el.className = 'toast ' + type; el.textContent = msg;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; el.style.transition = 'all .3s'; }, 2200);
  setTimeout(() => el.remove(), 2600);
}
// Two modes. "server": a real backend answers /api (SQLite/Postgres database, cookie sessions).
// "local": a static host has no /api, so the in-browser data layer (localStorage overlay) answers instead.
let MODE = null;
function detectMode() {
  if (MODE) return MODE;
  const m = document.querySelector('meta[name="tfk-mode"]');
  MODE = (m && m.content === 'server') ? 'server' : 'local';
  window.TFK_MODE = MODE;
  document.documentElement.dataset.mode = MODE;
  return MODE;
}
function offlineBanner(on) {
  let el = document.getElementById('offline');
  if (!on) { if (el) el.remove(); return; }
  if (el) return;
  el = document.createElement('div'); el.id = 'offline'; el.setAttribute('role', 'alert');
  el.innerHTML = isAr()
    ? '<b>مش قادرين نوصل لقاعدة البيانات دلوقتي.</b> جرّب تاني بعد دقيقة.'
    : '<b>Cannot reach the database right now.</b> Please try again in a minute.';
  document.body.appendChild(el);
}
async function remote(path, opts = {}) {
  let r;
  try {
    r = await fetch('/api' + path, { method: opts.method || 'GET', credentials: 'same-origin', headers: opts.body ? { 'Content-Type': 'application/json' } : undefined, body: opts.body ? JSON.stringify(opts.body) : undefined });
  } catch (e) { offlineBanner(true); const x = new Error('unavailable'); x.unavailable = true; x.data = { error: 'unavailable' }; throw x; }
  const ct = r.headers.get('content-type') || '';
  if (r.status >= 500 || !ct.includes('json')) { offlineBanner(true); const x = new Error('unavailable'); x.unavailable = true; x.status = r.status; x.data = { error: 'unavailable' }; throw x; }
  offlineBanner(false);
  const data = await r.json();
  if (!r.ok) { const e = new Error((data && data.error) || 'error'); e.data = data || {}; e.status = r.status; throw e; }
  return data;
}
async function api(path, opts = {}) {
  const run = async () => detectMode() === 'server' ? remote(path, opts) : window.LocalAPI.handle(path, opts);
  return window.UX ? window.UX.withLoader(run) : run();
}
window.TFK_API = api;
const qs = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
function go(hash) { location.hash = hash; }
function parseHash() {
  const h = location.hash.replace(/^#/, '') || '/';
  const [path, query] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  return { path, parts, q: Object.fromEntries(new URLSearchParams(query || '')) };
}

// ---------------------------------------------------------------- layout
function headerHTML(activeCat) {
  const b = S.boot;
  const cats = b ? b.categories : [];
  const cartCount = S.cart ? S.cart.count : (b ? b.cart_count : 0);
  const me = S.me || (b && b.me);
  return `
  <div class="topbar"><div class="container">
    <div class="promises">
      <span>${ico('truck')} ${t('free_ship')}</span><span class="sep"></span>
      <span>${ico('refresh')} ${t('returns')}</span><span class="sep"></span>
      <span>${ico('cash')} ${t('cod')}</span>
    </div>
    <div class="lang">
      <button data-act="sound" class="tb-sound ${localStorage.getItem('tfk_sound') === 'off' ? 'off' : ''}" aria-label="${isAr() ? 'الصوت' : 'Sound'}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 10v4h3l4 3V7L7 10H4z"/><path d="M15 9.5a3.5 3.5 0 010 5"/><path d="M17.5 7a7 7 0 010 10"/></svg>
      </button>
      <button data-act="lang" data-v="ar" class="${isAr() ? 'on' : ''}">العربية</button>
      <button data-act="lang" data-v="en" class="${!isAr() ? 'on' : ''}">EN</button>
    </div>
  </div></div>
  <header class="header"><div class="container header-row">
    <a class="logo" href="#/">
      <span class="word"><span class="ar">تفصيلك</span><span class="lat">TAFSEELK</span></span>
    </a>
    <div class="search">
      <span class="ico">${ico('search')}</span>
      <input id="q" type="search" placeholder="${t('search_ph')}" autocomplete="off">
      <div class="suggest hidden" id="suggest"></div>
    </div>
    <div class="actions">
      <div class="lang-pill">
        <button data-act="lang" data-v="ar" class="${isAr() ? 'on' : ''}"><span dir="ltr">AR</span></button>
        <button data-act="lang" data-v="en" class="${!isAr() ? 'on' : ''}"><span dir="ltr">EN</span></button>
      </div>
      <button class="ux-sound ${localStorage.getItem('tfk_sound') === 'off' ? 'off' : ''}" data-act="sound" aria-label="${isAr() ? 'الصوت' : 'Sound'}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 10v4h3l4 3V7L7 10H4z"/><path d="M15 9.5a3.5 3.5 0 010 5"/><path d="M17.5 7a7 7 0 010 10"/></svg>
      </button>
      <button class="icon-btn" data-act="account">${ico('user')}<span class="lbl">${me ? esc(me.full_name.split(' ')[0]) : t('account')}</span></button>
      <a class="icon-btn" href="#/account/wishlist">${ico('heart')}<span class="lbl">${t('wishlist')}</span></a>
      <a class="icon-btn" href="#/cart">${ico('bag')}<span class="lbl">${t('cart')}</span>${cartCount ? `<span class="count">${cartCount}</span>` : ''}</a>
    </div>
  </div></header>
  <nav class="nav"><div class="container">
    <a href="#/" class="${!activeCat ? 'on' : ''}">${t('home')}</a>
    ${cats.map(c => `<a href="#/c/${c.slug}" class="${activeCat === c.slug || (c.children || []).some(k => k.slug === activeCat) ? 'on' : ''}">${esc(nm(c))}</a>`).join('')}
    <a class="deal" href="#/c/women?deals=1">${t('deals')}</a>
    <div class="right"><a href="#/account/orders">${t('f_track')}</a><a href="#/admin">${isAr() ? 'لوحة التحكم' : 'Admin'}</a></div>
  </div></nav>`;
}

function footerHTML() {
  return `<footer class="footer"><div class="container">
    <div class="footer-top">
      <div class="about">
        <div class="logo"><span class="word"><span class="ar">تفصيلك</span><span class="lat">TAFSEELK</span></span></div>
        <p>${t('f_about_text')}</p>
      </div>
      <div><h4>${t('f_shop')}</h4><ul>
        <li><a href="#/c/women">${isAr() ? 'نسائي' : 'Women'}</a></li>
        <li><a href="#/c/men">${isAr() ? 'رجالي' : 'Men'}</a></li>
        <li><a href="#/c/kids">${isAr() ? 'أطفال' : 'Kids'}</a></li>
        <li><a href="#/c/bags">${isAr() ? 'شنط وحقائب' : 'Bags'}</a></li>
        <li><a href="#/c/accessories">${isAr() ? 'إكسسوارات' : 'Accessories'}</a></li>
      </ul></div>
      <div><h4>${t('f_help')}</h4><ul>
        <li><a href="#/page/shipping">${t('f_ship')}</a></li>
        <li><a href="#/page/returns">${t('f_returns')}</a></li>
        <li><a href="#/page/sizes">${t('f_size')}</a></li>
        <li><a href="#/account/orders">${t('f_track')}</a></li>
        <li><a href="#/page/contact">${t('f_contact')}</a></li>
      </ul></div>
      <div><h4>${t('f_about')}</h4><ul>
        <li><a href="#/page/about">${t('f_about')}</a></li>
        <li><a href="#/page/terms">${t('f_terms')}</a></li>
        <li><a href="#/page/privacy">${t('f_privacy')}</a></li>
        <li><a href="#/admin">${isAr() ? 'دخول الإدارة' : 'Admin login'}</a></li>
      </ul></div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 تفصيلك · ${t('rights')}</span>
      <span class="modetag">${window.TFK_MODE === 'server' ? (isAr() ? 'متصل بقاعدة البيانات' : 'Live database') : (isAr() ? 'نسخة تجريبية · بيانات المتصفح' : 'Preview · browser data')}</span>
      <div class="pay"><span>VISA</span><span>MASTERCARD</span><span>${isAr() ? 'الدفع عند الاستلام' : 'CASH ON DELIVERY'}</span><span>${t('made')}</span></div>
    </div>
  </div></footer>`;
}

function shell(inner, activeCat, opts = {}) {
  if (opts.bare) return inner;
  return headerHTML(activeCat) + '<main id="main">' + inner + '</main>' + footerHTML();
}

// ---------------------------------------------------------------- pieces
function productCard(p, eager) {
  const wishOn = S.wishlistIds && S.wishlistIds.has(p.id);
  return `<a class="p-card reveal" href="#/p/${p.slug}">
    <div class="thumb">
      <img class="main" src="${p.image || 'img/placeholder.webp'}" alt="${esc(nm({ name_ar: p.name_ar, name_en: p.name_en }))}" loading="${eager ? 'eager' : 'lazy'}">
      ${p.image ? `<img class="alt" src="${p.image.replace('-1.webp', '-2.webp')}" alt="" loading="${eager ? 'eager' : 'lazy'}">` : ''}
      <div class="badges">
        ${p.discount ? `<span class="badge sale">-${p.discount}%</span>` : ''}
        ${p.is_flash ? `<span class="badge">${isAr() ? 'عرض' : 'Deal'}</span>` : ''}
        ${p.stock > 0 && p.stock < 6 ? `<span class="badge low">${isAr() ? 'آخر قطع' : 'Last pieces'}</span>` : ''}
        ${p.stock === 0 ? `<span class="badge">${t('out_stock')}</span>` : ''}
      </div>
      <button class="wish ${wishOn ? 'on' : ''}" data-act="wish" data-id="${p.id}" title="${t('add_wish')}">${ico('heart')}</button>
      <button class="quick" data-act="quickview" data-slug="${p.slug}">${ico('eye')} <span>${isAr() ? 'عرض سريع' : 'Quick view'}</span></button>
    </div>
    <div class="info">
      <span class="brand">${esc(isAr() ? p.brand.ar : p.brand.en)}</span>
      <span class="name">${esc(isAr() ? p.name_ar : p.name_en)}</span>
      <span class="rate">${stars(p.rating)} <span>(${num(p.rating_count)})</span></span>
      <div class="prices"><span class="price">${money(p.price)}</span>${p.compare_at_price ? `<span class="old">${money(p.compare_at_price)}</span>` : ''}</div>
      <div class="colors">${(p.color_hexes || []).slice(0, 4).map(h => `<i class="dot" style="background:${esc(h)}"></i>`).join('')}</div>
    </div>
  </a>`;
}
const gridOf = (items, eager) => `<div class="grid">${items.map(p => productCard(p, eager)).join('')}</div>`;

function crumbs(list) {
  return `<div class="container"><div class="crumbs">${list.map((x, i) => i ? `<span class="sep">/</span>${x.href ? `<a href="${x.href}">${esc(x.label)}</a>` : `<span>${esc(x.label)}</span>`}` : `<a href="#/">${t('home')}</a>`).join('')}</div></div>`;
}


const marqueeItems = () => {
  const items = isAr()
    ? ['خامات مصرية أصلية', 'شحن لكل 27 محافظة', 'الدفع عند الاستلام', 'استرجاع 14 يوم', 'تفصيل على مقاسك', 'من ورش مصرية']
    : ['Egyptian fabrics', 'Delivery to 27 governorates', 'Cash on delivery', '14-day returns', 'Made to measure', 'From Egyptian workshops'];
  return items.map(x => `<span>${x}</span><i></i>`).join('');
};
// ---------------------------------------------------------------- home
async function renderHome() {
  const h = await api('/home');
  const b = S.boot;
  const flashEnd = h.flash.length ? h.flash[0].flash_ends_at : null;
  const hero = 'img/hero.webp';
  const html = shell(`
  <div class="container">
    <section class="hero"><div class="hero-inner">
      <div class="hero-copy">
        <span class="eyebrow">${t('hero_eyebrow')}</span>
        <h1>${t('hero_title')}</h1>
        <p>${t('hero_sub')}</p>
        <div class="hero-cta">
          <a class="btn accent" href="#/c/women?sort=newest">${t('hero_cta')}</a>
          <a class="btn ghost" href="#/c/women?sort=popular">${t('hero_cta2')}</a>
        </div>
        <div class="hero-meta">
          <div><b><span dir="ltr">${num(h.stats.products)}+</span></b><span>${t('hero_s1')}</span></div>
          <div><b>27</b><span>${t('hero_s2')}</span></div>
          <div><b>14</b><span>${t('hero_s3')}</span></div>
        </div>
      </div>
      <div class="hero-media"><img src="${hero}" alt="تفصيلك"><span class="tag">${isAr() ? 'تشكيلة الشتاء' : 'Winter edit'}</span></div>
    </div></section>
  </div>
  <div class="marquee" aria-hidden="true"><div class="marquee-track">${marqueeItems()}${marqueeItems()}</div></div>
  <section class="trust"><div class="container">
    <div class="item">${ico('truck')}<div><b>${t('trust1')}</b><span>${t('trust1s')}</span></div></div>
    <div class="item">${ico('cash')}<div><b>${t('trust2')}</b><span>${t('trust2s')}</span></div></div>
    <div class="item">${ico('refresh')}<div><b>${t('trust3')}</b><span>${t('trust3s')}</span></div></div>
    <div class="item">${ico('leaf')}<div><b>${t('trust4')}</b><span>${t('trust4s')}</span></div></div>
  </div></section>
  <div class="container">
    <section class="section">
      <div class="section-head"><div><h2>${t('cat_title')}</h2><div class="sub">${t('cat_sub')}</div></div><a class="link" href="#/c/women">${t('see_all')} ${ico('arrow')}</a></div>
      <div class="cat-rail">
        ${h.categories.slice(0, 6).map(c => `<a class="cat-tile" href="#/c/${c.slug}"><img src="${c.image || 'img/placeholder.webp'}" alt="${esc(nm(c))}"><div class="label"><b>${esc(nm(c))}</b><span>${num(c.count)} ${t('items')}</span></div></a>`).join('')}
      </div>
    </section>
    ${h.flash.length ? `<section class="flash">
      <div class="flash-head">
        <div><h2>${t('flash_title')}</h2><div class="sub">${t('flash_sub')}</div></div>
        <div><div class="eyebrow" style="color:#B5ABA2;margin-bottom:6px">${t('ends_in')}</div><div class="countdown" id="countdown" data-end="${flashEnd || ''}">
          <div class="cell"><b data-u="h">--</b><span>${isAr() ? 'ساعة' : 'hrs'}</span></div>
          <div class="cell"><b data-u="m">--</b><span>${isAr() ? 'دقيقة' : 'min'}</span></div>
          <div class="cell"><b data-u="s">--</b><span>${isAr() ? 'ثانية' : 'sec'}</span></div>
        </div></div>
      </div>
      <div class="grid">${h.flash.slice(0, 4).map(p => productCard(p, true)).join('')}</div>
    </section>` : ''}
    <section class="section">
      <div class="section-head"><div><h2>${t('best')}</h2><div class="sub">${t('best_sub')}</div></div><a class="link" href="#/c/women?sort=popular">${t('see_all')} ${ico('arrow')}</a></div>
      ${gridOf(h.best, true)}
    </section>
    <section class="section">
      <div class="section-head"><div><h2>${t('newin')}</h2><div class="sub">${t('newin_sub')}</div></div><a class="link" href="#/c/women?sort=newest">${t('see_all')} ${ico('arrow')}</a></div>
      ${gridOf(h.fresh, true)}
    </section>
    <div class="split">
      <a class="editorial" href="#/c/men-jackets"><img src="img/ed-winter.webp" alt=""><div class="overlay"><h3>${t('ed1_title')}</h3><p>${t('ed1_sub')}</p><span class="link">${t('ed_link')} ${ico('arrow')}</span></div></a>
      <a class="editorial" href="#/c/women-galabeya"><img src="img/ed-home.webp" alt=""><div class="overlay"><h3>${t('ed2_title')}</h3><p>${t('ed2_sub')}</p><span class="link">${t('ed_link')} ${ico('arrow')}</span></div></a>
    </div>
    <section class="section">
      <div class="section-head"><div><h2>${t('brands_title')}</h2><div class="sub">${t('brands_sub')}</div></div></div>
      <div class="brands">
        ${h.brands.map(bd => `<a class="brand-tile" href="#/c/women?brand=${bd.slug}"><b>${esc(isAr() ? bd.name_ar : bd.name_en)}</b><span>${num(bd.count)} ${isAr() ? 'موديل' : 'styles'}</span></a>`).join('')}
      </div>
    </section>
    <section class="section">
      <div class="section-head"><div><h2>${t('featured')}</h2><div class="sub">${t('featured_sub')}</div></div></div>
      ${gridOf(h.featured, true)}
    </section>
    <div class="newsletter">
      <div><h3>${t('news_title')}</h3><p>${t('news_sub')}</p></div>
      <form data-act="newsletter"><input type="email" required placeholder="${isAr() ? 'إيميلك' : 'Your email'}"><button class="btn">${t('news_btn')}</button></form>
    </div>
  </div>`, null);
  $('#app').innerHTML = html;
  startCountdown();
}
function startCountdown() {
  const el = $('#countdown'); if (!el) return;
  const end = el.dataset.end ? new Date(el.dataset.end).getTime() : Date.now() + 6 * 3600 * 1000;
  const tick = () => {
    const d = Math.max(0, end - Date.now());
    const h = Math.floor(d / 3600000), m = Math.floor(d % 3600000 / 60000), s = Math.floor(d % 60000 / 1000);
    const set = (u, v) => { const n = el.querySelector(`[data-u="${u}"]`); if (n) n.textContent = String(v).padStart(2, '0'); };
    set('h', h); set('m', m); set('s', s);
  };
  tick(); clearInterval(window._cd); window._cd = setInterval(tick, 1000);
}

// ---------------------------------------------------------------- catalogue
async function renderCatalog() {
  const { parts, q } = parseHash();
  const slug = parts[1] || '';
  const params = { category: slug, q: q.q, brand: q.brand, size: q.size, color: q.color, min: q.min, max: q.max, rating: q.rating, in_stock: q.in_stock, sort: q.sort || 'popular', page: q.page || 1, perPage: q.view === 'list' ? 12 : 12, deals: q.deals };
  const data = await api('/products?' + qs(params));
  const cat = S.boot.categories.find(c => c.slug === slug) || (S.boot.categories.find(c => c.children.some(k => k.slug === slug))?.children.find(k => k.slug === slug));
  const title = q.q ? `"${esc(q.q)}"` : (cat ? nm(cat) : t('all'));
  const activeChips = [];
  if (q.brand) String(q.brand).split(',').forEach(bd => activeChips.push({ label: (S.boot.brands.find(x => x.slug === bd) || {}).name_ar || bd, k: 'brand' }));
  if (q.size) String(q.size).split(',').forEach(s => activeChips.push({ label: (isAr() ? 'مقاس ' : 'Size ') + sname(s), k: 'size' }));
  if (q.color) activeChips.push({ label: q.color, k: 'color' });
  if (q.rating) activeChips.push({ label: (isAr() ? 'تقييم ' : 'Rating ') + q.rating + '+', k: 'rating' });
  if (q.in_stock) activeChips.push({ label: t('in_stock'), k: 'in_stock' });
  if (q.min || q.max) activeChips.push({ label: `${q.min || 0} – ${q.max || '∞'}`, k: 'price' });
  const setQ = (patch) => { const n = { ...q, ...patch }; if (patch.page === undefined) delete n.page; go('#/' + (parts[0] === 'c' ? 'c/' + slug : 's') + '?' + qs(n)); };
  const html = shell(`
    ${crumbs([{ label: title }])}
    <div class="container">
      <div class="catalog-head">
        <div><h1>${title}</h1><div class="count">${num(data.total)} ${t('results')}${cat ? '' : ''}</div></div>
        <div class="toolbar">
          <button class="btn ghost sm" data-act="toggle-filters">${t('filters')} ${data.total ? `(${num(data.total)})` : ''}</button>
          <div class="select"><select data-act="sort">
            <option value="popular" ${params.sort === 'popular' ? 'selected' : ''}>${t('sort_pop')}</option>
            <option value="newest" ${params.sort === 'newest' ? 'selected' : ''}>${t('sort_new')}</option>
            <option value="price_asc" ${params.sort === 'price_asc' ? 'selected' : ''}>${t('sort_price_asc')}</option>
            <option value="price_desc" ${params.sort === 'price_desc' ? 'selected' : ''}>${t('sort_price_desc')}</option>
            <option value="discount" ${params.sort === 'discount' ? 'selected' : ''}>${t('sort_discount')}</option>
            <option value="rating" ${params.sort === 'rating' ? 'selected' : ''}>${t('sort_rating')}</option>
          </select></div>
          <div class="viewtoggle">
            <button data-act="view" data-v="grid" class="${S.view !== 'list' ? 'on' : ''}">${ico('grid')}</button>
            <button data-act="view" data-v="list" class="${S.view === 'list' ? 'on' : ''}">${ico('list')}</button>
          </div>
        </div>
      </div>
      <div class="catalog-body">
        <aside class="filters ${S.filtersOpen ? 'open' : ''}">
          <div class="fgroup"><h4>${t('brand')} ${activeChips.some(c => c.k === 'brand') ? `<span class="clr" data-act="clr" data-k="brand">${t('clear')}</span>` : ''}</h4>
            ${data.facets.brands.slice(0, 9).map(bd => `<label class="check"><input type="checkbox" data-act="facet" data-k="brand" data-v="${bd.slug}" ${String(q.brand || '').split(',').includes(bd.slug) ? 'checked' : ''}><span>${esc(isAr() ? bd.name_ar : bd.name_en)}</span><span class="n">${bd.n}</span></label>`).join('')}
          </div>
          <div class="fgroup"><h4>${t('size')}</h4><div class="sizes">
            ${data.facets.sizes.slice(0, 12).map(s => `<button class="size ${String(q.size || '').split(',').includes(s.size) ? 'on' : ''}" data-act="facet-toggle" data-k="size" data-v="${esc(s.size)}">${esc(sname(s.size))}</button>`).join('')}
          </div></div>
          <div class="fgroup"><h4>${t('color')}</h4><div class="swatches">
            ${data.facets.colors.slice(0, 14).map(c => `<button class="swatch ${q.color === c.color_ar ? 'on' : ''}" title="${esc(cname(c.color_ar))}" style="background:${esc(c.color_hex)}" data-act="facet-set" data-k="color" data-v="${esc(c.color_ar)}"></button>`).join('')}
          </div></div>
          <div class="fgroup"><h4>${t('price')}</h4>
            <div class="range"><input type="number" placeholder="${t('from')}" value="${q.min || ''}" data-act="price" data-k="min"><span>—</span><input type="number" placeholder="${t('to')}" value="${q.max || ''}" data-act="price" data-k="max"></div>
          </div>
          <div class="fgroup"><h4>${t('rating')}</h4>
            ${[4, 3, 2].map(r => `<label class="check"><input type="radio" name="rt" data-act="facet-set" data-k="rating" data-v="${r}" ${String(q.rating) === String(r) ? 'checked' : ''}><span>${stars(r)} ${isAr() ? 'وأعلى' : '& up'}</span></label>`).join('')}
          </div>
          <div class="fgroup"><h4>${t('availability')}</h4>
            <label class="check"><input type="checkbox" data-act="facet" data-k="in_stock" data-v="1" ${q.in_stock ? 'checked' : ''}><span>${t('in_stock')}</span></label>
          </div>
          <button class="btn ghost sm block" data-act="clear-filters">${t('clear_all')}</button>
        </aside>
        <div>
          ${activeChips.length ? `<div class="chips">${activeChips.map(c => `<span class="chip">${esc(c.label)}<button data-act="clr" data-k="${c.k}">${ico('close')}</button></span>`).join('')}</div>` : ''}
          ${data.items.length ? `<div class="grid ${S.view === 'list' ? 'list' : ''}">${data.items.map(p => productCard(p) + (S.view === 'list' ? `<div class="desc">${esc((isAr() ? p.brand.ar + ' · ' : p.brand.en + ' · ') + (p.stock > 0 ? (isAr() ? 'متوفر' : 'In stock') : (isAr() ? 'خلص' : 'Out of stock')))}</div>` : '')).join('')}</div>` : `<div class="empty"><h3>${t('no_results')}</h3><p>${t('no_results_sub')}</p><div style="margin-top:16px"><button class="btn" data-act="clear-filters">${t('clear_all')}</button></div></div>`}
          ${data.pages > 1 ? `<div class="pagination">
            <button data-act="page" data-v="${data.page - 1}" ${data.page <= 1 ? 'disabled' : ''}>${isAr() ? 'السابق' : 'Prev'}</button>
            ${Array.from({ length: data.pages }, (_, i) => i + 1).filter(p => p === 1 || p === data.pages || Math.abs(p - data.page) <= 1).map((p, i, arr) => (i && p - arr[i - 1] > 1 ? '<span class="gap">…</span>' : '') + `<button class="${p === data.page ? 'on' : ''}" data-act="page" data-v="${p}">${p}</button>`).join('')}
            <button data-act="page" data-v="${data.page + 1}" ${data.page >= data.pages ? 'disabled' : ''}>${isAr() ? 'التالي' : 'Next'}</button>
          </div>` : ''}
        </div>
      </div>
    </div>`, slug);
  $('#app').innerHTML = html;
}

// ---------------------------------------------------------------- product
async function renderProduct(slug) {
  const p = await api('/products/' + slug);
  S.pdp = { p, size: null, color: p.colors[0].ar, qty: 1, img: 0, gov: 1 };
  const variantFor = (size, color) => p.variants.find(v => v.size === size && v.color_ar === color);
  const sizeStock = (size) => p.variants.filter(v => v.size === size && v.color_ar === S.pdp.color).reduce((s, v) => s + v.stock, 0);
  const html = shell(`
    ${crumbs([{ label: nm(p.category), href: '#/c/' + p.category.slug }, { label: nm(p) }])}
    <div class="container">
      <div class="pdp">
        <div class="gallery">
          <div class="thumbs">${p.images.map((im, i) => `<button class="${i === 0 ? 'on' : ''}" data-act="thumb" data-i="${i}"><img src="${im.url}" alt=""></button>`).join('')}</div>
          <div class="main-shot" id="shot"><img id="mainimg" src="${p.images[0].url}" alt="${esc(nm(p))}"><span class="zoomhint">${t('zoom')}</span></div>
        </div>
        <div class="pdp-info">
          <span class="pdp-brand">${esc(nm(p.brand))}</span>
          <h1>${esc(nm(p))}</h1>
          <div class="pdp-rate">${stars(p.rating, p.rating_count)} <span>·</span> <span>${num(p.sold)} ${isAr() ? 'قطعة اتباعت' : 'sold'}</span></div>
          ${p.seller ? `<div class="pdp-seller">${ico('shield')}<span>${isAr() ? 'بيعت بواسطة' : 'Sold by'} <b>${esc(isAr() ? p.seller.ar : p.seller.en)}</b> · ${esc(cityName(p.seller.city))} · ${p.seller.rating.toFixed(1)} ★ · ${num(p.seller.orders)} ${isAr() ? 'طلب' : 'orders'}</span></div>` : ''}
          <div class="pdp-price">
            <span class="now">${money(p.price)}</span>
            ${p.compare_at_price ? `<span class="was">${money(p.compare_at_price)}</span><span class="save">${isAr() ? 'وفّر' : 'Save'} ${p.discount}%</span>` : ''}
          </div>
          <div class="opt">
            <div class="lbl">${t('color')}: <span id="colorName">${esc(cname(S.pdp.color))}</span></div>
            <div class="colors">${p.colors.map(c => `<button class="color-dot ${c.ar === S.pdp.color ? 'on' : ''}" style="background:${esc(c.hex)}" title="${esc(cname(c.ar))}" data-act="color" data-v="${esc(c.ar)}"></button>`).join('')}</div>
          </div>
          <div class="opt">
            <div class="lbl">${t('size')} <button class="clr" data-act="size-guide" style="color:var(--accent);font-size:12px">${t('size_guide')}</button></div>
            <div class="sizes" id="sizes">${p.sizes.map(s => `<button class="size ${sizeStock(s) === 0 ? 'out' : ''}" data-act="size" data-v="${esc(s)}">${esc(sname(s))}</button>`).join('')}</div>
          </div>
          <div class="opt">
            <div class="lbl">${t('qty')}</div>
            <div class="qty"><button data-act="qty" data-v="-1">−</button><span id="qtyv">1</span><button data-act="qty" data-v="1">+</button></div>
          </div>
          <div class="buy-row">
            <button class="btn accent" data-act="add-cart">${ico('bag')} ${t('add_cart')}</button>
            <button class="btn ghost" data-act="wish" data-id="${p.id}" style="flex:0 0 52px">${ico('heart')}</button>
          </div>
          <div class="stock-note" id="stocknote"><span class="dot"></span><span>${t('in_stock_note')}</span></div>
          <div class="delivery">
            <div class="row">${ico('truck')} <span>${t('deliver_to')}</span>
              <select data-act="gov">${S.boot.governorates.map(g => `<option value="${g.id}">${esc(isAr() ? g.name_ar : g.name_en)}</option>`).join('')}</select>
            </div>
            <div class="row" id="etarow">${ico('clock')} <span id="eta">${t('delivery_est')}: 2–5 ${isAr() ? 'أيام عمل' : 'working days'} · ${money(45)}</span></div>
            <div class="row">${ico('cash')} <span>${t('cod_note')}</span></div>
          </div>
          <div class="acc">
            <details open><summary>${t('desc')}</summary><div class="body">${esc(isAr() ? p.description_ar : p.description_en)}</div></details>
            <details><summary>${t('fabric')}</summary><div class="body">${esc(isAr() ? p.fabric_ar : p.fabric_en)}</div></details>
            <details><summary>${t('care')}</summary><div class="body">${esc(isAr() ? p.care_ar : p.care_en)}</div></details>
            <details><summary>${t('shipping_returns')}</summary><div class="body">${isAr() ? 'شحن لكل محافظات مصر خلال 2–5 أيام عمل، والدفع عند الاستلام متاح. الاسترجاع خلال 14 يوم من التسليم بشرط إن القطعة ما اتلبستش والتابلوه موجود.' : 'Delivery across Egypt in 2–5 working days with cash on delivery. Returns accepted within 14 days of delivery, unworn with tags attached.'}</div></details>
          </div>
        </div>
      </div>
      <section class="reviews-wrap">
        <div class="reviews-head">
          <div>
            <div class="rating-big">${p.rating.toFixed(1)}<span>/5</span></div>
            <div style="margin-top:6px">${stars(p.rating)} <span class="muted" style="font-size:12px">${num(p.rating_count)} ${t('reviews')}</span></div>
            <div class="bars">${p.breakdown.map(b => `<div class="bar"><span>${b.stars} ${STAR_SVG}</span><div class="track"><div class="fill" style="width:${p.rating_count ? Math.round(b.count / p.rating_count * 100) : 0}%"></div></div><span>${b.count}</span></div>`).join('')}</div>
          </div>
          <div>
            <div class="section-head" style="margin-bottom:14px"><h2 style="font-size:20px">${t('reviews')}</h2><button class="btn ghost sm" data-act="write-review" data-id="${p.id}">${t('write_review')}</button></div>
            ${p.reviews.length ? p.reviews.map(r => `<div class="review">
              <div><div>${stars(r.rating)}</div><div style="font-size:14px;font-weight:500;margin-top:6px">${esc(r.title_ar || '')}</div>
                <div class="who">${esc(r.full_name)} ${r.is_verified ? `<span class="ver">${ico('check')} ${isAr() ? 'شراء موثق' : 'Verified'}</span>` : ''} <span>· ${dateFmt(r.created_at)}</span></div>
                <p>${esc(r.body_ar)}</p><div class="helpful">${isAr() ? 'مفيد' : 'Helpful'} (${r.helpful_count})</div></div>
              ${r.photo_url ? `<img class="photo" src="${r.photo_url}" alt="">` : ''}
            </div>`).join('') : `<p class="muted">${isAr() ? 'لسه مفيش تقييمات لهذا المنتج.' : 'No reviews yet.'}</p>`}
          </div>
        </div>
      </section>
      <div class="mobile-buy">
        <div class="mb-price"><b>${money(p.price)}</b>${p.compare_at_price ? `<em>−${p.discount}%</em>` : ''}</div>
        <div class="mb-qty">
          <button data-act="qty" data-v="-1" aria-label="minus">−</button><span id="mbqty">1</span><button data-act="qty" data-v="1" aria-label="plus">+</button>
        </div>
        <button class="btn accent mb-add" data-act="add-cart">${t('add_cart')}</button>
      </div>
      ${p.related.length ? `<section class="related"><div class="section-head"><div><h2>${t('related')}</h2></div></div>${gridOf(p.related)}</section>` : ''}
    </div>`, p.category.slug);
  $('#app').innerHTML = html;
  const shot = $('#shot');
  shot.addEventListener('click', e => {
    if (!window.matchMedia('(hover: none)').matches) return;
    const r = shot.getBoundingClientRect();
    const img = $('#mainimg');
    img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
    shot.classList.toggle('zoomed');
  });
  shot.addEventListener('mousemove', e => { const r = shot.getBoundingClientRect(); $('#mainimg').style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; shot.classList.add('zoom'); });
  shot.addEventListener('mouseleave', () => shot.classList.remove('zoom'));
  updatePdp();
}
function updatePdp() {
  if (!S.pdp) return;
  const { p, color, size } = S.pdp;
  const v = size ? p.variants.find(x => x.size === size && x.color_ar === color) : null;
  const stock = v ? v.stock : p.variants.filter(x => x.color_ar === color).reduce((s, x) => s + x.stock, 0);
  const note = $('#stocknote');
  if (note) {
    if (!v) { note.className = 'stock-note'; note.innerHTML = `<span class="dot"></span><span>${t('in_stock_note')}</span>`; }
    else if (stock === 0) { note.className = 'stock-note low'; note.innerHTML = `<span class="dot"></span><span>${t('out_stock')}</span>`; }
    else if (stock < 6) { note.className = 'stock-note low'; note.innerHTML = `<span class="dot"></span><span>${t('low_stock')} · ${stock}</span>`; }
    else { note.className = 'stock-note'; note.innerHTML = `<span class="dot"></span><span>${t('in_stock_note')}</span>`; }
  }
  $$('#sizes .size').forEach(b => {
    const s = b.dataset.v;
    const st = p.variants.filter(x => x.size === s && x.color_ar === color).reduce((a, x) => a + x.stock, 0);
    b.classList.toggle('out', st === 0);
    b.classList.toggle('on', s === size);
  });
  $$('.color-dot').forEach(b => b.classList.toggle('on', b.dataset.v === color));
  const cn = $('#colorName'); if (cn) cn.textContent = cname(color);
  const qv = $('#qtyv'); if (qv) qv.textContent = S.pdp.qty;
  const mq = $('#mbqty'); if (mq) mq.textContent = S.pdp.qty;
  const gov = S.boot.governorates.find(g => String(g.id) === String(S.pdp.gov)) || S.boot.governorates[0];
  const eta = $('#eta'); if (eta) eta.textContent = `${t('delivery_est')}: ${gov.delivery_days_min}–${gov.delivery_days_max} ${isAr() ? 'أيام عمل' : 'working days'} · ${money(gov.shipping_fee)}`;
}

// ---------------------------------------------------------------- cart
async function refreshCart(gov) {
  S.cart = await api('/cart' + (gov ? '?gov=' + gov : ''));
  return S.cart;
}
function cartHTML(c) {
  const ship = c.shipping === null ? null : c.shipping;
  return `<div class="container">
    <div class="page-head"><div><h1>${t('cart_title')}</h1><div class="meta">${c.count} ${isAr() ? 'قطعة' : 'items'}</div></div><a class="btn-link" href="#/c/women">${t('continue')}</a></div>
    ${!c.items.length ? `<div class="empty" style="margin:40px 0"><h3>${t('cart_empty')}</h3><p>${t('cart_empty_sub')}</p><div style="margin-top:16px"><a class="btn" href="#/c/women?sort=popular">${t('continue')}</a></div></div>` : `
    <div class="cart-layout">
      <div class="cart-list">
        ${c.items.map(it => `<div class="cart-item">
          <img class="im" src="${it.img}" alt="">
          <div><a class="nm" href="#/p/${it.slug}">${esc(it.name_ar)}</a>
            <div class="vr"><span>${esc(it.brand_ar)}</span><span>·</span><span>${t('size')}: ${esc(sname(it.size))}</span><span>·</span><span><i class="sw" style="background:${esc(it.color_hex)}"></i> ${esc(cname(it.color_ar))}</span></div>
            <div class="qty"><button data-act="cart-qty" data-id="${it.id}" data-v="${it.quantity - 1}">−</button><span>${it.quantity}</span><button data-act="cart-qty" data-id="${it.id}" data-v="${it.quantity + 1}" ${it.quantity >= it.stock ? 'disabled' : ''}>+</button></div>
            ${it.quantity >= it.stock ? `<div class="muted" style="font-size:11.5px;margin-top:6px">${isAr() ? 'أقصى كمية متاحة' : 'Max available'}: ${it.stock}</div>` : ''}
          </div>
          <div class="right"><span class="pr">${money(it.unit_price * it.quantity)}</span><button class="rm" data-act="cart-remove" data-id="${it.id}">${t('remove')}</button></div>
        </div>`).join('')}
      </div>
      <div class="summary">
        <h3>${isAr() ? 'ملخص الطلب' : 'Order summary'}</h3>
        <div class="sum-row"><span>${t('subtotal')}</span><b>${money(c.subtotal)}</b></div>
        ${c.promo ? `<div class="applied"><span>${esc(c.promo.code)} · ${money(c.discount)}</span><button data-act="remove-promo">${t('remove')}</button></div>` : `<form class="promo-row" data-act="promo"><input name="code" placeholder="${t('promo')}"><button class="btn ghost sm">${t('apply_promo')}</button></form>`}
        <div class="sum-row"><span>${t('shipping')}</span><b>${ship === null ? (isAr() ? 'يتحدد في الدفع' : 'At checkout') : (ship === 0 ? t('free') : money(ship))}</b></div>
        <div class="sum-row total"><span>${t('total')}</span><b>${money(c.subtotal - c.discount + (ship || 0))}</b></div>
        <div style="margin-top:16px"><a class="btn accent block" href="#/checkout">${t('checkout')} ${ico('arrow')}</a></div>
        <div class="note">${ico('truck')}<span>${t('free_ship_hint')}</span></div>
        <div class="note">${ico('shield')}<span>${isAr() ? 'دفع آمن · استرجاع خلال 14 يوم' : 'Secure payment · 14-day returns'}</span></div>
      </div>
    </div>`}
  </div>`;
}
async function renderCart() {
  const c = await refreshCart();
  $('#app').innerHTML = shell(cartHTML(c), null);
  updateCartBadge();
}

// ---------------------------------------------------------------- checkout
async function renderCheckout() {
  const c = await refreshCart(1);
  if (!c.items.length) { go('#/cart'); return; }
  const me = S.me;
  const addrs = me ? (await api('/me')).addresses : [];
  S.co = { attempt: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)), gov: addrs[0] ? addrs[0].governorate_id : 1, addrId: addrs[0] ? addrs[0].id : null, ship: 'standard', pay: 'cod', useNew: !addrs.length };
  const govOpts = S.boot.governorates.map(g => `<option value="${g.id}" ${g.id === S.co.gov ? 'selected' : ''}>${esc(isAr() ? g.name_ar : g.name_en)}</option>`).join('');
  const shipCost = (gid) => { const g = S.boot.governorates.find(x => x.id === Number(gid)); return c.subtotal >= 1500 ? 0 : g.shipping_fee; };
  const html = shell(`<div class="container">
    <div class="demo-note">${ico('shield')}<span>${isAr() ? '<b>متجر تجريبي.</b> مفيش طلبات حقيقية ولا مدفوعات بتتم. متكتبش بياناتك الحقيقية ولا رقم كارت حقيقي، استخدم أي بيانات تجريبية.' : '<b>Demo store.</b> No real orders or payments are taken. Do not enter real personal details or a real card number. Use any sample details.'}</span></div>
    <div class="page-head"><h1>${t('checkout_title')}</h1><div class="meta">${c.count} ${isAr() ? 'قطعة' : 'items'} · ${money(c.subtotal)}</div></div>
    <div class="steps"><div class="s on"><span class="num">1</span>${t('step1')}</div><span class="ln"></span><div class="s on"><span class="num">2</span>${t('step2')}</div><span class="ln"></span><div class="s on"><span class="num">3</span>${t('step3')}</div><span class="ln"></span><div class="s on"><span class="num">4</span>${t('step4')}</div></div>
    <div class="checkout">
      <form id="coform">
        <div class="block">
          <h3><span class="num">1</span> ${t('step1')}</h3>
          ${addrs.length ? `<div id="addrlist">${addrs.map(a => `<label class="addr-option ${a.id === S.co.addrId ? 'on' : ''}" data-act="pick-addr" data-id="${a.id}" data-gov="${a.governorate_id}">
            <span class="radio"></span><div><b>${esc(a.label)} · ${esc(a.recipient_name)}</b><p>${esc(a.street)}${a.building ? ', ' + esc(a.building) : ''} · ${esc(a.area || '')} · ${esc(a.city)} · ${esc(isAr() ? a.gov_ar : a.gov_en)}<br>${esc(a.phone)}</p></div></label>`).join('')}
            <button type="button" class="btn ghost sm" data-act="new-addr">+ ${t('new_addr')}</button></div>` : ''}
          <div id="addrform" class="${addrs.length ? 'hidden' : ''}" style="margin-top:${addrs.length ? '14px' : '0'}">
            <div class="form-grid">
              <div class="field"><label>${t('recipient')}</label><input name="recipient_name" required value="${esc(me ? me.full_name : '')}"></div>
              <div class="field"><label>${t('phone')}</label><input name="phone" required value="${esc(me ? me.phone : '')}" placeholder="01xxxxxxxxx"></div>
              ${me ? '' : `<div class="field full"><label>${t('email')}</label><input name="email" type="email" required placeholder="demo@example.com"></div>`}
              <div class="field"><label>${t('gov')}</label><select name="governorate_id" data-act="co-gov">${govOpts}</select></div>
              <div class="field"><label>${t('city')}</label><input name="city" required placeholder="${isAr() ? 'مدينة نصر' : 'Nasr City'}"></div>
              <div class="field"><label>${t('area')}</label><input name="area" placeholder="${isAr() ? 'الحي العاشر' : '10th district'}"></div>
              <div class="field"><label>${t('street')}</label><input name="street" required placeholder="${isAr() ? 'شارع مصطفى النحاس' : 'Street name'}"></div>
              <div class="field"><label>${t('building')}</label><input name="building"></div>
              <div class="field"><label>${t('floor')}</label><input name="floor"></div>
              <div class="field"><label>${t('apt')}</label><input name="apartment"></div>
              <div class="field"><label>${t('landmark')}</label><input name="landmark"></div>
            </div>
          </div>
        </div>
        <div class="block">
          <h3><span class="num">2</span> ${t('ship_method')}</h3>
          <label class="pay-option ${S.co.ship === 'standard' ? 'on' : ''}" data-act="ship" data-v="standard"><span class="radio"></span><div><b>${t('standard')}</b><span>${t('standard_s')}</span></div><span class="logo" id="shipcost">${money(shipCost(S.co.gov))}</span></label>
          <label class="pay-option ${S.co.ship === 'express' ? 'on' : ''}" data-act="ship" data-v="express"><span class="radio"></span><div><b>${t('express')}</b><span>${t('express_s')}</span></div><span class="logo">+ ${money(40)}</span></label>
        </div>
        <div class="block">
          <h3><span class="num">3</span> ${t('pay_method')}</h3>
          <label class="pay-option ${S.co.pay === 'cod' ? 'on' : ''}" data-act="pay" data-v="cod"><span class="radio"></span><div><b>${t('pay_cod')}</b><span>${t('pay_cod_s')}</span></div><span class="logo">COD</span></label>
          <label class="pay-option ${S.co.pay === 'card' ? 'on' : ''}" data-act="pay" data-v="card"><span class="radio"></span><div><b>${t('pay_card')}</b><span>${isAr() ? 'بطاقة تجريبية ثابتة، مفيش دفع حقيقي' : 'Fixed test card, no real payment'}</span></div><span class="logo">VISA</span></label>
          <div id="cardform" class="${S.co.pay === 'card' ? '' : 'hidden'}" style="margin-top:14px">
            <div class="form-grid">
              <div class="field full"><label>${t('card_number')}</label><input class="preset" readonly tabindex="-1" value="•••• •••• •••• 4242" aria-label="demo card"></div>
              <div class="field"><label>${t('expiry')}</label><input class="preset" readonly tabindex="-1" value="12/30"></div>
              <div class="field"><label>${t('cvv')}</label><input class="preset" readonly tabindex="-1" value="•••"></div>
            </div>
          </div>
        </div>
        <div class="block">
          <h3><span class="num">4</span> ${t('review_order')}</h3>
          <div class="review-items">${c.items.map(it => `<div class="review-item"><img src="${it.img}" alt=""><div><b style="font-weight:500">${esc(it.name_ar)}</b><div class="muted">${esc(sname(it.size))} · ${esc(cname(it.color_ar))}</div></div><span class="q">×${it.quantity}</span><b style="margin-inline-start:14px">${money(it.unit_price * it.quantity)}</b></div>`).join('')}</div>
          <div class="field full" style="margin-top:14px"><label>${t('order_note')}</label><textarea name="note"></textarea></div>
        </div>
      </form>
      <div class="summary">
        <h3>${isAr() ? 'ملخص الطلب' : 'Order summary'}</h3>
        <div class="sum-row"><span>${t('subtotal')} (${c.count})</span><b>${money(c.subtotal)}</b></div>
        ${c.discount ? `<div class="sum-row"><span>${t('discount')} ${c.promo ? '(' + esc(c.promo.code) + ')' : ''}</span><b>−${money(c.discount)}</b></div>` : ''}
        <div class="sum-row"><span>${t('shipping')}</span><b id="sumship">${money(shipCost(S.co.gov) + (S.co.ship === 'express' ? 40 : 0))}</b></div>
        <div class="sum-row"><span>${isAr() ? 'رسوم التحصيل' : 'COD fee'}</span><b id="sumcod">${money(S.co.pay === 'cod' ? 10 : 0)}</b></div>
        <div class="sum-row total"><span>${t('total')}</span><b id="sumtotal">${money(c.subtotal - c.discount + shipCost(S.co.gov) + (S.co.ship === 'express' ? 40 : 0) + (S.co.pay === 'cod' ? 10 : 0))}</b></div>
        <div style="margin-top:18px"><button class="btn accent block" data-act="place-order">${t('place_order')}</button></div>
        <div class="note">${ico('shield')}<span>${isAr() ? 'بياناتك محفوظة ومش بنشاركها مع حد.' : 'Your data stays private.'}</span></div>
      </div>
    </div>
  </div>`, null);
  $('#app').innerHTML = html;
  S.co.cart = c;
  presetCheckout();
}
const DEMO = { recipient_name: 'عميل تجريبي', phone: '01000000000', email: 'demo@example.com', city: 'مدينة نصر', area: 'الحي العاشر', street: 'شارع تجريبي 1', building: '1', floor: '1', apartment: '1', landmark: 'عنوان تجريبي' };
function presetCheckout() {
  const f = $('#coform'); if (!f) return;
  const DEMO_EN = { recipient_name: 'Demo Customer', city: 'Nasr City', area: '10th District', street: 'Sample Street 1', landmark: 'Sample address' };
  Object.entries(DEMO).forEach(([k, v]) => {
    const inp = f.querySelector(`[name="${k}"]`); if (!inp) return;
    inp.value = (!isAr() && DEMO_EN[k]) || v; inp.readOnly = true; inp.classList.add('preset');
    inp.setAttribute('tabindex', '-1');
  });
  const note = f.querySelector('[name="note"]'); if (note) { note.value = ''; note.readOnly = true; note.placeholder = isAr() ? 'غير متاح في النسخة التجريبية' : 'Not available in the demo'; }
}
function coTotals() {
  const c = S.co.cart;
  const g = S.boot.governorates.find(x => x.id === Number(S.co.gov));
  const ship = (c.subtotal >= 1500 ? 0 : g.shipping_fee) + (S.co.ship === 'express' ? 40 : 0);
  const cod = S.co.pay === 'cod' ? 10 : 0;
  const total = c.subtotal - c.discount + ship + cod;
  const set = (sel, v) => { const e = $(sel); if (e) e.textContent = money(v); };
  set('#sumship', ship); set('#sumcod', cod); set('#sumtotal', total);
  const sc = $('#shipcost'); if (sc) sc.textContent = money(c.subtotal >= 1500 ? 0 : g.shipping_fee);
  return { ship, cod, total };
}

// ---------------------------------------------------------------- confirmation
async function renderConfirm(number) {
  const o = S.lastOrder && S.lastOrder.order_number === number ? S.lastOrder : null;
  const html = shell(`<div class="container"><div class="confirm">
    <div class="tick">${ico('check')}</div>
    <h1>${t('order_ok')}</h1>
    <p class="muted" style="margin-top:8px">${t('order_ok_sub')}</p>
    <div class="num">${t('order_num')}: ${esc(number)}</div>
    <div class="eta">${ico('truck')} ${t('eta')}: ${o ? dateFmt(o.eta_from) + ' – ' + dateFmt(o.eta_to) : ''}</div>
    <div class="card">
      <h3 style="font-size:15px;margin-bottom:14px">${t('order_details')}</h3>
      ${o && o.items ? o.items.map(it => `<div class="review-item"><img src="${it.img}" alt=""><div><b style="font-weight:500">${esc(it.name_ar)}</b><div class="muted">${esc(sname(it.size))} · ${esc(cname(it.color_ar))} ×${it.quantity}</div></div><b style="margin-inline-start:auto">${money(it.unit_price * it.quantity)}</b></div>`).join('') : ''}
      <div class="kv" style="margin-top:12px"><span>${t('total')}</span><b>${o ? money(o.grand_total) : ''}</b></div>
      <div class="kv"><span>${t('pay_method')}</span><b>${o && o.payment_method === 'card' ? t('pay_card') : t('pay_cod')}</b></div>
    </div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:26px">
      <a class="btn" href="#/account/orders">${t('track_order')}</a>
      <a class="btn ghost" href="#/c/women">${t('shop_more')}</a>
    </div>
  </div></div>`, null);
  $('#app').innerHTML = html;
}

// ---------------------------------------------------------------- account
const STATUS_KEY = { placed: 'order_placed', confirmed: 'order_confirmed', shipped: 'order_shipped', delivered: 'order_delivered', returned: 'order_returned', cancelled: 'order_cancelled' };
const statusChip = (s) => `<span class="status ${s}">${t(STATUS_KEY[s] || s)}</span>`;
function sideHTML(active) {
  const me = S.me || {};
  return `<aside class="side">
    <div class="who"><span class="av">${esc((me.full_name || '؟').slice(0, 1))}</span><div><b>${esc(me.full_name || '')}</b><span>${esc(me.email || '')}</span></div></div>
    <nav>
      <a href="#/account/orders" class="${active === 'orders' ? 'on' : ''}">${ico('box')} ${t('my_orders')}</a>
      <a href="#/account/addresses" class="${active === 'addresses' ? 'on' : ''}">${ico('pin')} ${t('addresses')}</a>
      <a href="#/account/wishlist" class="${active === 'wishlist' ? 'on' : ''}">${ico('heart')} ${t('my_wishlist')}</a>
      <a href="#/account/returns" class="${active === 'returns' ? 'on' : ''}">${ico('refresh')} ${t('my_returns')}</a>
      <a href="#" data-act="logout">${ico('user')} ${t('logout')}</a>
    </nav>
  </aside>`;
}
async function renderAccount(active, number) {
  if (!S.me) { openAuth(); return; }
  if (active === 'orders' && number) return renderOrderDetail(number);
  let body = '';
  if (active === 'orders') {
    const { orders } = await api('/account/orders');
    body = `<div class="page-head" style="border:0;padding-top:0"><h1>${t('my_orders')}</h1><div class="meta">${orders.length} ${isAr() ? 'طلب' : 'orders'}</div></div>
      ${orders.length ? `<table class="orders-table"><thead><tr><th>${t('order_num')}</th><th>${t('date')}</th><th>${t('status')}</th><th>${t('amount')}</th><th></th></tr></thead><tbody>
      ${orders.map(o => `<tr><td><b>${esc(o.order_number)}</b><div class="muted" style="font-size:11.5px">${esc((o.item_names || []).join(' · '))}</div></td><td>${dateFmt(o.placed_at)}</td><td>${statusChip(o.status)}</td><td><b>${money(o.grand_total)}</b></td><td><a class="btn-link" href="#/account/orders/${o.order_number}">${t('details')}</a></td></tr>`).join('')}
      </tbody></table>` : `<div class="empty"><h3>${isAr() ? 'مفيش طلبات لسه' : 'No orders yet'}</h3><p>${isAr() ? 'ابدأ من الأكثر مبيعاً' : 'Start with the best sellers'}</p></div>`}`;
  } else if (active === 'addresses') {
    const { addresses } = await api('/me');
    body = `<div class="page-head" style="border:0;padding-top:0"><h1>${t('addresses')}</h1></div>
      <div class="card-box"><h3>${t('new_addr')}</h3><form data-act="new-address-form"><div class="form-grid">
        <div class="field"><label>${t('recipient')}</label><input name="recipient_name" required value="${esc(S.me.full_name)}"></div>
        <div class="field"><label>${t('phone')}</label><input name="phone" required value="${esc(S.me.phone)}"></div>
        <div class="field"><label>${t('gov')}</label><select name="governorate_id">${S.boot.governorates.map(g => `<option value="${g.id}">${esc(isAr() ? g.name_ar : g.name_en)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('city')}</label><input name="city" required></div>
        <div class="field"><label>${t('street')}</label><input name="street" required></div>
        <div class="field"><label>${t('building')}</label><input name="building"></div>
      </div><div style="margin-top:14px"><button class="btn sm">${t('save_addr')}</button></div></form></div>
      ${addresses.map(a => `<div class="addr-card"><b>${esc(a.label)} · ${esc(a.recipient_name)}</b>${esc(a.street)}${a.building ? ', ' + esc(a.building) : ''} · ${esc(a.city)} · ${esc(isAr() ? a.gov_ar : a.gov_en)}<br>${esc(a.phone)}<div class="acts"><button data-act="del-address" data-id="${a.id}">${isAr() ? 'حذف' : 'Delete'}</button></div></div>`).join('')}`;
  } else if (active === 'wishlist') {
    const { items } = await api('/account/wishlist');
    body = `<div class="page-head" style="border:0;padding-top:0"><h1>${t('my_wishlist')}</h1><div class="meta">${items.length}</div></div>
      ${items.length ? gridOf(items) : `<div class="empty"><h3>${t('wishlist_empty')}</h3><p>${isAr() ? 'اضغط على القلب في أي منتج عشان يتحفظ هنا' : 'Tap the heart on any product to save it here'}</p></div>`}`;
  } else if (active === 'returns') {
    const { orders } = await api('/account/orders');
    const delivered = orders.filter(o => ['delivered', 'returned'].includes(o.status));
    body = `<div class="page-head" style="border:0;padding-top:0"><h1>${t('my_returns')}</h1></div>
      ${delivered.length ? delivered.map(o => `<div class="card-box"><div style="display:flex;justify-content:space-between;align-items:center"><b>${esc(o.order_number)}</b>${statusChip(o.status)}</div>
        <p class="muted" style="font-size:12.5px;margin-top:6px">${esc((o.item_names || []).join(' · '))} · ${dateFmt(o.placed_at)}</p>
        <div style="margin-top:12px"><button class="btn ghost sm" data-act="open-return" data-order="${esc(o.order_number)}">${t('request_return')}</button></div></div>`).join('') : `<div class="empty"><h3>${isAr() ? 'مفيش طلبات مكتملة' : 'No delivered orders'}</h3><p>${isAr() ? 'الاسترجاع متاح بعد التسليم خلال 14 يوم' : 'Returns open after delivery for 14 days'}</p></div>`}`;
  }
  $('#app').innerHTML = shell(`<div class="container"><div class="account">${sideHTML(active)}<div>${body}</div></div></div>`, null);
}
async function renderOrderDetail(number) {
  const d = await api('/account/orders/' + number);
  const o = d.order;
  const flow = ['placed', 'confirmed', 'shipped', 'delivered'];
  const done = flow.indexOf(o.status);
  $('#app').innerHTML = shell(`<div class="container">
    ${crumbs([{ label: t('my_orders'), href: '#/account/orders' }, { label: o.order_number }])}
    <div class="page-head"><div><h1>${esc(o.order_number)}</h1><div class="meta">${dateFmt(o.placed_at)} · ${d.items.length} ${t('items')}</div></div>${statusChip(o.status)}</div>
    <div class="order-detail" style="padding-top:24px">
      <div>
        <div class="card-box"><h3>${t('order_items')}</h3>
          ${d.items.map(it => `<div class="review-item"><img src="${it.image_url}" alt=""><div><b style="font-weight:500">${esc(it.product_name_ar)}</b><div class="muted">${esc(sname(it.size))} · ${esc(cname(it.color_ar))} ×${it.quantity}</div></div><b style="margin-inline-start:auto">${money(it.line_total)}</b></div>`).join('')}
          <div class="kv" style="margin-top:14px"><span>${t('subtotal')}</span><b>${money(o.subtotal)}</b></div>
          ${o.discount_total ? `<div class="kv"><span>${t('discount')} ${o.promo_code ? '(' + esc(o.promo_code) + ')' : ''}</span><b>−${money(o.discount_total)}</b></div>` : ''}
          <div class="kv"><span>${t('shipping')}</span><b>${money(o.shipping_total)}</b></div>
          ${o.cod_fee ? `<div class="kv"><span>COD</span><b>${money(o.cod_fee)}</b></div>` : ''}
          <div class="kv" style="border-top:1px solid var(--line);margin-top:8px;padding-top:12px;font-size:14px"><span><b>${t('total')}</b></span><b>${money(o.grand_total)}</b></div>
        </div>
        <div class="card-box"><h3>${t('track')}</h3>
          <div class="timeline">${flow.map((s, i) => {
            const ev = d.events.find(e => e.status === s);
            return `<div class="tl ${i < done ? 'done' : i === done ? 'now' : ''}"><span class="dot"></span><div><b>${t(STATUS_KEY[s])}</b><span>${ev ? dateTime(ev.created_at) + ' · ' + esc(ev.note_ar || '') : (isAr() ? 'قيد الانتظار' : 'Pending')}</span></div></div>`;
          }).join('')}${o.status === 'returned' ? `<div class="tl now"><span class="dot"></span><div><b>${t('order_returned')}</b><span>${isAr() ? 'تم استرجاع الطلب' : 'Order returned'}</span></div></div>` : ''}</div>
          ${d.shipment ? `<p class="muted" style="font-size:12px;margin-top:10px">${isAr() ? 'شركة الشحن' : 'Carrier'}: ${esc(d.shipment.carrier)} · ${isAr() ? 'رقم التتبع' : 'Tracking'}: ${esc(d.shipment.tracking_number || '-')}</p>` : ''}
        </div>
      </div>
      <div>
        <div class="card-box"><h3>${t('step1')}</h3>
          <p style="font-size:12.5px;color:var(--ink-3);line-height:1.8">${esc(o.ship_recipient)}<br>${esc(o.ship_street)}${o.ship_building ? ', ' + esc(o.ship_building) : ''}<br>${esc(o.ship_area || '')} · ${esc(o.ship_city)}<br>${esc(isAr() ? d.governorate.name_ar : d.governorate.name_en)}<br>${esc(o.ship_phone)}</p>
        </div>
        <div class="card-box"><h3>${t('pay_method')}</h3>
          <p style="font-size:12.5px;color:var(--ink-3)">${o.payment_method === 'card' ? t('pay_card') : t('pay_cod')}<br><span class="muted">${o.payment_status === 'paid' ? (isAr() ? 'مدفوع' : 'Paid') : o.payment_status === 'refunded' ? (isAr() ? 'مسترجع' : 'Refunded') : (isAr() ? 'هيتحصل عند التسليم' : 'Collected on delivery')}</span></p>
        </div>
        ${o.status === 'delivered' ? `<button class="btn ghost block" data-act="open-return" data-order="${esc(o.order_number)}">${t('request_return')}</button>` : ''}
      </div>
    </div>
  </div>`, null);
}

// ---------------------------------------------------------------- auth modal
function openAuth(mode = 'login') {
  const el = document.createElement('div');
  el.className = 'modal-bg'; el.id = 'authmodal';
  el.innerHTML = `<div class="modal">
    <button class="close" data-act="close-modal">${ico('close')}</button>
    <h3>${mode === 'login' ? t('login') : t('register')}</h3>
    <p class="sub">${mode === 'login' ? (isAr() ? 'ادخل على حسابك لمتابعة طلباتك' : 'Sign in to follow your orders') : (isAr() ? 'أنشئ حسابك في ثانية' : 'Create your account in seconds')}</p>
    <form data-act="auth-form" data-mode="${mode}">
      ${mode === 'register' ? `<div class="field"><label>${t('recipient')}</label><input name="full_name" required></div><div class="field"><label>${t('phone')}</label><input name="phone" required></div>` : ''}
      <div class="field"><label>${t('email')}</label><input name="email" type="email" required value="${mode === 'login' ? 'sara@example.com' : ''}"></div>
      <div class="field"><label>${t('password')}</label><input name="password" type="password" required value="${mode === 'login' ? 'tafseelk123' : ''}"></div>
      <button class="btn block" style="margin-top:6px">${mode === 'login' ? t('login') : t('register')}</button>
      <div id="autherr" class="err"></div>
    </form>
    <div class="hint">${mode === 'login' ? t('login_hint') : ''}</div>
    <p style="font-size:12px;margin-top:14px;text-align:center"><button class="btn-link" data-act="switch-auth" data-mode="${mode === 'login' ? 'register' : 'login'}">${mode === 'login' ? t('no_account') + ' ' + t('register') : t('have_account') + ' ' + t('login')}</button></p>
  </div>`;
  document.body.appendChild(el);
}

// ---------------------------------------------------------------- admin
async function renderAdmin(section = 'dashboard', q = {}) {
  if (!S.admin) { const { admin } = await api('/admin/me'); S.admin = admin; }
  if (!S.admin) return renderAdminLogin();
  const nav = [['dashboard', 'dash', 'chart'], ['products', 'a_products', 'box'], ['orders', 'a_orders', 'tag'], ['catalog', 'a_catalog', 'grid'], ['promos', 'a_promos', 'gear'], ['customers', 'a_customers', 'users'], ['returns', 'a_returns', 'refresh']];
  let body = '';
  if (section === 'dashboard') body = await adminDashboard();
  else if (section === 'products') body = await adminProducts(q);
  else if (section === 'orders') body = await adminOrders(q);
  else if (section === 'catalog') body = await adminCatalog();
  else if (section === 'promos') body = await adminPromos();
  else if (section === 'customers') body = await adminCustomers();
  else if (section === 'returns') body = await adminReturns();
  $('#app').innerHTML = `<div class="admin">
    <aside class="admin-side">
      <div class="brand"><span class="mark" style="width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.1);display:grid;place-items:center">${ico('tag')}</span><div><b>تفصيلك</b><span>ADMIN</span></div></div>
      <nav>${nav.map(([k, l, ic]) => `<a href="#/admin/${k}" class="${section === k ? 'on' : ''}">${ico(ic)} ${t(l)}</a>`).join('')}
        <a href="#/" style="margin-top:auto">${ico('arrow')} ${isAr() ? 'المتجر' : 'Storefront'}</a></nav>
      <div class="foot"><b>${esc(S.admin.name)}</b>${esc(S.admin.email)}</div>
    </aside>
    <div class="admin-main">${body}</div>
  </div>`;
}
function renderAdminLogin() {
  $('#app').innerHTML = `<div style="min-height:100vh;display:grid;place-items:center;background:var(--paper)">
    <div class="modal" style="position:static">
      <div class="logo" style="justify-content:center;margin-bottom:18px"><span class="word"><span class="ar">تفصيلك</span><span class="lat">TAFSEELK</span></span></div>
      <h3 style="text-align:center">${t('admin_login')}</h3>
      <p class="sub" style="text-align:center">${isAr() ? 'لوحة إدارة المتجر' : 'Store administration'}</p>
      <form data-act="admin-login">
        <div class="field"><label>${t('email')}</label><input name="email" type="email" value="admin@tafseelk.eg" required></div>
        <div class="field"><label>${t('password')}</label><input name="password" type="password" value="Tafseelk@2026" required></div>
        <button class="btn block" style="margin-top:8px">${t('login')}</button>
        <div id="adminerr" class="err"></div>
      </form>
      <div class="hint">${t('admin_hint')}</div>
    </div></div>`;
}
async function adminDashboard() {
  const s = await api('/admin/stats');
  const max = Math.max(...s.by_month.map(m => m.revenue), 1);
  return `<div class="admin-head"><div><h1>${t('dash')}</h1><p>${isAr() ? 'نظرة سريعة على المتجر النهاردة' : 'A quick look at the store today'}</p></div><span class="status delivered">${isAr() ? 'متصل' : 'Live'}</span></div>
  <div class="kpis">
    <div class="kpi"><div class="lb">${t('revenue')} (${isAr() ? 'متسلم' : 'delivered'})</div><div class="vl">${money(s.revenue.delivered)}</div><div class="dl">+ ${money(s.revenue.month)} ${isAr() ? 'الشهر ده' : 'this month'}</div></div>
    <div class="kpi"><div class="lb">${t('orders_count')}</div><div class="vl">${num(s.orders.total)}</div><div class="dl">${s.orders.placed} ${isAr() ? 'جديد' : 'new'} · ${s.orders.shipped} ${isAr() ? 'في الشحن' : 'shipped'}</div></div>
    <div class="kpi"><div class="lb">${t('aov')}</div><div class="vl">${money(s.aov)}</div><div class="dl">${s.orders.delivered} ${isAr() ? 'طلب مكتمل' : 'delivered'}</div></div>
    <div class="kpi"><div class="lb">${t('customers_count')}</div><div class="vl">${num(s.customers)}</div><div class="dl">${s.products} ${isAr() ? 'منتج مفعّل' : 'active products'}</div></div>
  </div>
  <div class="admin-grid">
    <div class="panel"><h3>${t('by_month')} <span>${isAr() ? 'آخر 8 شهور' : 'last 8 months'}</span></h3>
      <div class="chart">${s.by_month.map(m => `<div class="col"><span class="vl">${Math.round(m.revenue / 1000)}k</span><div class="bar" style="height:${Math.max(4, m.revenue / max * 100)}%"></div><span class="lb">${m.m}</span></div>`).join('')}</div>
    </div>
    <div class="panel"><h3>${t('low_stock')} <span>${s.low_stock.length}</span></h3>
      ${s.low_stock.slice(0, 7).map(v => `<div class="low-item"><span>${esc(v.name_ar)}</span><span class="muted">${esc(sname(v.size))}</span><b>${v.stock}</b><span class="bar"><i style="width:${Math.min(100, v.stock * 20)}%"></i></span></div>`).join('')}
    </div>
  </div>
  <div class="admin-grid">
    <div class="panel"><h3>${t('top_products')}</h3><table class="mini-table"><thead><tr><th>${isAr() ? 'المنتج' : 'Product'}</th><th class="r">${isAr() ? 'قطع' : 'Units'}</th><th class="r">${t('revenue')}</th></tr></thead><tbody>
      ${s.top_products.map(p => `<tr><td>${esc(p.product_name_ar)}</td><td class="r">${p.qty}</td><td class="r">${money(p.revenue)}</td></tr>`).join('')}</tbody></table></div>
    <div class="panel"><h3>${t('by_cat')}</h3><table class="mini-table"><thead><tr><th>${isAr() ? 'القسم' : 'Category'}</th><th class="r">${t('revenue')}</th></tr></thead><tbody>
      ${s.by_category.map(c => `<tr><td>${esc(c.name_ar)}</td><td class="r">${money(c.revenue)}</td></tr>`).join('')}</tbody></table></div>
  </div>
  <div class="panel"><h3>${t('recent_orders')} <a class="btn-link" href="#/admin/orders">${t('see_all')}</a></h3>
    <table class="admin-table"><thead><tr><th>${t('order_num')}</th><th>${isAr() ? 'العميل' : 'Customer'}</th><th>${t('date')}</th><th>${t('status')}</th><th class="r">${t('amount')}</th></tr></thead><tbody>
    ${s.recent_orders.map(o => `<tr><td><b>${esc(o.order_number)}</b></td><td>${esc(o.ship_recipient)}</td><td>${dateFmt(o.placed_at)}</td><td>${statusChip(o.status)}</td><td class="r">${money(o.grand_total)}</td></tr>`).join('')}</tbody></table></div>`;
}
async function adminProducts(q) {
  const d = await api('/admin/products?' + qs({ q: q.q, page: q.page }));
  return `<div class="admin-head"><div><h1>${t('a_products')}</h1><p>${num(d.total)} ${isAr() ? 'منتج' : 'products'}</p></div></div>
  <div class="admin-toolbar"><input placeholder="${t('search')}" value="${esc(q.q || '')}" data-act="admin-search" data-target="products"><span class="muted" style="font-size:12px">${isAr() ? 'اضغط على صف لتعديل السعر والمخزون' : 'Click a row to edit price and stock'}</span></div>
  <table class="admin-table"><thead><tr><th></th><th>${isAr() ? 'المنتج' : 'Product'}</th><th>${t('brand')}</th><th>${t('price_lbl')}</th><th>${t('stock')}</th><th>${isAr() ? 'مباع' : 'Sold'}</th><th>${t('active')}</th><th></th></tr></thead><tbody>
  ${d.items.map(p => `<tr><td><img src="${p.img}" alt=""></td><td><b>${esc(p.name_ar)}</b><div class="muted" style="font-size:11px">${esc(p.cat_ar)}</div></td><td>${esc(p.brand_ar)}</td><td>${money(p.price)}</td><td><b style="color:${p.stock < 10 ? 'var(--danger)' : 'inherit'}">${p.stock}</b></td><td>${p.sold_count}</td><td><span class="toggle ${p.is_active ? 'on' : ''}" data-act="toggle-product" data-id="${p.id}" data-v="${p.is_active ? 0 : 1}"></span></td><td><button class="btn ghost sm" data-act="edit-product" data-id="${p.id}">${t('edit')}</button></td></tr>`).join('')}
  </tbody></table>
  ${d.pages > 1 ? `<div class="pagination">${Array.from({ length: d.pages }, (_, i) => i + 1).map(p => `<button class="${p === d.page ? 'on' : ''}" data-act="admin-page" data-target="products" data-v="${p}">${p}</button>`).join('')}</div>` : ''}`;
}
async function adminOrders(q) {
  const d = await api('/admin/orders?' + qs({ status: q.status, q: q.q, page: q.page }));
  const statuses = ['', 'placed', 'confirmed', 'shipped', 'delivered', 'returned'];
  return `<div class="admin-head"><div><h1>${t('a_orders')}</h1><p>${num(d.total)} ${isAr() ? 'طلب' : 'orders'}</p></div></div>
  <div class="tabs">${statuses.map(s => `<button class="${(q.status || '') === s ? 'on' : ''}" data-act="admin-filter" data-target="orders" data-k="status" data-v="${s}">${s ? t(STATUS_KEY[s]) : (isAr() ? 'الكل' : 'All')}</button>`).join('')}</div>
  <table class="admin-table"><thead><tr><th>${t('order_num')}</th><th>${isAr() ? 'العميل' : 'Customer'}</th><th>${isAr() ? 'المحافظة' : 'Governorate'}</th><th>${t('date')}</th><th>${isAr() ? 'قطع' : 'Items'}</th><th class="r">${t('amount')}</th><th>${t('status')}</th><th>${t('update_status')}</th></tr></thead><tbody>
  ${d.items.map(o => `<tr><td><b>${esc(o.order_number)}</b><div class="muted" style="font-size:11px">${o.payment_method === 'card' ? 'VISA' : 'COD'}</div></td><td>${esc(o.ship_recipient)}<div class="muted" style="font-size:11px">${esc(o.ship_phone)}</div></td><td>${esc(o.gov)}</td><td>${dateFmt(o.placed_at)}</td><td>${o.items || 0}</td><td class="r">${money(o.grand_total)}</td><td>${statusChip(o.status)}</td><td><select data-act="order-status" data-id="${o.id}">${['placed', 'confirmed', 'shipped', 'delivered', 'returned', 'cancelled'].map(s => `<option value="${s}" ${s === o.status ? 'selected' : ''}>${t(STATUS_KEY[s])}</option>`).join('')}</select></td></tr>`).join('')}
  </tbody></table>
  ${d.pages > 1 ? `<div class="pagination">${Array.from({ length: d.pages }, (_, i) => i + 1).map(p => `<button class="${p === d.page ? 'on' : ''}" data-act="admin-page" data-target="orders" data-v="${p}">${p}</button>`).join('')}</div>` : ''}`;
}
async function adminCatalog() {
  const [c, b] = await Promise.all([api('/admin/categories'), api('/admin/brands')]);
  return `<div class="admin-head"><div><h1>${t('a_catalog')}</h1><p>${c.categories.length} ${isAr() ? 'قسم' : 'categories'} · ${b.brands.length} ${isAr() ? 'براند' : 'brands'}</p></div></div>
  <div class="admin-grid">
    <div class="panel"><h3>${isAr() ? 'الأقسام' : 'Categories'}</h3><table class="mini-table"><thead><tr><th>${isAr() ? 'القسم' : 'Category'}</th><th>${isAr() ? 'الأب' : 'Parent'}</th><th class="r">${isAr() ? 'منتجات' : 'Products'}</th><th></th></tr></thead><tbody>
      ${c.categories.map(k => `<tr><td>${esc(k.name_ar)} <span class="muted" style="font-size:11px">${esc(k.slug)}</span></td><td>${esc(k.parent_ar || '—')}</td><td class="r">${k.products}</td><td><span class="toggle ${k.is_active ? 'on' : ''}" data-act="toggle-cat" data-id="${k.id}" data-v="${k.is_active ? 0 : 1}"></span></td></tr>`).join('')}</tbody></table>
      <form data-act="new-cat" style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><input name="name_ar" placeholder="${isAr() ? 'اسم القسم' : 'Name AR'}" required style="height:34px;border:1px solid var(--line);padding:0 8px"><input name="slug" placeholder="slug" required style="height:34px;border:1px solid var(--line);padding:0 8px"><input name="name_en" placeholder="Name EN" required style="height:34px;border:1px solid var(--line);padding:0 8px"><button class="btn sm">+ ${isAr() ? 'إضافة' : 'Add'}</button></form>
    </div>
    <div class="panel"><h3>${isAr() ? 'البراندات' : 'Brands'}</h3><table class="mini-table"><thead><tr><th>${isAr() ? 'البراند' : 'Brand'}</th><th class="r">${isAr() ? 'منتجات' : 'Products'}</th></tr></thead><tbody>
      ${b.brands.map(x => `<tr><td>${esc(x.name_ar)} <span class="muted" style="font-size:11px">${esc(x.name_en)}</span></td><td class="r">${x.products}</td></tr>`).join('')}</tbody></table>
    </div>
  </div>`;
}
async function adminPromos() {
  const { promos } = await api('/admin/promos');
  return `<div class="admin-head"><div><h1>${t('a_promos')}</h1><p>${promos.length} ${isAr() ? 'كود' : 'codes'}</p></div></div>
  <table class="admin-table"><thead><tr><th>${isAr() ? 'الكود' : 'Code'}</th><th>${isAr() ? 'النوع' : 'Type'}</th><th>${isAr() ? 'القيمة' : 'Value'}</th><th>${isAr() ? 'أقل طلب' : 'Min order'}</th><th>${isAr() ? 'استخدام' : 'Used'}</th><th>${isAr() ? 'ينتهي' : 'Ends'}</th><th>${t('active')}</th></tr></thead><tbody>
  ${promos.map(p => `<tr><td><b>${esc(p.code)}</b><div class="muted" style="font-size:11px">${esc(p.description_ar || '')}</div></td><td>${p.type}</td><td>${p.type === 'percent' ? p.value + '%' : p.type === 'fixed' ? money(p.value) : (isAr() ? 'شحن مجاني' : 'Free ship')}</td><td>${money(p.min_order_total)}</td><td>${p.used_count}${p.usage_limit ? ' / ' + p.usage_limit : ''}</td><td>${dateFmt(p.ends_at)}</td><td><span class="toggle ${p.is_active ? 'on' : ''}" data-act="toggle-promo" data-id="${p.id}" data-v="${p.is_active ? 0 : 1}"></span></td></tr>`).join('')}</tbody></table>
  <div class="panel" style="margin-top:16px"><h3>${isAr() ? 'كود جديد' : 'New code'}</h3><form data-act="new-promo"><div class="form-grid">
    <div class="field"><label>${isAr() ? 'الكود' : 'Code'}</label><input name="code" required placeholder="WINTER15"></div>
    <div class="field"><label>${isAr() ? 'النوع' : 'Type'}</label><select name="type"><option value="percent">percent</option><option value="fixed">fixed</option><option value="shipping">shipping</option></select></div>
    <div class="field"><label>${isAr() ? 'القيمة' : 'Value'}</label><input name="value" type="number" value="10"></div>
    <div class="field"><label>${isAr() ? 'أقل طلب' : 'Min order'}</label><input name="min_order_total" type="number" value="1000"></div>
  </div><div style="margin-top:12px"><button class="btn sm">${t('save')}</button></div></form></div>`;
}
async function adminCustomers() {
  const { customers } = await api('/admin/customers');
  return `<div class="admin-head"><div><h1>${t('a_customers')}</h1><p>${customers.length} ${isAr() ? 'عميل' : 'customers'}</p></div></div>
  <table class="admin-table"><thead><tr><th>${isAr() ? 'العميل' : 'Customer'}</th><th>${t('email')}</th><th>${t('phone')}</th><th class="r">${isAr() ? 'طلبات' : 'Orders'}</th><th class="r">${isAr() ? 'إجمالي الشراء' : 'Spent'}</th><th>${isAr() ? 'انضم' : 'Joined'}</th></tr></thead><tbody>
  ${customers.map(c => `<tr><td><b>${esc(c.full_name)}</b></td><td>${esc(c.email)}</td><td>${esc(c.phone)}</td><td class="r">${c.orders}</td><td class="r">${money(c.spent)}</td><td>${dateFmt(c.created_at)}</td></tr>`).join('')}</tbody></table>`;
}
async function adminReturns() {
  const { returns } = await api('/admin/returns');
  return `<div class="admin-head"><div><h1>${t('a_returns')}</h1><p>${returns.length} ${isAr() ? 'طلب استرجاع' : 'return requests'}</p></div></div>
  <table class="admin-table"><thead><tr><th>${t('order_num')}</th><th>${isAr() ? 'العميل' : 'Customer'}</th><th>${isAr() ? 'المنتج' : 'Product'}</th><th>${isAr() ? 'السبب' : 'Reason'}</th><th class="r">${isAr() ? 'المبلغ' : 'Refund'}</th><th>${t('status')}</th><th></th></tr></thead><tbody>
  ${returns.map(r => `<tr><td><b>${esc(r.order_number)}</b></td><td>${esc(r.full_name)}</td><td>${esc(r.product_name_ar)}</td><td>${esc(r.reason_ar)}</td><td class="r">${money(r.refund_amount)}</td><td><span class="status ${r.status === 'refunded' ? 'delivered' : 'shipped'}">${esc(r.status)}</span></td><td><select data-act="return-status" data-id="${r.id}">${['requested', 'approved', 'refunded', 'rejected'].map(s => `<option value="${s}" ${s === r.status ? 'selected' : ''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table>`;
}

// ---------------------------------------------------------------- modals
function modalShell(inner) {
  const el = document.createElement('div');
  el.className = 'modal-bg';
  el.innerHTML = `<div class="modal">${inner}</div>`;
  document.body.appendChild(el);
  el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('[data-close]')) el.remove(); });
  return el;
}
function openSizeGuide() {
  const rows = isAr()
    ? [['S', '88–92', '68–72', '92–96'], ['M', '94–98', '74–78', '98–102'], ['L', '100–104', '80–84', '104–108'], ['XL', '106–110', '86–90', '110–114'], ['XXL', '112–116', '92–96', '116–120']]
    : [['S', '88–92', '68–72', '92–96'], ['M', '94–98', '74–78', '98–102'], ['L', '100–104', '80–84', '104–108'], ['XL', '106–110', '86–90', '110–114'], ['XXL', '112–116', '92–96', '116–120']];
  const head = isAr() ? ['المقاس', 'الصدر (سم)', 'الوسط (سم)', 'الأرداف (سم)'] : ['Size', 'Chest (cm)', 'Waist (cm)', 'Hips (cm)'];
  modalShell(`
    <button class="close" data-close aria-label="close">${ico('close')}</button>
    <h3>${t('size_guide')}</h3>
    <p class="sub">${isAr() ? 'القياسات بالمقاسات المصرية. لو بين مقاسين، خد الأكبر.' : 'Egyptian sizing. If you are between sizes, take the larger.'}</p>
    <table class="size-table"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td><span dir="ltr">${c}</span></td>` : `<td><b>${c}</b></td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="hint" style="margin-top:14px">${isAr()
      ? `<p>الأحذية: مقاسات أوروبية من <span dir="ltr">36</span> إلى <span dir="ltr">46</span>.</p><p style="margin-top:4px">الأطفال: من <span dir="ltr">2</span> إلى <span dir="ltr">11</span> سنة.</p>`
      : `<p>Shoes: EU <span dir="ltr">36–46</span>.</p><p style="margin-top:4px">Kids: <span dir="ltr">2–11</span> years.</p>`}</div>`);
}

async function openQuickView(slug) {
  const p = await api('/products/' + slug);
  let color = p.colors[0].ar, size = null;
  const stockOf = (sz, c) => p.variants.filter(v => v.size === sz && v.color_ar === c).reduce((a, v) => a + v.stock, 0);
  const el = modalShell('<div class="qv"></div>');
  const paint = () => {
    const sizes = p.sizes.map(sz => `<button class="size ${stockOf(sz, color) === 0 ? 'out' : ''} ${sz === size ? 'on' : ''}" data-qv-size="${esc(sz)}">${esc(sname(sz))}</button>`).join('');
    el.querySelector('.qv').innerHTML = `
      <button class="close" data-close aria-label="close">${ico('close')}</button>
      <div class="qv-grid">
        <div class="qv-media"><img src="${p.images[0].url}" alt="${esc(nm(p))}"></div>
        <div class="qv-info">
          <span class="pdp-brand">${esc(nm(p.brand))}</span>
          <h3>${esc(nm(p))}</h3>
          <div class="pdp-rate">${stars(p.rating, p.rating_count)}</div>
          <div class="qv-price"><b>${money(p.price)}</b>${p.compare_at_price ? `<span class="was">${money(p.compare_at_price)}</span>` : ''}</div>
          <div class="opt"><div class="lbl">${t('color')}: <span>${esc(cname(color))}</span></div>
            <div class="colors">${p.colors.map(c => `<button class="color-dot ${c.ar === color ? 'on' : ''}" style="background:${esc(c.hex)}" data-qv-color="${esc(c.ar)}" title="${esc(cname(c.ar))}"></button>`).join('')}</div></div>
          <div class="opt"><div class="lbl">${t('size')}</div><div class="sizes">${sizes}</div></div>
          <div class="qv-actions">
            <button class="btn accent block" data-qv-add>${ico('bag')} ${t('add_cart')}</button>
            <a class="btn ghost block" href="#/p/${p.slug}" data-close>${isAr() ? 'كل التفاصيل' : 'Full details'}</a>
          </div>
        </div>
      </div>`;
  };
  paint();
  el.addEventListener('click', async (e) => {
    const c = e.target.closest('[data-qv-color]');
    if (c) { color = c.dataset.qvColor; size = null; paint(); return; }
    const s2 = e.target.closest('[data-qv-size]');
    if (s2) { if (!s2.classList.contains('out')) { size = s2.dataset.qvSize; paint(); } return; }
    if (e.target.closest('[data-qv-add]')) {
      if (!size) { toast(t('select_size'), 'err'); return; }
      const v = p.variants.find(x => x.size === size && x.color_ar === color);
      if (!v || !v.stock) { toast(t('out_stock'), 'err'); return; }
      try {
        S.cart = await api('/cart/items', { method: 'POST', body: { variant_id: v.id, quantity: 1 } });
        updateCartBadge(); toast(t('added'), 'ok'); el.remove();
      } catch (err) { toast(err.data && err.data.available ? `${isAr() ? 'المتاح' : 'Available'}: ${err.data.available}` : 'Error', 'err'); }
    }
  });
}
function openReview(productId) {
  const el = modalShell(`
    <button class="close" data-close aria-label="close">${ico('close')}</button>
    <h3>${t('write_review')}</h3>
    <p class="sub">${isAr() ? 'رأيك بيساعد غيرك يختار صح.' : 'Your review helps others choose well.'}</p>
    <div class="rate-pick" id="ratePick">${[1, 2, 3, 4, 5].map(i => `<button data-r="${i}" aria-label="${i}">${ico('star')}</button>`).join('')}</div>
    <div class="field" style="margin-top:14px"><label>${isAr() ? 'عنوان مختصر (اختياري)' : 'Short title (optional)'}</label><input id="rv-title" maxlength="60"></div>
    <div class="field"><label>${isAr() ? 'تقييمك' : 'Your review'}</label><textarea id="rv-body" rows="4" maxlength="600"></textarea></div>
    <button class="btn accent block" style="margin-top:12px" id="rv-send">${isAr() ? 'أرسل التقييم' : 'Submit review'}</button>
    <div id="rv-err" class="err"></div>`);
  let rating = 5;
  const paint = () => el.querySelectorAll('#ratePick button').forEach(b => b.classList.toggle('on', Number(b.dataset.r) <= rating));
  el.querySelectorAll('#ratePick button').forEach(b => b.addEventListener('click', () => { rating = Number(b.dataset.r); paint(); window.UX && window.UX.Sound.tick(); }));
  paint();
  el.querySelector('#rv-send').addEventListener('click', async () => {
    const body = el.querySelector('#rv-body').value.trim();
    if (body.length < 5) { el.querySelector('#rv-err').textContent = isAr() ? 'اكتب رأيك بالتفصيل شوية' : 'Please write a little more'; return; }
    await api('/products/' + productId + '/reviews', { method: 'POST', body: { rating, title: el.querySelector('#rv-title').value.trim(), body } });
    el.remove(); toast(isAr() ? 'شكراً على تقييمك' : 'Thanks for your review', 'ok'); rerender();
  });
}

// ---------------------------------------------------------------- router
async function route() {
  const { parts, q } = parseHash();
  const p0 = parts[0] || '';
  try {
    if (p0 === '') return renderHome();
    if (p0 === 'c' || p0 === 's') return renderCatalog();
    document.body.classList.toggle('has-mobile-buy', p0 === 'p');
    if (p0 === 'p') return renderProduct(parts[1]);
    if (p0 === 'cart') return renderCart();
    if (p0 === 'checkout') return renderCheckout();
    if (p0 === 'order') return renderConfirm(parts[1]);
    if (p0 === 'account') return renderAccount(parts[1] || 'orders', parts[2]);
    if (p0 === 'admin') return renderAdmin(parts[1] || 'dashboard', q);
    if (p0 === 'page') return renderStaticPage(parts[1]);
    renderHome();
  } catch (e) {
    console.error(e);
    $('#app').innerHTML = shell(`<div class="container"><div class="empty" style="margin:60px 0"><h3>${isAr() ? 'حصلت مشكلة' : 'Something went wrong'}</h3><p>${esc(e.message)}</p></div></div>`, null);
  }
}
function renderStaticPage(slug) {
  const pages = {
    shipping: [isAr() ? 'الشحن والتوصيل' : 'Shipping & delivery', isAr() ? 'بنشحن لكل محافظات مصر خلال 2–5 أيام عمل. القاهرة والجيزة 45 جنيه، الدلتا والإسكندرية 55–60، الصعيد 65–75، سيناء والبحر الأحمر ومطروح 85. الشحن مجاني للطلبات فوق 1500 جنيه.' : 'We deliver across Egypt in 2–5 working days. Cairo and Giza EGP 45, Delta and Alexandria 55–60, Upper Egypt 65–75, Sinai, Red Sea and Matrouh 85. Free shipping over EGP 1,500.'],
    returns: [isAr() ? 'الاسترجاع والاستبدال' : 'Returns & exchange', isAr() ? 'عندك 14 يوم من التسليم ترجع القطعة بشرط إنها ما اتلبستش والتابلوه موجود. اطلب الاسترجاع من صفحة طلباتك وهنكلمك نرتب الاستلام.' : 'You have 14 days from delivery to return an item, unworn with tags attached. Request a return from your orders page and we will arrange collection.'],
    sizes: [isAr() ? 'دليل المقاسات' : 'Size guide', isAr() ? 'المقاسات مبنية على قياسات مصرية: S (صدر 92 سم)، M (98)، L (104)، XL (110)، XXL (116). الأحذية بالمقاس الأوروبي. لو بين مقاسين اختار الأكبر.' : 'Sizing follows Egyptian measurements: S (chest 92cm), M (98), L (104), XL (110), XXL (116). Shoes are EU sizes. If you are between sizes, take the larger.'],
    contact: [isAr() ? 'كلمنا' : 'Contact us', isAr() ? 'واتساب: 0100 000 0000 · إيميل: hello@tafseelk.eg · من 10 الصبح لـ 10 بالليل طول الأسبوع.' : 'WhatsApp: 0100 000 0000 · Email: hello@tafseelk.eg · 10am–10pm, seven days a week.'],
    about: [isAr() ? 'عن تفصيلك' : 'About Tafseelk', isAr() ? 'تفصيلك بتجمع ورش وبراندات ملابس مصرية في مكان واحد، بخامات حقيقية ومقاسات مظبوطة وتجربة شراء واضحة من أول الطلب لحد التسليم.' : 'Tafseelk brings Egyptian clothing workshops and brands together in one place, with real fabrics, honest sizing and a clear experience from order to delivery.'],
    terms: [isAr() ? 'الشروط والأحكام' : 'Terms', isAr() ? 'الأسعار بالجنيه المصري وشاملة الضريبة. الطلب بيتأكد بمكالمة. الدفع عند الاستلام متاح برسوم تحصيل 10 جنيه.' : 'Prices are in EGP and include tax. Orders are confirmed by phone. Cash on delivery carries a EGP 10 collection fee.'],
    privacy: [isAr() ? 'سياسة الخصوصية' : 'Privacy', isAr() ? 'بياناتك بتستخدم بس لتجهيز الطلب والتواصل معاك، ومش بنشاركها مع أي طرف تالت غير شركة الشحن.' : 'Your data is used only to fulfil your order and contact you. We never share it with third parties other than the courier.'],
  };
  const [title, body] = pages[slug] || pages.about;
  $('#app').innerHTML = shell(`<div class="container">${crumbs([{ label: title }])}<div style="max-width:720px;padding:30px 0 70px"><h1 style="font-size:30px">${title}</h1><p style="margin-top:18px;font-size:15px;line-height:1.9;color:var(--ink-3)">${body}</p></div></div>`, null);
}
function updateCartBadge() {
  const el = $('.icon-btn .count');
  const n = S.cart ? S.cart.count : 0;
  const bagBtn = $$('.icon-btn').find(a => a.getAttribute('href') === '#/cart');
  if (bagBtn) {
    let c = bagBtn.querySelector('.count');
    if (!c && n) { c = document.createElement('span'); c.className = 'count'; bagBtn.appendChild(c); }
    if (c) { c.textContent = n; if (!n) c.remove(); }
  }
}
const rerender = () => route();

// ---------------------------------------------------------------- events
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  if (['facet', 'facet-toggle', 'facet-set', 'price', 'sort', 'order-status', 'return-status', 'co-gov', 'admin-search'].includes(act)) return;
  if (act !== 'newsletter') e.preventDefault();
  if (window.UX) window.UX.Sound.tick();
  const { parts, q } = parseHash();
  const patch = (obj) => { const n = { ...q, ...obj }; delete n.page; go('#/' + parts.join('/') + '?' + qs(n)); };

  switch (act) {
    case 'sound': window.UX && window.UX.Sound.toggle(); break;
    case 'lang': if (window.UX) window.UX.Sound.tick(); S.lang = el.dataset.v; localStorage.setItem('tfk_lang', S.lang); document.documentElement.lang = S.lang; document.documentElement.dir = isAr() ? 'rtl' : 'ltr'; rerender(); break;
    case 'account': if (S.me) go('#/account/orders'); else openAuth('login'); break;
    case 'wish': {
      if (!S.me) { openAuth('login'); break; }
      const r = await api('/account/wishlist/' + el.dataset.id, { method: 'POST' });
      toast(r.saved ? t('saved_wish') : t('removed_wish'), 'ok');
      if (S.wishlistIds) { r.saved ? S.wishlistIds.add(Number(el.dataset.id)) : S.wishlistIds.delete(Number(el.dataset.id)); }
      el.classList.toggle('on', r.saved);
      break;
    }
    case 'toggle-filters': $('.filters').classList.toggle('open'); break;
    case 'view': S.view = el.dataset.v; rerender(); break;
    case 'clr': { const n = { ...q }; delete n[el.dataset.k]; go('#/' + parts.join('/') + '?' + qs(n)); break; }
    case 'clear-filters': go('#/' + parts[0] + '/' + (parts[1] || '')); break;
    case 'page': go('#/' + parts.join('/') + '?' + qs({ ...q, page: el.dataset.v })); break;
    case 'thumb': { S.pdp.img = Number(el.dataset.i); $('#mainimg').src = S.pdp.p.images[S.pdp.img].url; $$('.thumbs button').forEach((b, i) => b.classList.toggle('on', i === S.pdp.img)); break; }
    case 'color': S.pdp.color = el.dataset.v; S.pdp.size = null; updatePdp(); break;
    case 'size': if (!el.classList.contains('out')) { S.pdp.size = el.dataset.v; updatePdp(); } break;
    case 'qty': { const v = S.pdp.p.variants.find(x => x.size === S.pdp.size && x.color_ar === S.pdp.color); const max = v ? v.stock : 99; S.pdp.qty = Math.max(1, Math.min(max, S.pdp.qty + Number(el.dataset.v))); updatePdp(); break; }
    case 'gov': S.pdp.gov = el.value; updatePdp(); break;
    case 'size-guide': openSizeGuide(); break;
    case 'quickview': openQuickView(el.dataset.slug); break;
    case 'add-cart': {
      if (!S.pdp.size) { toast(t('select_size'), 'err'); break; }
      const v = S.pdp.p.variants.find(x => x.size === S.pdp.size && x.color_ar === S.pdp.color);
      if (!v || v.stock === 0) { toast(t('out_stock'), 'err'); break; }
      try {
        S.cart = await api('/cart/items', { method: 'POST', body: { variant_id: v.id, quantity: S.pdp.qty } });
        updateCartBadge(); toast(t('added'), 'ok');
      } catch (err) { toast(err.data && err.data.available ? `${isAr() ? 'المتاح' : 'Available'}: ${err.data.available}` : 'Error', 'err'); }
      break;
    }
    case 'write-review': {
      if (!S.me) { openAuth('login'); break; }
      openReview(el.dataset.id);
      break;
    }
    case 'cart-qty': {
      S.cart = await api('/cart/items/' + el.dataset.id, { method: 'PATCH', body: { quantity: Number(el.dataset.v) } });
      $('#app').innerHTML = shell(cartHTML(S.cart), null); updateCartBadge(); break;
    }
    case 'cart-remove': { S.cart = await api('/cart/items/' + el.dataset.id, { method: 'DELETE' }); $('#app').innerHTML = shell(cartHTML(S.cart), null); updateCartBadge(); break; }
    case 'remove-promo': { S.cart = await api('/cart/promo', { method: 'DELETE' }); $('#app').innerHTML = shell(cartHTML(S.cart), null); break; }
    case 'pick-addr': {
      S.co.addrId = Number(el.dataset.id); S.co.gov = Number(el.dataset.gov);
      $$('.addr-option').forEach(x => x.classList.toggle('on', Number(x.dataset.id) === S.co.addrId));
      $('#addrform').classList.add('hidden'); coTotals(); break;
    }
    case 'new-addr': $('#addrform').classList.toggle('hidden'); break;
    case 'ship': S.co.ship = el.dataset.v; $$('[data-act="ship"]').forEach(x => x.classList.toggle('on', x.dataset.v === S.co.ship)); coTotals(); break;
    case 'pay': S.co.pay = el.dataset.v; $$('[data-act="pay"]').forEach(x => x.classList.toggle('on', x.dataset.v === S.co.pay)); $('#cardform').classList.toggle('hidden', S.co.pay !== 'card'); coTotals(); break;
    case 'place-order': {
      const form = $('#coform');
      const fd = new FormData(form);
      const addr = S.co.addrId ? (await api('/me')).addresses.find(a => a.id === S.co.addrId) : null;
      const payload = {
        recipient_name: fd.get('recipient_name') || (addr && addr.recipient_name), phone: fd.get('phone') || (addr && addr.phone),
        email: fd.get('email') || (S.me && S.me.email),
        governorate_id: S.co.gov, city: fd.get('city') || (addr && addr.city), area: fd.get('area') || (addr && addr.area),
        street: fd.get('street') || (addr && addr.street), building: fd.get('building') || (addr && addr.building),
        floor: fd.get('floor') || (addr && addr.floor), apartment: fd.get('apartment') || (addr && addr.apartment),
        landmark: fd.get('landmark') || (addr && addr.landmark),
        shipping_method: S.co.ship, payment_method: S.co.pay,
        attempt_id: S.co.attempt,
        note: fd.get('note'),
      };
      if (!payload.recipient_name || !payload.phone || !payload.street || !payload.city) { toast(isAr() ? 'كمّل بيانات العنوان' : 'Complete the address', 'err'); break; }
      el.disabled = true;
      try {
        const r = await api('/checkout', { method: 'POST', body: payload });
        S.lastOrder = { order_number: r.order_number, grand_total: r.grand_total, eta_from: r.eta_from, eta_to: r.eta_to, payment_method: S.co.pay, items: S.co.cart.items.map(it => ({ name_ar: it.name_ar, size: it.size, color_ar: it.color_ar, quantity: it.quantity, unit_price: it.unit_price, img: it.img })) };
        S.cart = null; go('#/order/' + r.order_number);
      } catch (err) {
        el.disabled = false;
        if (err.unavailable) {
          // the response was lost: ask the server whether this exact attempt was recorded
          try {
            const q = await api('/checkout/attempt/' + S.co.attempt);
            if (q && q.found) { S.lastOrder = { order_number: q.order_number, grand_total: q.grand_total, eta_from: q.eta_from, eta_to: q.eta_to, payment_method: S.co.pay, items: S.co.cart.items.map(it => ({ name_ar: it.name_ar, size: it.size, color_ar: it.color_ar, quantity: it.quantity, unit_price: it.unit_price, img: it.img })) }; S.cart = null; go('#/order/' + q.order_number); break; }
            toast(isAr() ? 'الطلب ما اتسجلش. تقدر تضغط تأكيد تاني.' : 'The order was not recorded. You can press Place order again.', 'err');
          } catch (e2) {
            toast(isAr() ? 'مقدرناش نتأكد إن الطلب اتسجل. اضغط تأكيد تاني، مش هيتكرر الطلب.' : 'We could not confirm whether the order was recorded. Press Place order again; it will not create a duplicate.', 'err');
          }
        } else toast(isAr() ? 'الطلب ما اتقبلش. راجع البيانات وجرّب تاني.' : 'The order was rejected. Check the details and try again.', 'err');
      }
      break;
    }
    case 'open-return': openReturn(el.dataset.order); break;
    case 'del-address': await api('/account/addresses/' + el.dataset.id, { method: 'DELETE' }); rerender(); break;
    case 'logout': await api('/auth/logout', { method: 'POST' }); S.me = null; toast(isAr() ? 'خروج' : 'Logged out'); go('#/'); break;
    case 'close-modal': el.closest('.modal-bg').remove(); break;
    case 'switch-auth': $('#authmodal').remove(); openAuth(el.dataset.mode); break;
    case 'newsletter': e.preventDefault(); el.reset(); toast(isAr() ? 'تم الاشتراك، شكراً!' : 'Subscribed, thank you!', 'ok'); break;
    case 'edit-product': openProductDrawer(el.dataset.id); break;
    case 'toggle-product': await api('/admin/products/' + el.dataset.id, { method: 'PATCH', body: { is_active: Number(el.dataset.v) } }); el.classList.toggle('on'); break;
    case 'toggle-cat': await api('/admin/categories/' + el.dataset.id, { method: 'PATCH', body: { is_active: Number(el.dataset.v) } }); el.classList.toggle('on'); break;
    case 'toggle-promo': await api('/admin/promos/' + el.dataset.id, { method: 'PATCH', body: { is_active: Number(el.dataset.v) } }); el.classList.toggle('on'); break;
    case 'admin-filter': go('#/admin/' + el.dataset.target + '?' + qs({ [el.dataset.k]: el.dataset.v })); break;
    case 'admin-page': go('#/admin/' + el.dataset.target + '?' + qs({ ...q, page: el.dataset.v })); break;
  }
});
document.addEventListener('change', async (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const { parts, q } = parseHash();
  if (act === 'facet') {
    const cur = String(q[el.dataset.k] || '').split(',').filter(Boolean);
    const next = el.checked ? [...new Set([...cur, el.dataset.v])] : cur.filter(x => x !== el.dataset.v);
    const n = { ...q }; if (next.length) n[el.dataset.k] = next.join(','); else delete n[el.dataset.k];
    delete n.page; go('#/' + parts.join('/') + '?' + qs(n));
  } else if (act === 'sort') { const n = { ...q, sort: el.value }; delete n.page; go('#/' + parts.join('/') + '?' + qs(n)); }
  else if (act === 'price') { const n = { ...q, [el.dataset.k]: el.value }; delete n.page; go('#/' + parts.join('/') + '?' + qs(n)); }
  else if (act === 'co-gov') { S.co.gov = Number(el.value); coTotals(); }
  else if (act === 'order-status') { await api('/admin/orders/' + el.dataset.id + '/status', { method: 'PATCH', body: { status: el.value } }); toast(isAr() ? 'تم تحديث الحالة' : 'Status updated', 'ok'); rerender(); }
  else if (act === 'return-status') { await api('/admin/returns/' + el.dataset.id, { method: 'PATCH', body: { status: el.value } }); toast('OK', 'ok'); rerender(); }
});
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act="facet-toggle"],[data-act="facet-set"]');
  if (!el) return;
  e.preventDefault();
  const { parts, q } = parseHash();
  const k = el.dataset.k, v = el.dataset.v;
  const n = { ...q };
  if (el.dataset.act === 'facet-set' && q[k] === v) delete n[k];
  else if (el.dataset.act === 'facet-toggle') {
    const cur = String(q[k] || '').split(',').filter(Boolean);
    const next = cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v];
    if (next.length) n[k] = next.join(','); else delete n[k];
  } else n[k] = v;
  delete n.page; go('#/' + parts.join('/') + '?' + qs(n));
}, true);

// forms
document.addEventListener('submit', async (e) => {
  const f = e.target.closest('[data-act]');
  if (!f) return;
  const act = f.dataset.act;
  const fd = new FormData(f);
  if (act === 'promo') {
    e.preventDefault();
    try { S.cart = await api('/cart/promo', { method: 'POST', body: { code: fd.get('code') } }); toast(isAr() ? 'تم تطبيق الكود' : 'Code applied', 'ok'); $('#app').innerHTML = shell(cartHTML(S.cart), null); }
    catch (err) { toast(isAr() ? 'الكود مش صالح أو الطلب أقل من الحد' : 'Invalid code or order below minimum', 'err'); }
  } else if (act === 'auth-form') {
    e.preventDefault();
    try {
      const mode = f.dataset.mode;
      const body = Object.fromEntries(fd.entries());
      const r = mode === 'login' ? await api('/auth/login', { method: 'POST', body }) : await api('/auth/register', { method: 'POST', body });
      S.me = r.customer; $('#authmodal')?.remove(); toast(isAr() ? 'أهلاً ' + r.customer.full_name.split(' ')[0] : 'Welcome', 'ok');
      const wl = await api('/account/wishlist'); S.wishlistIds = new Set(wl.items.map(i => i.id));
      rerender();
    } catch (err) { const el = $('#autherr'); if (el) el.textContent = isAr() ? 'بيانات الدخول غلط' : 'Wrong email or password'; }
  } else if (act === 'admin-login') {
    e.preventDefault();
    try { const r = await api('/admin/login', { method: 'POST', body: Object.fromEntries(fd.entries()) }); S.admin = r.admin; go('#/admin/dashboard'); route(); }
    catch (err) { const el = $('#adminerr'); if (el) el.textContent = isAr() ? 'بيانات غلط' : 'Wrong credentials'; }
  } else if (act === 'new-address-form') {
    e.preventDefault();
    await api('/account/addresses', { method: 'POST', body: Object.fromEntries(fd.entries()) }); toast(isAr() ? 'تم حفظ العنوان' : 'Address saved', 'ok'); rerender();
  } else if (act === 'new-promo') {
    e.preventDefault();
    try { await api('/admin/promos', { method: 'POST', body: Object.fromEntries(fd.entries()) }); toast('OK', 'ok'); rerender(); } catch (err) { toast('Error', 'err'); }
  } else if (act === 'new-cat') {
    e.preventDefault();
    try { await api('/admin/categories', { method: 'POST', body: Object.fromEntries(fd.entries()) }); toast('OK', 'ok'); rerender(); } catch (err) { toast('Error', 'err'); }
  }
});

// search
document.addEventListener('input', async (e) => {
  if (e.target.id === 'q') {
    const v = e.target.value.trim();
    const box = $('#suggest');
    if (v.length < 2) { box.classList.add('hidden'); return; }
    const r = await api('/suggest?q=' + encodeURIComponent(v));
    const rows = [
      ...r.categories.map(c => `<a href="#/c/${c.slug}"><span style="width:40px;height:40px;display:grid;place-items:center;background:var(--sand)">${ico('grid')}</span><div><div class="t">${esc(isAr() ? c.name_ar : c.name_en)}</div><div class="p">${isAr() ? 'قسم' : 'Category'}</div></div></a>`),
      ...r.products.map(p => `<a href="#/p/${p.slug}"><img src="${p.img}" alt=""><div><div class="t">${esc(isAr() ? p.name_ar : p.name_en)}</div><div class="p">${money(p.price)}</div></div></a>`),
    ];
    box.innerHTML = rows.length ? `<div class="head">${isAr() ? 'نتايج سريعة' : 'Quick results'}</div>` + rows.join('') : `<div class="head">${isAr() ? 'مفيش نتايج' : 'No results'}</div>`;
    box.classList.remove('hidden');
    box.querySelectorAll('a').forEach(a => a.addEventListener('click', () => box.classList.add('hidden')));
  }
});
document.addEventListener('keydown', (e) => {
  if (e.target.id === 'q' && e.key === 'Enter') { const v = e.target.value.trim(); if (v) go('#/s?q=' + encodeURIComponent(v)); $('#suggest').classList.add('hidden'); }
});
document.addEventListener('click', (e) => { if (!e.target.closest('.search')) $('#suggest')?.classList.add('hidden'); });

// admin search
document.addEventListener('keydown', (e) => {
  if (e.target.dataset && e.target.dataset.act === 'admin-search' && e.key === 'Enter') {
    go('#/admin/' + e.target.dataset.target + '?' + qs({ q: e.target.value }));
  }
});

// ---------------------------------------------------------------- drawers
async function openProductDrawer(id) {
  const d = await api('/admin/products/' + id);
  const p = d.product;
  const el = document.createElement('div');
  el.className = 'drawer-bg';
  el.innerHTML = `<div class="drawer">
    <h3>${esc(p.name_ar)} <button class="close" data-act="close-modal">${ico('close')}</button></h3>
    <div class="form-grid">
      <div class="field"><label>${t('price_lbl')}</label><input id="d-price" type="number" value="${p.price}"></div>
      <div class="field"><label>${isAr() ? 'السعر قبل الخصم' : 'Compare at'}</label><input id="d-compare" type="number" value="${p.compare_at_price || ''}"></div>
      <div class="field"><label>${t('active')}</label><select id="d-active"><option value="1" ${p.is_active ? 'selected' : ''}>${isAr() ? 'مفعّل' : 'Active'}</option><option value="0" ${!p.is_active ? 'selected' : ''}>${isAr() ? 'متوقف' : 'Inactive'}</option></select></div>
      <div class="field"><label>${t('featured')}</label><select id="d-feat"><option value="1" ${p.is_featured ? 'selected' : ''}>${isAr() ? 'مميز' : 'Featured'}</option><option value="0" ${!p.is_featured ? 'selected' : ''}>${isAr() ? 'عادي' : 'Normal'}</option></select></div>
    </div>
    <h3 style="font-size:14px;margin:20px 0 8px">${t('stock')}</h3>
    <div>${d.variants.map(v => `<div class="var-row"><span>${esc(sname(v.size))} · <i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${esc(v.color_hex)}"></i> ${esc(v.color_ar)}</span><input type="number" value="${v.stock}" data-vid="${v.id}"><span class="muted" style="font-size:11px">${esc(v.sku.slice(-10))}</span></div>`).join('')}</div>
    <div style="display:flex;gap:10px;margin-top:18px"><button class="btn" data-act="save-product" data-id="${p.id}">${t('save')}</button><button class="btn ghost" data-act="close-modal">${isAr() ? 'إلغاء' : 'Cancel'}</button></div>
  </div>`;
  document.body.appendChild(el);
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act="save-product"]');
    if (!b) return;
    const body = { price: Number($('#d-price').value), compare_at_price: $('#d-compare').value ? Number($('#d-compare').value) : null, is_active: Number($('#d-active').value), is_featured: Number($('#d-feat').value) };
    await api('/admin/products/' + p.id, { method: 'PATCH', body });
    for (const inp of $$('.var-row input', el)) {
      const old = d.variants.find(v => v.id === Number(inp.dataset.vid)).stock;
      if (Number(inp.value) !== old) await api('/admin/variants/' + inp.dataset.vid + '/stock', { method: 'POST', body: { stock: Number(inp.value), note: 'admin drawer' } });
    }
    el.remove(); toast(isAr() ? 'تم الحفظ' : 'Saved', 'ok'); rerender();
  });
}
async function openReturn(orderNumber) {
  const d = await api('/account/orders/' + orderNumber);
  const el = document.createElement('div');
  el.className = 'modal-bg';
  el.innerHTML = `<div class="modal"><button class="close" data-act="close-modal">${ico('close')}</button>
    <h3>${t('request_return')}</h3><p class="sub">${esc(orderNumber)}</p>
    <div class="field"><label>${isAr() ? 'المنتج' : 'Item'}</label><select id="r-item">${d.items.map(i => `<option value="${i.id}">${esc(i.product_name_ar)} · ${esc(i.size)}</option>`).join('')}</select></div>
    <div class="field"><label>${t('return_reason')}</label><select id="r-reason">
      <option>${isAr() ? 'المقاس مش مناسب' : 'Wrong size'}</option><option>${isAr() ? 'اللون مختلف عن الصورة' : 'Colour differs'}</option><option>${isAr() ? 'الخامة مش زي المتوقع' : 'Fabric not as expected'}</option><option>${isAr() ? 'المنتج فيه عيب' : 'Defective item'}</option></select></div>
    <button class="btn block" style="margin-top:10px" id="r-send">${t('send')}</button></div>`;
  document.body.appendChild(el);
  el.querySelector('#r-send').addEventListener('click', async () => {
    try { await api('/account/returns', { method: 'POST', body: { order_number: orderNumber, order_item_id: Number($('#r-item').value), reason: $('#r-reason').value } }); el.remove(); toast(isAr() ? 'تم إرسال طلب الاسترجاع' : 'Return requested', 'ok'); }
    catch (err) { toast(isAr() ? 'الطلب مسجل بالفعل' : 'Already requested', 'err'); }
  });
}

// ---------------------------------------------------------------- init
(async function init() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = isAr() ? 'rtl' : 'ltr';
  try {
    S.boot = await api('/bootstrap');
    S.me = S.boot.me;
    if (S.me) { try { const wl = await api('/account/wishlist'); S.wishlistIds = new Set(wl.items.map(i => i.id)); } catch (e) { S.wishlistIds = new Set(); } }
    else S.wishlistIds = new Set();
  } catch (e) { console.error(e); }
  await route();
  window.addEventListener('hashchange', () => { window.scrollTo({ top: 0 }); route(); });
})();
