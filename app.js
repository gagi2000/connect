/* ქონექთი, ექსპერიმენტული კონცეფცია v3 */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(pointer: coarse)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const smooth = x => x * x * (3 - 2 * x);
const lerp = (a, b, k) => a + (b - a) * k;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hash1 = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

/* ---------------- ტექსტები ---------------- */
const I18N = {
  ka: {
    title: 'ქონექთი | მთელი საქართველო ერთ ქსელში',
    desc: 'ქონექთი: ხარისხიანი საწვავი და სადგურების ქსელი მთელ საქართველოში.',
    skip: 'გადადი შინაარსზე',
    'nav.company': 'კომპანია', 'nav.fuel': 'საწვავი', 'nav.stations': 'სადგურები', 'nav.business': 'ბიზნესისთვის', 'nav.blog': 'ბლოგი', 'nav.contact': 'კონტაქტი',
    cab: 'ჩემი კაბინეტი', menu: 'მენიუ', langA: 'ენის არჩევა', navA: 'მთავარი მენიუ', socA: 'სოციალური ქსელები', stopsA: 'გაჩერებები',
    'hero.eb': 'ქართული ბრენდი',
    'hero.h1': 'მთელი', 'hero.h2': 'საქართველო', 'hero.h3': 'ერთ ქსელში', 'hero.st': 'წლიდან ქართულ გზებზე',
    'pc.fuel': 'საწვავი', 'pc.mode': 'მომსახურება', 'pc.price': 'ფასი ლიტრზე',
    'hero.h': 'მთელი საქართველო ერთ ქსელში',
    'hero.p': 'ხარისხიანი საწვავი და საიმედო მომსახურება ყველგან, სადაც გზა მიგიყვანს.',
    'hero.c1': 'უახლოესი სადგური', 'hero.c2': 'დღევანდელი ფასები', cue: 'დაიწყე მგზავრობა',
    'tk.l': 'ფასი დღეს · თვითმომსახურება',
    'tb.eb': 'თბილისი', 'tb.h': 'აქედან დაიწყო',
    'tb.p': 'ქონექთი ქართული ბრენდია, რომელიც 2014 წლიდან ქმნის ახალ სტანდარტს საავტომობილო მომსახურებაში: ხარისხიანი საწვავი, სანდო სერვისი და უწყვეტი განვითარება.',
    'st.1': 'დაარსების წელი', 'st.2': 'საწვავის სახეობა', 'st.3': 'მომსახურების რეჟიმი',
    'go.eb': 'გორი', 'go.h': 'ფასი, რომელიც ყოველთვის ჩანს', 'go.seg': 'მომსახურების ტიპი',
    'mode.s': 'თვითმომსახურება', 'mode.d': 'სტანდარტული',
    'go.note': '₾ ლიტრზე · ფასები აღებულია connect.com.ge-დან',
    'ku.eb': 'ქუთაისი', 'ku.h': 'გაჩერება, რომელიც გზას აგრძელებს',
    'ku.p': 'Connect Shop & Auto Spa: მაღაზია და ავტორეცხვა ერთ გაჩერებაზე. შეავსე ავზი, შეიძინე, რაც გზაში დაგჭირდება, და გააგრძელე გზა.',
    'chip.shop': 'მაღაზია', 'chip.wash': 'ავტორეცხვა',
    'ko.eb': 'ქობულეთი', 'ko.h': 'ბიზნესისთვის',
    'ko.p': 'კორპორატიული სერვისები, საბითუმო მომსახურება და ბიზნეს სერვის ცენტრი. ავტოპარკის ხარჯებს კორპორატიული კაბინეტიდან მართავ.',
    'ko.b1': 'კორპორატიული სერვისები', 'ko.b2': 'კორპორატიული კაბინეტი', 'ko.card': 'კორპორატიული ბარათი',
    'ba.eb': 'ბათუმი', 'ba.h': 'ბათუმამდე და უკან',
    'ba.p': 'სადაც არ უნდა იყო, ქონექთის სადგური ახლოსაა. მოძებნე ის რუკაზე და გაიყვანე მარშრუტი ერთი დაჭერით.',
    'ba.btn': 'სადგურების რუკა',
    'blog.eb': 'ბლოგი', 'blog.h': 'იცოდე, რას ასხამ ავზში',
    'blog.p': 'საწვავის ხარისხი, სტანდარტები და პრაქტიკული რჩევები ქონექთის ბლოგიდან.',
    'blog.all': 'ყველა სტატია', 'blog.feat': 'რჩეული', 'blog.read': 'წაიკითხე', 'blog.date': '8 აგვისტო, 2025', 'blog.note': '',
    'cur.read': 'წაიკითხე',
    'f.h': 'გზა გრძელდება', 'f.p': 'გამოგვყევი სოციალურ ქსელებში ან დაგვიკავშირდი ცხელ ხაზზე.', 'f.hot': 'ცხელი ხაზი',
    'f.c1': 'კომპანია', 'f.about': 'ჩვენს შესახებ', 'f.news': 'სიახლეები', 'f.career': 'კარიერა', 'f.blog': 'ბლოგი',
    'f.c2': 'ბიზნესისთვის', 'f.corp': 'კორპორატიული სერვისები', 'f.whole': 'საბითუმო მომსახურება', 'f.bsc': 'ბიზნეს სერვის ცენტრი', 'f.inv': 'ინვოისის მოთხოვნა', 'f.ccab': 'კორპორატიული კაბინეტი',
    'f.c3': 'კონტაქტი', 'f.addr': 'თბილისი, უნივერსიტეტის ქ. 8', 'f.map': 'სადგურების რუკა', 'f.c4': 'გამოგვყევი',
    'f.terms': 'წესები და პირობები', 'f.cookie': 'Cookie პოლიტიკა',
    'f.note': 'ექსპერიმენტული კონცეფცია. არ არის ქონექთის ოფიციალური საიტი.', 'f.top': 'ზემოთ',
    'hud.km': 'კმ', 'hud.stA': 'თბილისი · სადგური', 'hud.stB': 'ბათუმი · სადგური'
  },
  en: {
    title: 'Connect | All of Georgia, one network',
    desc: 'Connect: quality fuel and a network of filling stations across Georgia.',
    skip: 'Skip to content',
    'nav.company': 'Company', 'nav.fuel': 'Fuel', 'nav.stations': 'Stations', 'nav.business': 'Business', 'nav.blog': 'Blog', 'nav.contact': 'Contact',
    cab: 'My account', menu: 'Menu', langA: 'Choose language', navA: 'Main menu', socA: 'Social media', stopsA: 'Stops',
    'hero.eb': 'A Georgian brand',
    'hero.h1': 'All of', 'hero.h2': 'Georgia,', 'hero.h3': 'one network', 'hero.st': 'Founded in Georgia',
    'pc.fuel': 'Fuel', 'pc.mode': 'Service', 'pc.price': 'Price per litre',
    'hero.h': 'All of Georgia, one network',
    'hero.p': 'Quality fuel and reliable service wherever the road takes you.',
    'hero.c1': 'Nearest station', 'hero.c2': "Today's prices", cue: 'Start the journey',
    'tk.l': 'Today · self-service',
    'tb.eb': 'Tbilisi', 'tb.h': 'Where it all began',
    'tb.p': 'Connect is a Georgian brand that has been setting a new standard in motoring services since 2014: quality fuel, reliable service and constant development.',
    'st.1': 'Founded', 'st.2': 'Fuel types', 'st.3': 'Service modes',
    'go.eb': 'Gori', 'go.h': 'Prices you can always see', 'go.seg': 'Service type',
    'mode.s': 'Self-service', 'mode.d': 'Standard',
    'go.note': '₾ per litre · prices from connect.com.ge',
    'ku.eb': 'Kutaisi', 'ku.h': 'A stop that keeps you going',
    'ku.p': 'Connect Shop & Auto Spa: a shop and a car wash in one stop. Fill up, grab what you need for the road and keep going.',
    'chip.shop': 'Shop', 'chip.wash': 'Car wash',
    'ko.eb': 'Kobuleti', 'ko.h': 'For business',
    'ko.p': "Corporate services, wholesale supply and a business service centre. Manage your fleet's spending from the corporate account.",
    'ko.b1': 'Corporate services', 'ko.b2': 'Corporate account', 'ko.card': 'Corporate card',
    'ba.eb': 'Batumi', 'ba.h': 'To Batumi and back',
    'ba.p': 'Wherever you are, a Connect station is close by. Find it on the map and get directions in one tap.',
    'ba.btn': 'Station map',
    'blog.eb': 'Blog', 'blog.h': 'Know what goes in your tank',
    'blog.p': 'Fuel quality, standards and practical tips from the Connect blog.',
    'blog.all': 'All articles', 'blog.feat': 'Featured', 'blog.read': 'Read', 'blog.date': '8 August 2025', 'blog.note': 'Articles open on connect.com.ge in Georgian.',
    'cur.read': 'Read',
    'f.h': 'The road goes on', 'f.p': 'Follow us on social media or call our hotline.', 'f.hot': 'Hotline',
    'f.c1': 'Company', 'f.about': 'About us', 'f.news': 'News', 'f.career': 'Careers', 'f.blog': 'Blog',
    'f.c2': 'Business', 'f.corp': 'Corporate services', 'f.whole': 'Wholesale', 'f.bsc': 'Business service centre', 'f.inv': 'Request an invoice', 'f.ccab': 'Corporate account',
    'f.c3': 'Contact', 'f.addr': '8 University St, Tbilisi', 'f.map': 'Station map', 'f.c4': 'Follow us',
    'f.terms': 'Terms and conditions', 'f.cookie': 'Cookie policy',
    'f.note': 'Experimental concept. Not the official Connect website.', 'f.top': 'Back to top',
    'hud.km': 'km', 'hud.stA': 'Tbilisi · station', 'hud.stB': 'Batumi · station'
  }
};
const CITIES = [
  ['tbilisi', 'თბილისი', 'Tbilisi', 44.79, 41.72], ['mtskheta', 'მცხეთა', 'Mtskheta', 44.72, 41.85], ['gori', 'გორი', 'Gori', 44.11, 41.98],
  ['khashuri', 'ხაშური', 'Khashuri', 43.6, 41.99], ['zestaponi', 'ზესტაფონი', 'Zestaponi', 43.05, 42.11], ['kutaisi', 'ქუთაისი', 'Kutaisi', 42.70, 42.27],
  ['samtredia', 'სამტრედია', 'Samtredia', 42.34, 42.15], ['kobuleti', 'ქობულეთი', 'Kobuleti', 41.80, 41.82], ['batumi', 'ბათუმი', 'Batumi', 41.69, 41.66],
  ['rustavi', 'რუსთავი', 'Rustavi', 45.0, 41.55], ['telavi', 'თელავი', 'Telavi', 45.47, 41.92], ['poti', 'ფოთი', 'Poti', 41.70, 42.15],
  ['zugdidi', 'ზუგდიდი', 'Zugdidi', 41.87, 42.51], ['akhaltsikhe', 'ახალციხე', 'Akhaltsikhe', 42.98, 41.64], ['marneuli', 'მარნეული', 'Marneuli', 44.81, 41.48],
  ['borjomi', 'ბორჯომი', 'Borjomi', 43.39, 41.84], ['ozurgeti', 'ოზურგეთი', 'Ozurgeti', 42.0, 41.92], ['gurjaani', 'გურჯაანი', 'Gurjaani', 45.8, 41.74]
];
const FUELS = [
  { ka: 'X-POWER სუპერი RON 98', en: 'X-POWER Super RON 98', sh: '98', s: '4.10', d: '4.20' },
  { ka: 'X-POWER პრემიუმი RON 95+', en: 'X-POWER Premium RON 95+', sh: '95+', s: '3.80', d: '4.00' },
  { ka: 'რეგულარი RON 93+', en: 'Regular RON 93+', sh: '93+', s: '3.60', d: '3.80' },
  { ka: 'X-POWER ევრო დიზელი 10PPM', en: 'X-POWER Euro Diesel 10PPM', sh: 'D+', s: '4.60', d: '4.75' },
  { ka: 'ევრო დიზელი 10PPM', en: 'Euro Diesel 10PPM', sh: 'D', s: '4.50', d: '4.65' }
];
const POSTS = [
  { url: 'https://connect.com.ge/%e1%83%a1%e1%83%90%e1%83%ac%e1%83%95%e1%83%90%e1%83%95%e1%83%98%e1%83%a1-%e1%83%ae%e1%83%90%e1%83%a0%e1%83%98%e1%83%a1%e1%83%ae%e1%83%98%e1%83%a1-%e1%83%a1%e1%83%a0%e1%83%a3%e1%83%9a%e1%83%98/',
    cat: { ka: 'ხარისხი', en: 'Quality' }, title: { ka: 'საწვავის ხარისხის სრული კონტროლი', en: 'Full control of fuel quality' },
    tease: { ka: 'ოთხსაფეხურიანი სისტემა, რომლითაც ქონექთი საწვავის ხარისხს იმპორტიდან სადგურამდე აკონტროლებს.', en: 'The four-level system Connect uses to control fuel quality from import to the pump.' } },
  { url: 'https://connect.com.ge/%e1%83%a0%e1%83%90-%e1%83%92%e1%83%90%e1%83%9c%e1%83%a1%e1%83%90%e1%83%96%e1%83%a6%e1%83%95%e1%83%a0%e1%83%90%e1%83%95%e1%83%a1-%e1%83%a1%e1%83%90%e1%83%ac%e1%83%95%e1%83%90%e1%83%95%e1%83%98%e1%83%a1/',
    cat: { ka: 'ლაბორატორია', en: 'Lab' }, title: { ka: 'რა განსაზღვრავს საწვავის ხარისხს?', en: 'What determines fuel quality?' },
    tease: { ka: 'ოქტანური რიცხვი და სხვა მაჩვენებლები, რომლებსაც EN 228 და EN 590 სტანდარტები ადგენს.', en: 'The octane number and other parameters set by the EN 228 and EN 590 standards.' } },
  { url: 'https://connect.com.ge/%e1%83%9b%e1%83%90%e1%83%a0%e1%83%a2%e1%83%98%e1%83%95%e1%83%98-%e1%83%92%e1%83%96%e1%83%90%e1%83%9b%e1%83%99%e1%83%95%e1%83%9a%e1%83%94%e1%83%95%e1%83%98/',
    cat: { ka: 'გზამკვლევი', en: 'Guide' }, title: { ka: 'მარტივი გზამკვლევი - შეამოწმე საწვავი', en: 'A simple guide to checking your fuel' },
    tease: { ka: 'რამდენიმე მარტივი ტესტი, რომლითაც საწვავის სისუფთავეს თავადაც შეამოწმებ.', en: 'A few simple tests to check fuel purity yourself.' } },
  { url: 'https://connect.com.ge/%e1%83%a1%e1%83%90%e1%83%a5%e1%83%90%e1%83%a0%e1%83%97%e1%83%95%e1%83%94%e1%83%9a%e1%83%9d-%e1%83%93%e1%83%90-%e1%83%94%e1%83%95%e1%83%a0%e1%83%9d-%e1%83%a1%e1%83%a2%e1%83%90%e1%83%9c%e1%83%93/',
    cat: { ka: 'სტანდარტები', en: 'Standards' }, title: { ka: 'საქართველო და ევრო სტანდარტები', en: 'Georgia and European standards' },
    tease: { ka: 'როგორ შეესაბამება საქართველოში მოქმედი რეგულაციები ევროკავშირის საწვავის სტანდარტებს.', en: "How Georgia's fuel regulations line up with EU fuel quality standards." } }
];
const STOPS = [['s-tbilisi', 'tbilisi'], ['s-gori', 'gori'], ['s-kutaisi', 'kutaisi'], ['s-kobuleti', 'kobuleti'], ['s-batumi', 'batumi']];

let lang = 'ka';
try { const sv = localStorage.getItem('cx-lang'); if (sv === 'en' || sv === 'ka') lang = sv; } catch (e) { /* storage unavailable */ }
const t = k => { const d = I18N[lang]; if (d && d[k] !== undefined) return d[k]; return I18N.ka[k] !== undefined ? I18N.ka[k] : k; };
const cityName = k => { const c = CITIES.find(x => x[0] === k); return c ? (lang === 'en' ? c[2] : c[1]) : k; };

let started = false, pricesShown = false, blogShown = false, covers = [], sceneApi = null, lenis = null, mode = 's';

/* ---------------- გამოჩენა ---------------- */
function countUp(el) {
  const to = Number(el.dataset.count), from = to > 100 ? to - 40 : 0, t0 = performance.now();
  const step = now => { const k = clamp((now - t0) / 1500); el.textContent = Math.round(from + (to - from) * ease(k)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting || !started) return;
  const el = e.target;
  el.classList.add('on');
  if (el.classList.contains('pnl')) $$('.rv, .split', el).forEach(c => c.classList.add('on'));
  if (el.closest('#s-gori') && !pricesShown) { pricesShown = true; setTimeout(() => showPrices(false), 420); }
  const stx = el.classList.contains('stats') ? el : $('.stats', el);
  if (stx && !reduce) setTimeout(() => $$('[data-count]', stx).forEach(countUp), 300);
  if (el.classList.contains('post')) blogShown = true;
  io.unobserve(el);
}), { threshold: .22 });

/* ---------------- ტექსტის დაშლა ---------------- */
function splitEl(el, txt) {
  el.setAttribute('aria-label', txt);
  let i = 0;
  const d0 = Number(el.dataset.d || 0);
  el.innerHTML = '<span aria-hidden="true">' + txt.split(/\s+/).map(w => '<span class="w">' + Array.from(w).map(ch => '<span class="c" style="transition-delay:' + (d0 + i++ * .022).toFixed(3) + 's">' + esc(ch) + '</span>').join('') + '</span>').join(' ') + '</span>';
}

/* ---------------- ფასები ---------------- */
const DIG = '<span>' + '0123456789'.split('').map(d => '<em>' + d + '</em>').join('') + '</span>';
const odoHTML = val => Array.from(val).map(ch => (ch === '.' ? '<i>.</i>' : '<b>' + DIG + '</b>')).join('');
function setOdo(el, val, delay = 0) {
  const ds = val.replace('.', '');
  $$('b span', el).forEach((s, k) => { s.style.transitionDelay = (delay + k * .09).toFixed(2) + 's'; s.style.transform = 'translateY(' + (-Number(ds[k]) * 10) + '%)'; });
}
function showPrices(quick) { $$('#board .odo').forEach((o, i) => setOdo(o, FUELS[i][mode], quick ? 0 : i * .08)); }
function renderBoard() {
  const b = $('#board'); if (!b) return;
  b.innerHTML = FUELS.map((f, i) => '<div class="fuel"><span>' + esc(f[lang]) + '</span><span class="odo' + (i ? '' : ' top') + '">' + odoHTML(f.s) + '</span></div>').join('');
  if (pricesShown) requestAnimationFrame(() => requestAnimationFrame(() => showPrices(true)));
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mode]'); if (!b) return;
  mode = b.dataset.mode;
  $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.mode === mode)));
  pricesShown = true; showPrices(false);
});

/* ---------------- ფასის ვიჯეტი ---------------- */
let tkI = 0, tkTimer = 0, pcMode = 's';
const tkOdo = $('#tkOdo'), tkName = $('#tkName'), tkDots = $('#tkDots'), pcFull = $('#pcFull'), pcModeV = $('#pcModeV');
tkOdo.innerHTML = odoHTML('0.00');
tkDots.innerHTML = FUELS.map(() => '<i></i>').join('');
function tickerName() { tkName.textContent = FUELS[tkI].sh; pcFull.textContent = FUELS[tkI][lang]; pcModeV.textContent = t('mode.' + pcMode); }
function swapTxt(els, fn) {
  els.forEach(e => { e.style.opacity = 0; });
  setTimeout(() => { fn(); els.forEach(e => { e.style.opacity = 1; }); }, 260);
}
function pylonSync() { if (sceneApi && sceneApi.pylon) sceneApi.pylon(tkI, pcMode); }
function tickerStep() {
  swapTxt([tkName, pcFull], tickerName);
  setOdo(tkOdo, FUELS[tkI][pcMode]); pylonSync();
  $$('i', tkDots).forEach((d, i) => d.classList.toggle('on', i === tkI));
}
function tickerStart() {
  tickerStep();
  if (!reduce) tkTimer = setInterval(() => { tkI = (tkI + 1) % FUELS.length; tickerStep(); }, 3800);
}
$('#pcFuel').addEventListener('click', () => { clearInterval(tkTimer); tkI = (tkI + 1) % FUELS.length; tickerStep(); });
$('#pcMode').addEventListener('click', () => {
  clearInterval(tkTimer); pcMode = pcMode === 's' ? 'd' : 's';
  swapTxt([pcModeV], tickerName); setOdo(tkOdo, FUELS[tkI][pcMode]); pylonSync();
});

/* ---------------- ბლოგი ---------------- */
function renderBlog() {
  const el = $('#posts'); if (!el) return;
  el.innerHTML = POSTS.map((p, i) => {
    const img = covers[i] ? '<img src="' + covers[i] + '" alt="" decoding="async">' : '';
    return '<a class="post rv' + (i === 0 ? ' feat' : '') + (blogShown ? ' on' : '') + '" href="' + esc(p.url) + '" target="_blank" rel="noopener" data-cursor="read" style="transition-delay:' + (i * .08).toFixed(2) + 's">' +
      '<div class="cv' + (img ? '' : ' fb') + '">' + img + '</div>' +
      '<div class="pbody"><div class="meta">' + (i === 0 ? '<span class="tag f">' + esc(t('blog.feat')) + '</span>' : '') + '<span class="tag">' + esc(p.cat[lang]) + '</span><span>' + esc(t('blog.date')) + '</span></div>' +
      '<h3><span>' + esc(p.title[lang]) + '</span></h3><p>' + esc(p.tease[lang]) + '</p>' +
      '<span class="more">' + esc(t('blog.read')) + ARROW + '</span></div></a>';
  }).join('');
  if (started && !blogShown) $$('.post', el).forEach(n => io.observe(n));
}

/* ---------------- გაჩერებები ---------------- */
const stopsEl = $('#stops');
function renderStops() {
  stopsEl.innerHTML = STOPS.map(s => '<button type="button" data-t="' + s[0] + '"><span>' + esc(cityName(s[1])) + '</span><i></i></button>').join('');
}
stopsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) goTo(document.getElementById(b.dataset.t)); });

/* ---------------- ენა ---------------- */
function applyLang(animate) {
  document.documentElement.lang = lang;
  document.title = t('title');
  const md = $('meta[name="description"]'); if (md) md.setAttribute('content', t('desc'));
  $$('[data-i]').forEach(el => {
    const v = t(el.dataset.i);
    if (el.classList.contains('split')) {
      const wasOn = el.classList.contains('on');
      splitEl(el, v);
      if (wasOn && animate && !reduce) { el.classList.remove('on'); void el.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on'))); }
    } else el.textContent = v;
  });
  $$('[data-ia]').forEach(el => el.setAttribute('aria-label', t(el.dataset.ia)));
  $$('.lang').forEach(g => { g.dataset.l = lang; });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  renderBoard(); renderBlog(); renderStops(); tickerName();
  if (sceneApi) sceneApi.setLang();
  try { localStorage.setItem('cx-lang', lang); } catch (e) { /* storage unavailable */ }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]'); if (!b || b.dataset.lang === lang) return;
  lang = b.dataset.lang; applyLang(true);
});

/* ---------------- პრელოადერი ---------------- */
let loadT = 6, loadS = 0, loaded = false, lt0 = performance.now();
const setLoad = v => { loadT = Math.max(loadT, v); };
const pct = $('#pct'), preRect = $('#preRect');
function preTick() {
  const n = performance.now(), dt = Math.min(.25, (n - lt0) / 1000); lt0 = n;
  loadS += (loadT - loadS) * (1 - Math.exp(-dt * 4.2));
  const v = Math.min(100, loadS);
  pct.textContent = String(Math.round(v)).padStart(3, '0');
  if (preRect) preRect.setAttribute('y', (116 * (1 - v / 100)).toFixed(2));
  if (v > 99.4 && !loaded) { loaded = true; setTimeout(start, 280); return; }
  requestAnimationFrame(preTick);
}
requestAnimationFrame(preTick);
setTimeout(() => setLoad(100), 12000);

/* ---------------- სქროლი ---------------- */
if (window.Lenis && !reduce) {
  try { lenis = new Lenis({ lerp: .085, wheelMultiplier: .95, touchMultiplier: 1.3 }); lenis.stop(); } catch (e) { lenis = null; }
}
const getY = () => (lenis ? lenis.scroll : window.scrollY);
function targetY(el) {
  if (!el || el.id === 'top' || el.id === 's-hero') return 0;
  if (el.id === 's-batumi') return el.offsetTop + el.offsetHeight * .45 - innerHeight / 2;
  if (el.classList.contains('ch')) return el.offsetTop + el.offsetHeight / 2 - innerHeight / 2;
  return el.offsetTop + (el.id === 'blog' ? innerHeight * .14 : 0);
}
function goTo(el) {
  const y = Math.max(0, targetY(el));
  if (lenis) lenis.scrollTo(y, { duration: 2.4 }); else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href').slice(1);
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  e.preventDefault(); closeMenu(); goTo(el);
});
$('#totop').addEventListener('click', () => goTo(null));

/* ---------------- ჰედერი და მენიუ ---------------- */
const hdr = $('#hdr'), burger = $('#burger'), mnav = $('#mnav');
let lastY = 0;
mnav.inert = true;
function headerUpdate(y) {
  hdr.classList.toggle('solid', y > 40);
  if (Math.abs(y - lastY) > 6) { hdr.classList.toggle('hide', y > lastY && y > 320 && !document.body.classList.contains('menu-open')); lastY = y; }
}
function openMenu() {
  document.body.classList.add('menu-open'); burger.setAttribute('aria-expanded', 'true'); mnav.setAttribute('aria-hidden', 'false'); mnav.inert = false;
  hdr.classList.remove('hide');
  if (lenis) lenis.stop();
  setTimeout(() => { const f = $('a', mnav); if (f) f.focus({ preventScroll: true }); }, 350);
}
function closeMenu() {
  if (!document.body.classList.contains('menu-open')) return;
  document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); mnav.setAttribute('aria-hidden', 'true'); mnav.inert = true;
  if (lenis && started) lenis.start();
}
burger.addEventListener('click', () => (document.body.classList.contains('menu-open') ? closeMenu() : openMenu()));
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ---------------- კურსორი, მაგნიტი, ბარათი ---------------- */
const cur = $('.cur'), ring = $('.cur-r'), curL = $('#curL');
let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, nx = 0, ny = 0;
addEventListener('pointermove', e => {
  mx = e.clientX; my = e.clientY; nx = mx / innerWidth - .5; ny = my / innerHeight - .5;
  if (e.pointerType === 'mouse') document.body.classList.remove('cur-hide');
}, { passive: true });
document.addEventListener('pointerover', e => {
  const r = e.target.closest('[data-cursor]'), a = e.target.closest('a,button');
  ring.classList.toggle('lbl', !!r); if (r) curL.textContent = t('cur.' + r.dataset.cursor);
  ring.classList.toggle('big', !r && !!a);
});
document.documentElement.addEventListener('pointerleave', () => document.body.classList.add('cur-hide'));
const cc = $('#ccard');
cc.addEventListener('pointermove', e => {
  const r = cc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  cc.style.transform = 'rotateY(' + ((x - .5) * 22).toFixed(1) + 'deg) rotateX(' + ((.5 - y) * 18).toFixed(1) + 'deg)';
  cc.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); cc.style.setProperty('--my', (y * 100).toFixed(1) + '%');
});
cc.addEventListener('pointerleave', () => { cc.style.transform = ''; });

/* ---------------- სიუჟეტის პროგრესი ---------------- */
let anchors = [];
function buildAnchors(sCity) {
  const c = el => el.offsetTop + el.offsetHeight / 2 - innerHeight / 2;
  const bat = $('#s-batumi'), blog = $('#blog');
  anchors = [
    [0, 0],
    [c($('#s-tbilisi')), .13],
    [c($('#s-gori')), sCity('gori')],
    [c($('#s-kutaisi')), sCity('kutaisi')],
    [c($('#s-kobuleti')), sCity('kobuleti')],
    [bat.offsetTop - innerHeight * .2, .84],
    [bat.offsetTop + bat.offsetHeight * .45 - innerHeight / 2, .93],
    [blog.offsetTop, 1]
  ];
}
function storyAt(y) {
  if (!anchors.length) return 0;
  if (y >= anchors[anchors.length - 1][0]) return 1;
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i], b = anchors[i + 1];
    if (y <= b[0]) return a[1] + (b[1] - a[1]) * smooth(clamp((y - a[0]) / Math.max(1, b[0] - a[0])));
  }
  return 1;
}

/* ---------------- ჩარჩო და ბურუსი ---------------- */
const frameEl = $('#frame'), veilEl = $('#veil'), heroIn = $('.hero-in');
let fkF = -1, fkV = -1, hpY = -1;
function heroFrame(y) {
  const h = innerHeight;
  const kf = 1 - smooth(clamp(y / (h * .6))), kv = 1 - smooth(clamp(y / (h * .95)));
  if (Math.abs(kf - fkF) > .0004) { fkF = kf; frameEl.style.setProperty('--fk', kf.toFixed(4)); frameEl.style.visibility = kf > .0005 ? 'visible' : 'hidden'; }
  if (Math.abs(kv - fkV) > .0004) { fkV = kv; veilEl.style.setProperty('--fk', kv.toFixed(4)); veilEl.style.visibility = kv > .0005 ? 'visible' : 'hidden'; }
  const py = reduce ? 0 : Math.round(Math.min(y, h * 1.2) * .2);
  if (py !== hpY) { hpY = py; heroIn.style.transform = py ? 'translate3d(0,' + py + 'px,0)' : ''; }
}

/* ---------------- UI კადრი ---------------- */
function uiFrame(now) {
  if (lenis) lenis.raf(now);
  const y = getY();
  headerUpdate(y);
  heroFrame(y);
  rx += (mx - rx) * .18; ry += (my - ry) * .18;
  cur.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
  ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
  return y;
}

/* ================= 3D სცენა ================= */
function buildScene() {
  const THREE = window.THREE;
  if (!THREE) return null;
  const canvas = $('#gl');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch (e) { return null; }
  if (!renderer || !renderer.getContext()) return null;
  const small = innerWidth < 760;
  const DPR = Math.min(window.devicePixelRatio || 1, small ? 1.35 : 1.6);
  renderer.setPixelRatio(DPR);
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.setClearColor(0x17191c, 1);
  const BG = new THREE.Color(0x17191c);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x17191c, .2);
  const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, .01, 300);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ----- ცა და ვარსკვლავები ----- */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { uH: { value: BG }, uZ: { value: new THREE.Color(0x0c0e10) }, uG: { value: new THREE.Color(0x3a3226) } },
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 uH;uniform vec3 uZ;uniform vec3 uG;varying vec3 vD;void main(){float y=max(vD.y,0.);vec3 c=mix(uH,uZ,smoothstep(0.,.5,y))+uG*smoothstep(0.,.07,y)*exp(-y*8.)*.34;gl_FragColor=vec4(c,1.);}'
  }));
  sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
  const STARN = small ? 260 : 520, starPos = new Float32Array(STARN * 3), starA = new Float32Array(STARN);
  for (let i = 0; i < STARN; i++) { const th = Math.random() * Math.PI * 2, el = Math.asin(.06 + Math.random() * .92); starPos.set([Math.cos(th) * Math.cos(el) * 185, Math.sin(el) * 185, Math.sin(th) * Math.cos(el) * 185], i * 3); starA[i] = .25 + Math.random() * .6; }
  const starG = new THREE.BufferGeometry(); starG.setAttribute('position', new THREE.BufferAttribute(starPos, 3)); starG.setAttribute('aA', new THREE.BufferAttribute(starA, 1));
  const starU = { uT: { value: 0 }, uPR: { value: DPR }, uVis: { value: 1 } };
  const stars = new THREE.Points(starG, new THREE.ShaderMaterial({ uniforms: starU, transparent: true, depthWrite: false,
    vertexShader: 'attribute float aA;uniform float uT;uniform float uPR;varying float vA;void main(){vA=aA*(.6+.4*sin(uT*1.6+position.x*.11+position.z*.07));gl_PointSize=2.1*uPR;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float uVis;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.86,.89,.96,smoothstep(.5,.1,d)*vA*uVis);}' }));
  stars.frustumCulled = false; sky.add(stars);

  /* ----- რელიეფი: რეალური გეოგრაფია ----- */
  const K = 10;
  const P = (lon, lat) => [(lon - 43.4) * K, -(lat - 42.0) * K * 1.33];
  const GEO = window.GEO;
  const hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
  const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  const fbm = (x, y) => { let s = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= .5; } return s; };
  const ridged = (x, y) => { let s = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { s += a * (1 - Math.abs(2 * vnoise(x * f, y * f) - 1)); f *= 2.1; a *= .5; } return s; };

  // ბადე: ნიღბები, მანძილის ველები
  const GX0 = -46, GZ0 = -37, GWU = 88, GHU = 62;
  const GW = small ? 640 : 1024, GH = Math.round(GW * GHU / GWU), gs = GW / GWU;
  const tracePath = (g, a, close) => { g.beginPath(); g.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); if (close) g.closePath(); };
  function raster(draw, thr) {
    const cv = document.createElement('canvas'); cv.width = GW; cv.height = GH;
    const g = cv.getContext('2d'); g.setTransform(gs, 0, 0, gs, -GX0 * gs, -GZ0 * gs);
    g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineJoin = 'round'; g.lineCap = 'round';
    draw(g);
    const d = g.getImageData(0, 0, GW, GH).data, m = new Uint8Array(GW * GH);
    for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > thr ? 1 : 0;
    return m;
  }
  const INF = 1e20;
  function edt1d(f, n, d, v, z) {
    let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
    for (let q = 1; q < n; q++) {
      let s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
      while (s <= z[k]) { k--; s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); }
      k++; v[k] = q; z[k] = s; z[k + 1] = INF;
    }
    k = 0;
    for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; const dq = q - v[k]; d[q] = dq * dq + f[v[k]]; }
  }
  function edt(seed) {
    const n = Math.max(GW, GH), f = new Float64Array(n), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1), o = new Float32Array(GW * GH);
    for (let i = 0; i < o.length; i++) o[i] = seed[i] ? 0 : INF;
    for (let x = 0; x < GW; x++) { for (let y = 0; y < GH; y++) f[y] = o[y * GW + x]; edt1d(f, GH, d, v, z); for (let y = 0; y < GH; y++) o[y * GW + x] = d[y]; }
    for (let y = 0; y < GH; y++) { const r = y * GW; for (let x = 0; x < GW; x++) f[x] = o[r + x]; edt1d(f, GW, d, v, z); for (let x = 0; x < GW; x++) o[r + x] = Math.sqrt(d[x]); }
    return o;
  }
  function sdf(m) {
    const inv = new Uint8Array(m.length); for (let i = 0; i < m.length; i++) inv[i] = 1 - m[i];
    const dO = edt(m), dI = edt(inv), o = new Float32Array(m.length);
    for (let i = 0; i < o.length; i++) o[i] = (m[i] ? .5 - dI[i] : dO[i] - .5) / gs;
    return o;
  }
  function blur(m, r) {
    const a = new Float32Array(m.length), b = new Float32Array(m.length), w = 2 * r + 1;
    for (let y = 0; y < GH; y++) { let s = 0; const o = y * GW; for (let x = -r; x <= r; x++) s += m[o + clamp(x, 0, GW - 1)]; for (let x = 0; x < GW; x++) { a[o + x] = s / w; s += m[o + Math.min(GW - 1, x + r + 1)] - m[o + Math.max(0, x - r)]; } }
    for (let x = 0; x < GW; x++) { let s = 0; for (let y = -r; y <= r; y++) s += a[clamp(y, 0, GH - 1) * GW + x]; for (let y = 0; y < GH; y++) { b[y * GW + x] = s / w; s += a[Math.min(GH - 1, y + r + 1) * GW + x] - a[Math.max(0, y - r) * GW + x]; } }
    return b;
  }
  function samp(F, x, z) {
    const fx = clamp((x - GX0) * gs - .5, 0, GW - 1.001), fz = clamp((z - GZ0) * gs - .5, 0, GH - 1.001), ix = fx | 0, iz = fz | 0, tx = fx - ix, tz = fz - iz, i = iz * GW + ix;
    return (F[i] * (1 - tx) + F[i + 1] * tx) * (1 - tz) + (F[i + GW] * (1 - tx) + F[i + GW + 1] * tx) * tz;
  }
  const mLand = raster(g => { GEO.land.forEach(r => { tracePath(g, r, true); g.fill(); }); }, 127);
  const mLake = raster(g => { GEO.lakes.forEach(r => { tracePath(g, r, true); g.fill(); }); }, 127);
  const mGeo = raster(g => { tracePath(g, GEO.geo, true); g.fill(); }, 127);
  const mWater = new Uint8Array(mLand.length); for (let i = 0; i < mLand.length; i++) mWater[i] = mLand[i] && !mLake[i] ? 1 : 0;
  // ზუსტი მანძილი ხაზამდე, მხოლოდ ზოლში R
  function bandDist(list, close, R, signed) {
    const o = new Float32Array(GW * GH).fill(R), rp = Math.ceil(R * gs) + 1;
    for (const a of list) {
      const n = a.length / 2, m = close ? n : n - 1;
      for (let sg = 0; sg < m; sg++) {
        const j = (sg + 1) % n, ax = a[sg * 2], az = a[sg * 2 + 1], bx = a[j * 2], bz = a[j * 2 + 1], dx = bx - ax, dz = bz - az, ll = dx * dx + dz * dz || 1e-9;
        const x0 = Math.max(0, Math.floor((Math.min(ax, bx) - GX0) * gs) - rp), x1 = Math.min(GW - 1, Math.ceil((Math.max(ax, bx) - GX0) * gs) + rp);
        const y0 = Math.max(0, Math.floor((Math.min(az, bz) - GZ0) * gs) - rp), y1 = Math.min(GH - 1, Math.ceil((Math.max(az, bz) - GZ0) * gs) + rp);
        for (let y = y0; y <= y1; y++) {
          const pz = GZ0 + (y + .5) / gs, r = y * GW;
          for (let x = x0; x <= x1; x++) {
            const px = GX0 + (x + .5) / gs, tr = ((px - ax) * dx + (pz - az) * dz) / ll, t = Math.min(1, Math.max(0, tr)), ex = ax + dx * t - px, ez = az + dz * t - pz, d = Math.sqrt(ex * ex + ez * ez);
            if (d < Math.abs(o[r + x])) o[r + x] = signed && !(sg === 0 && tr < 0) && !(sg === m - 1 && tr > 1) && dx * (pz - az) - dz * (px - ax) < 0 ? -d : d;
          }
        }
      }
    }
    return o;
  }
  function inRing(px, pz, a) { let c = false; const n = a.length / 2; for (let i = 0, j = n - 1; i < n; j = i++) { const xi = a[i * 2], zi = a[i * 2 + 1], xj = a[j * 2], zj = a[j * 2 + 1]; if ((zi > pz) !== (zj > pz) && px < (xj - xi) * (pz - zi) / (zj - zi) + xi) c = !c; } return c; }
  const near = 1.8 / gs, cx = i => GX0 + (i % GW + .5) / gs, cz = i => GZ0 + ((i / GW | 0) + .5) / gs;
  const fWater = sdf(mWater);
  { const bc = bandDist(GEO.land.concat(GEO.lakes), true, .3);
    for (let i = 0; i < bc.length; i++) { if (bc[i] >= .3) continue; let wet = mWater[i]; if (bc[i] < near) { const x = cx(i), z = cz(i); wet = GEO.land.some(r => inRing(x, z, r)) && !GEO.lakes.some(r => inRing(x, z, r)) ? 1 : 0; } fWater[i] = wet ? -bc[i] : bc[i]; } }
  const fGeo = bandDist([GEO.geo], true, 1.2);
  for (let i = 0; i < fGeo.length; i++) { const ins = fGeo[i] < near ? inRing(cx(i), cz(i), GEO.geo) : mGeo[i]; if (ins) fGeo[i] = -fGeo[i]; }
  const fRiv = bandDist(GEO.rivers, false, 1.6), sRiv = bandDist(GEO.rivers, false, .6, true), sRoad = bandDist(GEO.roads, false, .6, true);
  const bLand = blur(mLand, Math.round(gs * .3)), bLake = blur(mLake, Math.round(gs * .15));

  // ქედები: [გრძედი, განედი, სიმაღლე, სიგანე]
  const RANGES = [
    [[38.7, 44.45, 1.0, 2.2], [39.5, 44.05, 1.6, 2.3], [40.2, 43.7, 2.0, 2.4], [40.8, 43.5, 2.3, 2.4], [41.5, 43.3, 2.6, 2.5], [42.2, 43.2, 2.9, 2.6], [42.9, 43.07, 3.0, 2.6], [43.5, 42.9, 2.7, 2.5], [44.1, 42.78, 2.5, 2.4], [44.6, 42.7, 2.7, 2.4], [45.1, 42.6, 2.6, 2.4], [45.5, 42.5, 2.5, 2.3], [46.0, 42.2, 2.4, 2.3], [46.6, 41.85, 2.4, 2.3], [47.3, 41.45, 2.6, 2.3], [47.9, 41.2, 2.7, 2.3]],
    [[41.5, 43.5, 1.2, 1.4], [42.4, 43.42, 1.8, 1.4], [43.4, 43.12, 1.6, 1.4], [44.4, 42.86, 1.4, 1.3], [45.2, 42.8, 1.2, 1.3], [46.0, 42.55, 1.0, 1.3]],
    [[40.6, 43.25, 1.2, 1.1], [41.3, 43.08, 1.5, 1.1], [41.9, 42.92, 1.3, 1.0]],
    [[42.0, 42.88, 1.3, 1.1], [42.6, 42.95, 1.7, 1.1], [43.2, 42.9, 1.6, 1.1], [43.6, 42.75, 1.3, 1.0]],
    [[41.9, 42.62, .8, .9], [42.5, 42.63, 1.0, .9], [43.0, 42.58, 1.2, .9], [43.6, 42.55, 1.3, .9]],
    [[43.62, 42.45, 1.0, 1.0], [43.5, 42.2, .85, .9], [43.4, 41.95, .75, .9]],
    [[44.9, 42.02, .7, .9], [45.3, 41.88, .8, .9], [45.8, 41.66, .65, .9]],
    [[41.85, 41.72, .9, 1.0], [42.3, 41.82, 1.4, 1.1], [42.8, 41.88, 1.6, 1.1], [43.2, 41.85, 1.4, 1.0], [43.45, 41.8, 1.1, 1.0]],
    [[41.8, 41.45, 1.2, 1.0], [42.3, 41.4, 1.5, 1.1], [42.6, 41.2, 1.6, 1.1]],
    [[43.45, 41.72, 1.2, 1.0], [43.9, 41.76, 1.4, 1.0], [44.35, 41.72, 1.1, 1.0], [44.7, 41.66, .7, .9]],
    [[43.3, 41.35, 1.3, 2.0], [43.8, 41.25, 1.4, 2.0], [44.2, 41.1, 1.3, 1.8]],
    [[43.68, 41.6, .5, .6], [43.65, 41.3, .7, .6], [43.72, 41.0, .6, .6]],
    [[44.0, 40.95, 1.4, 1.4], [44.6, 40.88, 1.6, 1.4], [45.2, 40.9, 1.5, 1.4], [45.8, 40.75, 1.4, 1.4], [46.4, 40.5, 1.4, 1.3]],
    [[40.2, 40.6, 1.4, 1.6], [41.0, 40.8, 2.0, 1.4], [41.6, 40.95, 1.8, 1.4], [42.2, 41.05, 1.7, 1.4], [42.8, 40.8, 1.8, 1.6]],
    [[42.0, 40.3, 1.6, 2.5], [43.0, 40.3, 1.6, 2.5], [44.0, 40.2, 1.7, 2.4]]
  ].map(L => L.map(p => { const q = P(p[0], p[1]); return [q[0], q[1], p[2], p[3]]; }));
  const PEAKS = [[44.518, 42.697, 5054], [42.666, 43.125, 4710], [42.98, 43.03, 4858], [43.62, 41.43, 3301]].map(p => { const q = P(p[0], p[1]); return [q[0], q[1], p[2]]; }).concat(GEO.peaks);
  function uplift(x, z) {
    let h = 0;
    for (const L of RANGES) {
      let best = 1e9, amp = 0, wid = 1;
      for (let i = 0; i < L.length - 1; i++) {
        const a = L[i], b = L[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], k = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)), ex = a[0] + dx * k - x, ez = a[1] + dz * k - z, d = ex * ex + ez * ez;
        if (d < best) { best = d; amp = a[2] + (b[2] - a[2]) * k; wid = a[3] + (b[3] - a[3]) * k; }
      }
      h += amp * Math.exp(-best / (wid * wid));
    }
    return h;
  }
  // ეროზიული ხმაური (წარმოებულებით)
  let nD0 = 0, nD1 = 0, nD2 = 0;
  function noised(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10), uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10), dux = 30 * fx * fx * (fx * (fx - 2) + 1), duy = 30 * fy * fy * (fy * (fy - 2) + 1);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1), k1 = b - a, k2 = c - a, k4 = a - b - c + d;
    nD0 = a + k1 * ux + k2 * uy + k4 * ux * uy; nD1 = dux * (k1 + k4 * uy); nD2 = duy * (k2 + k4 * ux);
  }
  function eroded(x, y) {
    let a = 0, b = .5, dx = 0, dy = 0, px = x, py = y;
    for (let i = 0; i < 6; i++) { noised(px, py); dx += nD1; dy += nD2; a += b * nD0 / (1 + dx * dx + dy * dy); b *= .5; const qx = 1.6 * px - 1.2 * py, qy = 1.2 * px + 1.6 * py; px = qx; py = qy; }
    return a;
  }
  const UW = small ? 160 : 230, UH = Math.round(UW * GHU / GWU), Ug = new Float32Array(UW * UH);
  for (let y = 0; y < UH; y++) for (let x = 0; x < UW; x++) Ug[y * UW + x] = uplift(GX0 + x * GWU / (UW - 1), GZ0 + y * GHU / (UH - 1));
  function Uat(x, z) {
    const fx = clamp((x - GX0) / GWU * (UW - 1), 0, UW - 1.001), fz = clamp((z - GZ0) / GHU * (UH - 1), 0, UH - 1.001), ix = fx | 0, iz = fz | 0, tx = fx - ix, tz = fz - iz, i = iz * UW + ix;
    return (Ug[i] * (1 - tx) + Ug[i + 1] * tx) * (1 - tz) + (Ug[i + UW] * (1 - tx) + Ug[i + UW + 1] * tx) * tz;
  }
  function rawH(x, z) {
    const lf = samp(bLand, x, z);
    if (lf < .5) return -.3;
    const U = Uat(x, z) * .8;
    let pk = 0; for (const p of PEAKS) { const d2 = (x - p[0]) * (x - p[0]) + (z - p[1]) * (z - p[1]); if (d2 < 9) pk += p[2] / 1250 * .3 * Math.exp(-d2 / .5); }
    const er = eroded(x * .42 + 11.3, z * .42 + 5.9), rg = ridged(x * .19 + 3.1, z * .19 + 1.7);
    let h = .08 + .1 * fbm(x * .35, z * .35) + U * (.22 + .62 * rg + .95 * er) + pk;
    const rv = samp(fRiv, x, z);
    h *= 1 - .5 * Math.exp(-rv * rv / .3) * smooth(clamp(U / .9));
    h = h * (1 - .55 * Math.exp(-rv * rv / .02) * (1 - smooth(clamp(U / 1.2))));
    const lk = samp(bLake, x, z); if (lk > 0) h += (U * .85 + .1 - h) * smooth(clamp(lk * 1.6));
    const dsb = Math.hypot(x + 15.69, z - 4.3); if (dsb < 4.2) h *= .22 + .78 * smooth(clamp((dsb - 1.6) / 2.6));
    return h * smooth(clamp((lf - .5) / .5));
  }
  const TBI = P(44.79, 41.72);
  const SA = { x: TBI[0], z: TBI[1] }; SA.h = rawH(SA.x, SA.z);
  const SB = { x: -15.69, z: 4.3 }; SB.h = Math.max(.12, rawH(SB.x, SB.z));
  const SITES = [SA, SB];
  function H(x, z) {
    let h = rawH(x, z);
    for (const s of SITES) { const d = Math.hypot(x - s.x, z - s.z); if (d < 2.4) h += (s.h - h) * smooth(clamp((2.4 - d) / 1.1)); }
    return h;
  }

  const TW = 88, TD = 62, SX = small ? 260 : 420, SZ = small ? 184 : 296;
  const tg = new THREE.PlaneGeometry(TW, TD, SX, SZ); tg.rotateX(-Math.PI / 2); tg.translate(-2, 0, -6);
  const tp = tg.attributes.position;
  for (let i = 0; i < tp.count; i++) tp.setY(i, H(tp.getX(i), tp.getZ(i)));
  tg.computeVertexNormals();
  // რუკის ტექსტურა: R საზღვარი, G სანაპირო, B მდინარეები, A გზები
  const gtx = new Uint8Array(GW * GH * 4);
  for (let i = 0; i < GW * GH; i++) {
    gtx[i * 4] = Math.round(clamp(.5 + fGeo[i] / 2.4) * 255);
    gtx[i * 4 + 1] = Math.round(clamp(.5 + fWater[i] / 8) * 255);
    gtx[i * 4 + 2] = Math.round(clamp(.5 + sRiv[i] / 1.2) * 255);
    gtx[i * 4 + 3] = Math.round(clamp(.5 + sRoad[i] / 1.2) * 255);
  }
  const geoTex = new THREE.DataTexture(gtx, GW, GH, THREE.RGBAFormat);
  geoTex.magFilter = THREE.LinearFilter;
  if (renderer.capabilities.isWebGL2) { geoTex.minFilter = THREE.LinearMipmapLinearFilter; geoTex.generateMipmaps = true; } else { geoTex.minFilter = THREE.LinearFilter; geoTex.generateMipmaps = false; }
  geoTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 1);
  geoTex.needsUpdate = true;
  const terrainU = { uHead: { value: V(SA.x, 0, SA.z) }, uHeadOn: { value: 0 }, uReveal: { value: 0 }, uOrigin: { value: new THREE.Vector2(SA.x, SA.z) }, uTime: { value: 0 }, uFogD: { value: .2 }, uFog: { value: BG }, uGeo: { value: geoTex }, uBox: { value: new THREE.Vector4(GX0, GZ0, 1 / GWU, 1 / GHU) }, uMap: { value: 0 } };
  const terrain = new THREE.Mesh(tg, new THREE.ShaderMaterial({
    uniforms: terrainU, extensions: { derivatives: true },
    vertexShader: 'varying float vH;varying vec3 vW;varying float vD;varying vec3 vN;void main(){vH=position.y;vN=normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 mv=viewMatrix*w;vD=-mv.z;gl_Position=projectionMatrix*mv;}',
    fragmentShader: [
      'uniform vec3 uHead;uniform float uHeadOn;uniform float uReveal;uniform vec2 uOrigin;uniform float uTime;uniform float uFogD;uniform vec3 uFog;uniform sampler2D uGeo;uniform vec4 uBox;uniform float uMap;',
      'varying float vH;varying vec3 vW;varying float vD;varying vec3 vN;',
      'float iso(float v){float w=fwidth(v);float f=fract(v);return 1.-smoothstep(0.,w*1.2,min(f,1.-f));}',
      'float ln(float d,float a,float b){return 1.-smoothstep(a,b,abs(d)/max(fwidth(d),1e-5));}',
      'void main(){',
      ' vec4 T=texture2D(uGeo,(vW.xz-uBox.xy)*uBox.zw);',
      ' float dB=(T.r-.5)*2.4,dL=(T.g-.5)*8.,dR=(T.b-.5)*1.2,dW=(T.a-.5)*1.2;',
      ' float inG=mix(1.,smoothstep(.03,-.03,dB),uMap),land=smoothstep(.012,-.012,dL);',
      ' vec3 N=normalize(vN);vec3 Ld=normalize(vec3(-.72,.46,-.52));float hill=clamp(dot(N,Ld),0.,1.);float slope=1.-N.y;',
      ' float h=vH;',
      ' vec3 base=mix(vec3(.118,.126,.137),vec3(.158,.166,.178),smoothstep(.05,1.2,h));',
      ' base=mix(base,vec3(.205,.214,.23),smoothstep(1.2,2.6,h));',
      ' base=mix(base,vec3(.12,.128,.142),smoothstep(.35,.75,slope)*.55);',
      ' float snow=smoothstep(2.55,3.3,h+.25*hill)*(1.-smoothstep(.55,.85,slope));',
      ' base=mix(base,vec3(.6,.63,.68),snow);',
      ' vec3 cG=base*(.24+1.18*hill)+vec3(.012,.015,.02);',
      ' vec3 cO=(base*.62+vec3(.01))*(.3+.9*hill);',
      ' vec3 col=mix(cO,cG,inG);',
      ' col*=1.-.32*exp(-max(dB,0.)*2.2)*step(0.,dB)*uMap;',
      ' float cf=1.-smoothstep(.4,.8,slope);',
      ' float minor=iso(h*5.),major=iso(h);',
      ' col+=vec3(.72,.76,.8)*(minor*.04+major*.1)*mix(.25,1.,inG)*land*cf*(.35+.65*uMap);',
      ' float hd=distance(vW.xz,uHead.xz);float glow=exp(-hd*hd/5.)*uHeadOn;',
      ' col+=vec3(1.,.93,0.)*glow*(.03+(minor*.3+major*.7)*.45)*land;',
      ' col=mix(col,vec3(.27,.5,.68),ln(dR,.5,1.35)*land*mix(.28,.75,inG)*uMap);',
      ' col=mix(col,vec3(.5,.52,.55),ln(dW,.3,1.05)*land*mix(.08,.34,inG)*uMap);',
      ' vec3 sea=vec3(.036,.047,.058)+vec3(.06,.08,.1)*exp(-max(dL,0.)*1.6);',
      ' sea+=vec3(.14,.17,.2)*iso(dL*1.6)*smoothstep(4.,.25,dL)*.5;',
      ' float sh=smoothstep(.97,1.,sin(vW.z*3.2+uTime*.5+sin(vW.x*.9+uTime*.2)*.6));sea+=vec3(.2,.24,.28)*sh*.1*smoothstep(.3,1.5,dL);',
      ' col=mix(sea,col,land);',
      ' col+=vec3(.5,.56,.62)*ln(dL,.5,1.3)*.3*(1.-inG)*uMap;',
      ' float lon=vW.x*.1+43.4,lat=42.-vW.z/13.3;col+=vec3(.55,.6,.66)*max(iso(lon),iso(lat))*.045*uMap;',
      ' col+=(vec3(1.,.93,0.)*exp(-max(dB,0.)*3.5)*step(0.,dB)*.09+vec3(.85,.88,.92)*exp(min(dB,0.)*3.)*(1.-step(0.,dB))*.035)*uMap;',
      ' col=mix(col,vec3(.97,.96,.91),ln(dB,.65,1.55)*.92*uMap);',
      ' float d=distance(vW.xz,uOrigin);float r=uReveal*80.;',
      ' float m=smoothstep(r,r-8.,d);float ring=exp(-pow((d-r)/1.4,2.))*(1.-smoothstep(.85,1.,uReveal))*smoothstep(.05,.1,uReveal);',
      ' col=mix(vec3(.078,.086,.094),col,m)+vec3(1.,.93,0.)*ring*.35;',
      ' float e=smoothstep(-37.,-27.,vW.z)*smoothstep(25.,17.,vW.z)*smoothstep(-46.,-36.,vW.x)*smoothstep(42.,32.,vW.x);col=mix(uFog,col,e);',
      ' float f=1.-exp(-pow(uFogD*vD,2.));col=mix(col,uFog,clamp(f,0.,1.));',
      ' gl_FragColor=vec4(col,1.);}'
    ].join('\n')
  }));
  scene.add(terrain);

  /* ----- გზები ----- */
  function lutFrom(pts2, lift) { const L = new Float32Array(pts2.length * 3); pts2.forEach((p, i) => { L[i * 3] = p.x; L[i * 3 + 1] = H(p.x, p.y) + lift; L[i * 3 + 2] = p.y; }); return L; }
  function lutAt(L, k, out) { const n = L.length / 3 - 1, f = clamp(k) * n, i = Math.floor(f), w = f - i, j = Math.min(i + 1, n); out.set(L[i * 3] + (L[j * 3] - L[i * 3]) * w, L[i * 3 + 1] + (L[j * 3 + 1] - L[i * 3 + 1]) * w, L[i * 3 + 2] + (L[j * 3 + 2] - L[i * 3 + 2]) * w); return out; }
  const lutVecs = L => { const a = []; for (let i = 0; i < L.length; i += 3) a.push(V(L[i], L[i + 1], L[i + 2])); return a; };
  const v2s = a => { const o = []; for (let i = 0; i < a.length; i += 2) o.push(new THREE.Vector2(a[i], a[i + 1])); return o; };
  function chaikin(p, it) { for (let k = 0; k < it; k++) { const o = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; o.push(a.clone().lerp(b, .25), a.clone().lerp(b, .75)); } o.push(p[p.length - 1]); p = o; } return p; }
  function resample(p, n) {
    const cum = [0]; for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + p[i].distanceTo(p[i - 1]));
    const T = cum[cum.length - 1], o = []; let j = 0;
    for (let i = 0; i < n; i++) { const s = T * i / (n - 1); while (j < p.length - 2 && cum[j + 1] < s) j++; const w = (s - cum[j]) / Math.max(1e-6, cum[j + 1] - cum[j]); o.push(p[j].clone().lerp(p[j + 1], clamp(w))); }
    return o;
  }
  const C = {}; CITIES.forEach(c => { C[c[0]] = P(c[3], c[4]); });
  const routeKeys = ['tbilisi', 'mtskheta', 'gori', 'khashuri', 'zestaponi', 'kutaisi', 'samtredia', 'kobuleti', 'batumi'];
  const RN = 1400;
  const routeRaw = [new THREE.Vector2(SA.x, SA.z)].concat(v2s(GEO.route)).concat([new THREE.Vector2(SB.x, SB.z)]);
  const routeL = lutFrom(resample(chaikin(routeRaw, 3), RN), .1);
  const tCity = {};
  routeKeys.forEach(k => { let best = 0, bd = 1e9; for (let i = 0; i < RN; i++) { const d = Math.hypot(routeL[i * 3] - C[k][0], routeL[i * 3 + 2] - C[k][1]); if (d < bd) { bd = d; best = i; } } tCity[k] = best / (RN - 1); });
  tCity.tbilisi = 0;
  const sCity = k => .18 + .62 * tCity[k];
  buildAnchors(sCity);

  const TS = 1300, TRS = 6;
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lutVecs(routeL)), TS, .03, TRS, false), new THREE.MeshBasicMaterial({ color: 0xffee00, fog: false, transparent: true }));
  tube.geometry.setDrawRange(0, 0); scene.add(tube);
  const mapLines = [];
  const ghostM = new THREE.LineDashedMaterial({ color: 0xc9c27a, dashSize: .28, gapSize: .2, transparent: true, opacity: .6 }); ghostM.userData.base = .6; mapLines.push(ghostM);
  const ghost = new THREE.Line(new THREE.BufferGeometry().setFromPoints(lutVecs(routeL)), ghostM); ghost.computeLineDistances(); scene.add(ghost);
  const nbM = new THREE.LineDashedMaterial({ color: 0x6d737b, dashSize: .32, gapSize: .22, transparent: true, opacity: .55 }); nbM.userData.base = .55; mapLines.push(nbM);
  GEO.nb.forEach(a => { const pts = resample(v2s(a), Math.max(8, Math.round(a.length * 1.5))).map(p => V(p.x, H(p.x, p.y) + .04, p.y)); const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), nbM); l.computeLineDistances(); scene.add(l); });
  // მოძრავი შუქებისთვის: გრძელი გზები საქართველოში
  const inGeo = (x, z) => samp(fGeo, x, z) < 0;
  const roads = GEO.roads.map(a => { const p = v2s(a); let len = 0; for (let i = 1; i < p.length; i++) len += p[i].distanceTo(p[i - 1]); return { p, len, ins: inGeo(p[0].x, p[0].y) && inGeo(p[p.length - 1].x, p[p.length - 1].y) }; })
    .filter(r => r.ins && r.len > 2.2).sort((a, b) => b.len - a.len).slice(0, small ? 10 : 18).map(r => lutFrom(resample(r.p, Math.max(40, Math.round(r.len * 14))), .05));

  /* ----- სინათლის ზოლები რუკაზე ----- */
  const TRAIL = 8, parts = [];
  for (let i = 0; i < (small ? 60 : 110); i++) parts.push({ L: routeL, t: Math.random(), v: (.006 + Math.random() * .008) * (Math.random() < .5 ? 1 : -1), main: 1 });
  roads.forEach(L => { for (let i = 0; i < (small ? 4 : 7); i++) parts.push({ L, t: Math.random(), v: (.02 + Math.random() * .03) * (Math.random() < .5 ? 1 : -1), main: 0 }); });
  const NP = parts.length * TRAIL;
  const pPos = new Float32Array(NP * 3), pA = new Float32Array(NP), pS = new Float32Array(NP), pC = new Float32Array(NP * 3);
  parts.forEach((p, i) => { for (let j = 0; j < TRAIL; j++) { const k = i * TRAIL + j; pA[k] = (1 - j / TRAIL) * (p.main ? .9 : .55); pS[k] = (p.main ? 2.2 : 1.5) * (1 - j / TRAIL * .6); pC.set(p.main ? (p.v > 0 ? [1, .93, .2] : [1, .98, .85]) : (p.v > 0 ? [.95, .95, .9] : [1, .45, .3]), k * 3); } });
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pg.setAttribute('aA', new THREE.BufferAttribute(pA, 1));
  pg.setAttribute('aS', new THREE.BufferAttribute(pS, 1));
  pg.setAttribute('aC', new THREE.BufferAttribute(pC, 3));
  const PTS_VS = 'attribute float aA;attribute float aS;attribute vec3 aC;uniform float uPR;uniform float uK;uniform float uMax;varying float vA;varying vec3 vC;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(aS*uPR*(uK/-mv.z),uMax);vA=aA;vC=aC;gl_Position=projectionMatrix*mv;}';
  const PTS_FS = 'uniform float uVis;varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vC,a*a*vA*uVis);}';
  const pU = { uPR: { value: DPR }, uVis: { value: 0 }, uK: { value: 26 }, uMax: { value: 24 } };
  const points = new THREE.Points(pg, new THREE.ShaderMaterial({ uniforms: pU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: PTS_VS, fragmentShader: PTS_FS }));
  points.frustumCulled = false; scene.add(points);
  const tv = V(0, 0, 0);
  function updateParts(dt) {
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]; p.t = (p.t + p.v * dt + 1) % 1;
      const len = p.main ? .0028 : .012;
      for (let j = 0; j < TRAIL; j++) { const k = (p.t - Math.sign(p.v) * j * len + 1) % 1; lutAt(p.L, k, tv); const o = (i * TRAIL + j) * 3; pPos[o] = tv.x; pPos[o + 1] = tv.y + .03; pPos[o + 2] = tv.z; }
    }
    pg.attributes.position.needsUpdate = true;
  }

  /* ----- ქალაქები ----- */
  const VS_UV = 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const beamMat = () => new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Color(0xffee00) }, uO: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: VS_UV, fragmentShader: 'uniform vec3 uC;uniform float uO;varying vec2 vU;void main(){gl_FragColor=vec4(uC,pow(1.-vU.y,1.8)*uO);}' });
  const beamG = new THREE.CylinderGeometry(.016, .016, 1, 8, 1, true); beamG.translate(0, .5, 0);
  const ringG = new THREE.RingGeometry(.14, .17, 48); ringG.rotateX(-Math.PI / 2);
  const coreR = new THREE.SphereGeometry(.075, 16, 12), coreO = new THREE.SphereGeometry(.05, 12, 8);
  const grey = new THREE.Color(0x8b9097), yel = new THREE.Color(0xffee00);
  const labelsEl = $('#labels');
  const nodes = CITIES.map(c => {
    const key = c[0], onR = routeKeys.includes(key), x = C[key][0], z = C[key][1], y = H(x, z) + .1;
    const core = new THREE.Mesh(onR ? coreR : coreO, new THREE.MeshBasicMaterial({ color: 0x6b7078, fog: false }));
    core.position.set(x, y, z); if (key === 'tbilisi') core.visible = false; scene.add(core);
    const bm = beamMat(), beam = new THREE.Mesh(beamG, bm); beam.position.set(x, y, z); beam.scale.y = onR ? 2.4 : 1; scene.add(beam);
    const rings = [0, .5].map(ph => { const m = new THREE.Mesh(ringG, new THREE.MeshBasicMaterial({ color: onR ? 0xffee00 : 0x8b9097, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.position.set(x, y - .05, z); scene.add(m); return { m, ph }; });
    const lb = document.createElement('div'); lb.className = 'lb' + (onR ? ' main' : ''); lb.textContent = cityName(key); labelsEl.appendChild(lb);
    return { key, onR, t: onR ? tCity[key] : -1, core, bm, rings, lb, pos: V(x, y, z), lit: 0 };
  });
  // ქვეყნები და რეგიონები რუკაზე
  const REG = [['ru', 'რუსეთი', 'Russia', 44.3, 43.78], ['tr', 'თურქეთი', 'Türkiye', 42.25, 40.72], ['am', 'სომხეთი', 'Armenia', 44.75, 40.7], ['az', 'აზერბაიჯანი', 'Azerbaijan', 46.45, 41.08], ['bs', 'შავი ზღვა', 'Black Sea', 40.25, 42.3], ['gc', 'დიდი კავკასიონი', 'Greater Caucasus', 43.95, 42.93]];
  const regions = REG.map(r => {
    const q = P(r[3], r[4]), y = r[0] === 'bs' ? -.25 : H(q[0], q[1]) + .35;
    const lb = document.createElement('div'); lb.className = 'lb rg' + (r[0] === 'bs' ? ' sea' : r[0] === 'gc' ? ' mt' : ''); lb.textContent = lang === 'en' ? r[2] : r[1]; labelsEl.appendChild(lb);
    return { r, lb, pos: V(q[0], y, q[1]) };
  });
  const head = new THREE.Mesh(new THREE.SphereGeometry(.09, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }));
  scene.add(head);
  const headLight = new THREE.PointLight(0xffee00, 0, 3); scene.add(headLight);

  /* ----- ტექსტურები ----- */
  const pathMark = new Path2D($('#pm').getAttribute('d'));
  const pathWord = new Path2D($('#pw').getAttribute('d'));
  const logoGrad = g => { const gr = g.createLinearGradient(0, 0, 600, 116); gr.addColorStop(0, '#FAEC0C'); gr.addColorStop(.35, '#F4E40E'); gr.addColorStop(.6, '#E8D61A'); gr.addColorStop(.88, '#EBDA18'); gr.addColorStop(1, '#FAEC0C'); return gr; };
  function drawLogo(g, x, y, h, full, color) { const s = h / 116; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = color || logoGrad(g); g.fill(pathMark, 'evenodd'); if (full) g.fill(pathWord, 'evenodd'); g.restore(); }
  const maxAniso = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 1;
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const tx = new THREE.CanvasTexture(c); tx.anisotropy = Math.min(8, maxAniso);
    tx.userData.draw = () => { const g = c.getContext('2d'); g.clearRect(0, 0, w, h); draw(g, w, h); tx.needsUpdate = true; };
    tx.userData.draw();
    return tx;
  }
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const speckle = (g, w, h, n) => { for (let i = 0; i < n; i++) { g.fillStyle = Math.random() > .5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.09)'; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } };
  const FONT = '"Google Sans", system-ui, sans-serif', CODE = '"Google Sans Code", ui-monospace, monospace';
  const TX = {};
  TX.fascia = canvasTex(2048, 154, (g, w, h) => { g.fillStyle = '#141617'; g.fillRect(0, 0, w, h); const lh = 104; drawLogo(g, (w - 600 * lh / 116) / 2, (h - lh) / 2, lh, true); });
  TX.mark = canvasTex(256, 220, (g, w, h) => { g.fillStyle = '#141617'; g.fillRect(0, 0, w, h); drawLogo(g, (w - 150) / 2, (h - 150) / 2, 150, false); });
  TX.plate = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#0f1112'; g.fillRect(0, 0, w, h); g.fillStyle = '#1c1e21'; rr(g, 16, 16, w - 32, h - 32, 26); g.fill(); drawLogo(g, (w - 140) / 2, (h - 140) / 2, 140, false); });
  TX.screen = canvasTex(256, 150, (g, w, h) => { g.fillStyle = '#0a0f10'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8f07c'; g.font = '600 78px ' + CODE; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(FUELS[0].s, w / 2, 62); g.fillStyle = '#7f8b84'; g.font = '500 22px ' + CODE; g.fillText('RON 98 · ₾', w / 2, 122); });
  TX.glass = canvasTex(1536, 248, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff0cc'); gr.addColorStop(.55, '#efd296'); gr.addColorStop(1, '#d4b073'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.9)'; for (let x = 40; x < w; x += 150) g.fillRect(x, 12, 90, 7);
    for (let x = 34; x < w - 120; x += 205) { if (x > w / 2 - 210 && x < w / 2 + 110) continue; g.fillStyle = 'rgba(78,60,36,.5)'; g.fillRect(x, 112, 150, 136); g.fillStyle = 'rgba(130,100,60,.55)'; for (let r = 0; r < 4; r++) g.fillRect(x + 6, 122 + r * 30, 138, 5); }
    g.fillStyle = 'rgba(255,250,235,.4)'; g.fillRect(w / 2 - 110, 44, 220, h - 44);
    g.fillStyle = '#15171a'; for (let i = 0; i <= 12; i++) g.fillRect(i * w / 12 - 4, 0, 8, h); g.fillRect(0, 0, w, 8); g.fillRect(0, h - 10, w, 10); g.fillRect(w / 2 - 114, 38, 228, 6);
  });
  TX.shop = canvasTex(1024, 102, (g, w, h) => { g.fillStyle = '#141617'; g.fillRect(0, 0, w, h); drawLogo(g, 40, 16, 70, false); g.fillStyle = '#FFEE00'; g.font = '700 46px ' + FONT; g.textBaseline = 'middle'; g.fillText('CONNECT SHOP & AUTO SPA', 136, 54); });
  TX.spa = canvasTex(1024, 72, (g, w, h) => { g.fillStyle = '#141617'; g.fillRect(0, 0, w, h); drawLogo(g, 300, 10, 52, false); g.fillStyle = '#e2f3ff'; g.font = '700 46px ' + FONT; g.textBaseline = 'middle'; g.fillText('AUTO SPA', 380, 38); });
  const pySel = { i: 0, m: 's' };
  TX.pylon = canvasTex(256, 1102, (g, w, h) => {
    g.fillStyle = '#141617'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#FFEE00'; g.fillRect(0, 0, w, 300);
    drawLogo(g, (w - 140) / 2, 34, 140, false, '#141617');
    g.save(); const s = 38 / 116, ww = 487 * s; g.translate((w - ww) / 2 - 113 * s, 214); g.scale(s, s); g.fillStyle = '#141617'; g.fill(pathWord, 'evenodd'); g.restore();
    FUELS.forEach((f, i) => {
      const y = 360 + i * 146;
      const on = i === pySel.i;
      g.fillStyle = on ? '#33331c' : '#212326'; rr(g, 14, y - 62, w - 28, 120, 10); g.fill();
      if (on) { g.fillStyle = '#FFEE00'; rr(g, 14, y - 62, 8, 120, 4); g.fill(); }
      g.fillStyle = on ? '#FFEE00' : '#A9ADB4'; g.font = '600 30px ' + CODE; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(f.sh, 32, y - 2);
      g.fillStyle = on ? '#FFEE00' : '#F2F3F5'; g.font = '600 56px ' + CODE; g.textAlign = 'right'; g.fillText(f[pySel.m], w - 28, y - 2);
    });
  });
  TX.pad = canvasTex(1024, 683, (g, w, h) => {
    g.fillStyle = '#2a2c2f'; g.fillRect(0, 0, w, h); speckle(g, w, h, 9000);
    const m = w / 72, X = x => (x + 36) * m, Z = z => (z + 26) * m;
    g.strokeStyle = 'rgba(240,240,240,.5)'; g.lineWidth = 3;
    for (let x = -6; x <= 14; x += 3) { g.beginPath(); g.moveTo(X(x), Z(-11.6)); g.lineTo(X(x), Z(-6.8)); g.stroke(); }
    g.fillStyle = 'rgba(240,240,240,.45)'; for (let i = 0; i < 5; i++) g.fillRect(X(2.2), Z(-6.2 + i * 1.0), X(5.8) - X(2.2), m * .5);
    g.strokeStyle = 'rgba(255,238,0,.45)'; g.lineWidth = 4; [-1.5, 5.5].forEach(z => g.strokeRect(X(-7.2), Z(z - 1.6), X(7.2) - X(-7.2), Z(z + 1.6) - Z(z - 1.6)));
    g.strokeStyle = 'rgba(240,240,240,.35)'; g.lineWidth = 3; g.setLineDash([m * 2, m * 2]); g.beginPath(); g.moveTo(X(-30), Z(2)); g.lineTo(X(30), Z(2)); g.stroke(); g.setLineDash([]);
    g.fillStyle = 'rgba(255,238,0,.55)'; g.fillRect(0, Z(21.6), w, m * .25);
    const arrow = (x, z, d) => { g.save(); g.translate(X(x), Z(z)); g.scale(d, 1); g.fillStyle = 'rgba(240,240,240,.5)'; g.beginPath(); g.moveTo(-3 * m, -.3 * m); g.lineTo(1 * m, -.3 * m); g.lineTo(1 * m, -1 * m); g.lineTo(3 * m, 0); g.lineTo(1 * m, 1 * m); g.lineTo(1 * m, .3 * m); g.lineTo(-3 * m, .3 * m); g.closePath(); g.fill(); g.restore(); };
    arrow(-24, 15, 1); arrow(24, 15, 1); arrow(-24, -4, -1);
  });
  TX.padA = canvasTex(512, 342, (g, w, h) => { const im = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = Math.min(x, w - 1 - x) / (w * .1), dy = Math.min(y, h - 1 - y) / (h * .12); const v = clamp(Math.min(dx, 1) * Math.min(dy, 1)); const s = v * v * (3 - 2 * v) * 255, o = (y * w + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = s; im.data[o + 3] = 255; } g.putImageData(im, 0, 0); });
  TX.road = canvasTex(2048, 122, (g, w, h) => { g.fillStyle = '#1e2022'; g.fillRect(0, 0, w, h); speckle(g, w, h, 7000); const m = w / 220; g.fillStyle = 'rgba(235,235,235,.5)'; g.fillRect(0, h * .07, w, 3); g.fillRect(0, h * .93 - 3, w, 3); for (let x = 0; x < w; x += 9 * m) g.fillRect(x, h / 2 - 2, 3.5 * m, 4); });
  TX.roadA = canvasTex(512, 8, (g, w, h) => { for (let x = 0; x < w; x++) { const d = Math.abs(x / (w - 1) - .5) * 2; const s = 1 - smooth(clamp((d - .5) / .38)); g.fillStyle = 'rgb(' + [s * 255, s * 255, s * 255].map(Math.round).join(',') + ')'; g.fillRect(x, 0, 1, h); } });
  const radialTex = (r, gcol, b) => canvasTex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(' + r + ',' + gcol + ',' + b + ',.9)'); gr.addColorStop(.5, 'rgba(' + r + ',' + gcol + ',' + b + ',.25)'); gr.addColorStop(1, 'rgba(' + r + ',' + gcol + ',' + b + ',0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  TX.pool = radialTex(255, 244, 214); TX.cool = radialTex(170, 215, 255);
  TX.beam = canvasTex(256, 128, (g, w, h) => { g.save(); g.translate(0, h / 2); g.scale(1, .45); const gr = g.createRadialGradient(0, 0, 0, 0, 0, w); gr.addColorStop(0, 'rgba(255,246,225,1)'); gr.addColorStop(.3, 'rgba(255,240,210,.4)'); gr.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = gr; g.fillRect(0, -h / .45, w, 2 * h / .45); g.restore(); });
  TX.reflA = canvasTex(256, 140, (g, w, h) => { const im = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = Math.min(x, w - 1 - x) / (w * .16), dy = Math.min(y, h - 1 - y) / (h * .2); const v = clamp(Math.min(dx, 1) * Math.min(dy, 1)); const s = v * v * (3 - 2 * v) * 255, o = (y * w + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = s; im.data[o + 3] = 255; } g.putImageData(im, 0, 0); });
  const redrawText = () => { ['fascia', 'mark', 'plate', 'screen', 'shop', 'spa', 'pylon'].forEach(k => TX[k].userData.draw()); };

  /* ----- მასალები ----- */
  let envTex = null;
  try { if (THREE.RoomEnvironment) { const pm = new THREE.PMREMGenerator(renderer); envTex = pm.fromScene(new THREE.RoomEnvironment(), .04).texture; pm.dispose(); } } catch (e) { envTex = null; }
  const std = (c, m, r, ei, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, metalness: m, roughness: r, envMap: envTex, envMapIntensity: ei }, o || {}));
  const M = {
    canopy: std(0x1c1e21, .7, .42, .12), metal: std(0x2b2e32, .6, .4, .14), concrete: std(0x33363a, 0, .88, .05),
    disp: std(0x17191b, .55, .34, .22), body: std(0x1e2023, .25, .62, .18), yellow: std(0xe8d40f, .1, .45, .15), rubber: std(0x0c0d0e, 0, .6, .08)
  };
  const RB = (w, h, d, r, seg) => (THREE.RoundedBoxGeometry ? new THREE.RoundedBoxGeometry(w, h, d, seg || 2, r) : new THREE.BoxGeometry(w, h, d));
  const FS_LED = 'uniform float uP;uniform float uT;uniform vec3 uC;varying vec2 vU;float h(float n){return fract(sin(n)*43758.5453);}void main(){float d=abs(vU.x-.5)*2.;float on=1.-smoothstep(uP-.03,uP,d);float edge=smoothstep(uP-.12,uP,d)*on;float fl=uP<.999?(.8+.2*step(.4,h(floor(uT*30.)))):1.;vec3 c=mix(uC*.06,uC*1.1,on*fl)+vec3(1.)*edge*.35;gl_FragColor=vec4(c,1.);}';
  const FS_CONE = 'uniform float uO;varying vec2 vU;void main(){gl_FragColor=vec4(1.,.96,.84,pow(vU.y,2.4)*uO);}';
  const SS = .028;

  /* ----- სადგური ----- */
  const VS_MIST = 'varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
  const FS_MIST = 'uniform float uT;uniform float uO;uniform float uK;uniform float uS;varying vec2 vU;varying vec3 vW;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}void main(){vec2 p=vU*vec2(6.,4.8)+uS;float n=fb(p+vec2(uT*.025,uT*.012));n=smoothstep(.36,.82,n);float r=length((vU-.5)*vec2(1.,1.25))*2.;float e=1.-smoothstep(.42,1.,r);float w=exp(-pow(length((vU-.5)*vec2(1.,1.2))*3.4,2.));vec3 c=mix(vec3(.44,.48,.54),vec3(1.,.9,.7),w*.55*uK);float af=smoothstep(.03,.24,abs(normalize(cameraPosition-vW).y));gl_FragColor=vec4(c,n*e*uO*af);}';
  const WET = {
    uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uMask: { value: null }, uStr: { value: .5 } },
    vertexShader: 'uniform mat4 textureMatrix;varying vec4 vUv;varying vec2 vUv0;varying vec3 vW;varying vec3 vN;void main(){vUv0=uv;vUv=textureMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;vN=normalize((modelMatrix*vec4(0.,0.,1.,0.)).xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 color;uniform sampler2D tDiffuse;uniform sampler2D uMask;uniform float uStr;varying vec4 vUv;varying vec2 vUv0;varying vec3 vW;varying vec3 vN;float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}void main(){vec3 acc=vec3(0.);float tot=0.;float jx=(hs(gl_FragCoord.xy)-.5)*.006;for(int i=-4;i<=4;i++){float fi=float(i);float wt=exp(-fi*fi*.1);vec4 u=vUv;u.y+=fi*.009*u.w;u.x+=jx*u.w;acc+=texture2DProj(tDiffuse,u).rgb*wt;tot+=wt;}vec3 r=acc/tot;float ct=abs(dot(normalize(cameraPosition-vW),vN));float fr=.05+.95*pow(1.-ct,5.);float m=texture2D(uMask,vUv0).g*(.45+.55*vn(vUv0*vec2(60.,32.)));gl_FragColor=vec4(r*color*uStr*m*fr,1.);}'
  };
  const CAR_COLS = [0xd9dde2, 0x8a9099, 0x23304d, 0x7a1d1d, 0x1d1e21, 0x3b4048, 0xb9bec6, 0x2c3a2e];
  const CG = (() => {
    const s = new THREE.Shape();
    s.moveTo(-2.25, .3); s.lineTo(2.18, .3); s.quadraticCurveTo(2.32, .32, 2.31, .6); s.lineTo(2.24, .8);
    s.quadraticCurveTo(2.05, .93, 1.02, .98); s.lineTo(.36, 1.4); s.quadraticCurveTo(.22, 1.46, .02, 1.46);
    s.lineTo(-1.12, 1.46); s.quadraticCurveTo(-1.34, 1.45, -1.5, 1.32); s.lineTo(-2.06, .98);
    s.quadraticCurveTo(-2.28, .93, -2.3, .7); s.lineTo(-2.25, .3);
    const body = new THREE.ExtrudeGeometry(s, { depth: 1.66, bevelEnabled: true, bevelThickness: .1, bevelSize: .08, bevelSegments: 2, curveSegments: 8 }); body.translate(0, 0, -.83);
    const gs = new THREE.Shape(); gs.moveTo(.96, 1.0); gs.lineTo(.36, 1.37); gs.lineTo(-1.1, 1.39); gs.lineTo(-1.46, 1.29); gs.lineTo(-1.98, 1.0); gs.lineTo(.96, 1.0);
    const glass = new THREE.ExtrudeGeometry(gs, { depth: 1.9, bevelEnabled: false, curveSegments: 1 }); glass.translate(0, .005, -.95);
    const wheel = new THREE.CylinderGeometry(.34, .34, .26, 18); wheel.rotateX(Math.PI / 2);
    return { body, glass, wheel, lamp: new THREE.BoxGeometry(.07, .13, .42), beam: new THREE.PlaneGeometry(13, 6).rotateX(-Math.PI / 2) };
  })();
  const carMats = { body: std(0xffffff, .55, .3, .3), glass: std(0x0b0d10, .9, .12, .7), wheel: std(0x0d0e0f, 0, .7, .05) };
  const TG = { trunk: new THREE.CylinderGeometry(.14, .22, 2.6, 6).translate(0, 1.3, 0), crown: new THREE.IcosahedronGeometry(1.7, 0), pine: new THREE.ConeGeometry(1.7, 5.4, 7).translate(0, 3.6, 0) };
  const treeMats = { trunk: new THREE.MeshStandardMaterial({ color: 0x2b241e, roughness: .95 }), crown: new THREE.MeshStandardMaterial({ color: 0x24341f, roughness: .95, flatShading: true }), pine: new THREE.MeshStandardMaterial({ color: 0x1b2a1d, roughness: .95, flatShading: true }) };
  const M0 = new THREE.Matrix4(), M1 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), P0 = V(0, 0, 0), S0 = V(1, 1, 1), YAX = V(0, 1, 0), COL = new THREE.Color();
  const TM = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  const WOFF = [TM(1.45, .34, .86), TM(1.45, .34, -.86), TM(-1.45, .34, .86), TM(-1.45, .34, -.86)], HOFF = [TM(2.34, .66, .58), TM(2.34, .66, -.58)], TOFF = [TM(-2.36, .78, .58), TM(-2.36, .78, -.58)], BOFF = TM(9, .04, 0);
  const inst = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, Math.max(n, 1)); m.count = n; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); for (let i = 0; i < Math.max(n, 1); i++) m.setColorAt(i, COL.setRGB(1, 1, 1)); return m; };
  const reflectors = [];

  function makeStation(site, rotY, seed) {
    const g = new THREE.Group();
    const cosR = Math.cos(rotY), sinR = Math.sin(rotY);
    const groundY = (x, z) => { const wx = site.x + (x * cosR + z * sinR) * SS, wz = site.z + (-x * sinR + z * cosR) * SS; const h = H(wx, wz); return h < -.2 ? null : (h - site.h) / SS; };
    const add = (geo, mat, x, y, z, ry) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (ry) m.rotation.y = ry; g.add(m); return m; };
    const basic = o => new THREE.MeshBasicMaterial(Object.assign({ color: 0x000000 }, o || {}));
    const glow = map => new THREE.MeshBasicMaterial({ map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
    let sd = seed; const rnd = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    const st = { g, power: 0, on: false, t0: 0, forced: null };

    // ზედაპირი, ტროტუარი, გზა
    const padM = new THREE.MeshStandardMaterial({ color: 0xffffff, map: TX.pad, alphaMap: TX.padA, transparent: true, depthWrite: false, roughness: .9, metalness: 0 });
    add(new THREE.PlaneGeometry(72, 48).rotateX(-Math.PI / 2), padM, 0, .1, -2).renderOrder = 1;
    const roadM = new THREE.MeshStandardMaterial({ color: 0xffffff, map: TX.road, alphaMap: TX.roadA, transparent: true, depthWrite: false, roughness: .95, metalness: 0 });
    add(new THREE.PlaneGeometry(220, 13).rotateX(-Math.PI / 2), roadM, 0, .1, 30.5).renderOrder = 1;
    [[-52.5, 45], [0, 36], [52.5, 45]].forEach(c => add(new THREE.BoxGeometry(c[1], .18, 2.2), M.concrete, c[0], .09, 23));
    add(new THREE.BoxGeometry(150, .18, 2.2), M.concrete, 0, .09, 39.7);
    const postIM = inst(new THREE.BoxGeometry(.12, .8, .12), M.metal, 31);
    for (let i = 0; i < 31; i++) { M1.makeTranslation(-60 + i * 4, .58, 40.6); postIM.setMatrixAt(i, M1); }
    g.add(postIM);
    add(new THREE.BoxGeometry(122, .32, .08), M.metal, 0, .86, 40.52);

    // ფარდული
    add(RB(30, 1.3, 18, .3), M.canopy, 0, 6.25, 2);
    const ledM = new THREE.ShaderMaterial({ uniforms: { uP: { value: 0 }, uT: { value: 0 }, uC: { value: new THREE.Color(0xffee00) } }, vertexShader: VS_UV, fragmentShader: FS_LED });
    [[30.24, .24, .1, 0, 6.74, 11.05], [30.24, .24, .1, 0, 6.74, -7.05], [.1, .24, 18.24, 15.05, 6.74, 2], [.1, .24, 18.24, -15.05, 6.74, 2]].forEach(b => add(new THREE.BoxGeometry(b[0], b[1], b[2]), ledM, b[3], b[4], b[5]));
    const fasM = basic({ map: TX.fascia });
    add(new THREE.PlaneGeometry(11.5, .86), fasM, 0, 6.08, 11.07);
    add(new THREE.PlaneGeometry(11.5, .86), fasM, 0, 6.08, -7.07, Math.PI);
    const sideM = basic({ map: TX.mark });
    add(new THREE.PlaneGeometry(1.0, .86), sideM, 15.07, 6.08, 2, Math.PI / 2);
    add(new THREE.PlaneGeometry(1.0, .86), sideM, -15.07, 6.08, 2, -Math.PI / 2);
    const panels = [];
    [-9, 0, 9].forEach((x, i) => [-1.5, 5.5].forEach((z, j) => { const m = basic(); panels.push({ m, k: i * 2 + j }); add(new THREE.PlaneGeometry(6.6, 2.2).rotateX(Math.PI / 2), m, x, 5.58, z); }));

    // სვეტები და დისპენსერები
    const colG = new THREE.CylinderGeometry(.3, .3, 5.3, 20), bandG = new THREE.CylinderGeometry(.33, .33, .7, 20);
    const capM = basic(), scrM = basic({ map: TX.screen }), plateM = basic({ map: TX.plate });
    const islandG = RB(12.4, .3, 2.0, .1), dispG = RB(1.25, 2.3, .72, .08), capG = RB(1.32, .3, .78, .06), edgeG = new THREE.BoxGeometry(12.4, .06, .06), scrG = new THREE.PlaneGeometry(.74, .42), plG = new THREE.PlaneGeometry(.42, .42), nozG = new THREE.BoxGeometry(.14, .26, .16);
    [-1.5, 5.5].forEach(z => {
      add(islandG, M.concrete, 0, .15, z); add(edgeG, M.yellow, 0, .31, z + 1); add(edgeG, M.yellow, 0, .31, z - 1);
      [-5.6, 5.6].forEach(x => { add(colG, M.metal, x, 2.95, z); add(bandG, M.yellow, x, 1.05, z); });
      [-2.6, 2.6].forEach(x => {
        add(dispG, M.disp, x, 1.45, z); add(capG, capM, x, 2.75, z);
        add(scrG, scrM, x, 1.98, z + .37); add(scrG, scrM, x, 1.98, z - .37, Math.PI);
        add(plG, plateM, x, 1.18, z + .37); add(plG, plateM, x, 1.18, z - .37, Math.PI);
        [-1, 1].forEach(sdd => {
          const cv = new THREE.CatmullRomCurve3([V(x + sdd * .63, 2.15, z), V(x + sdd * .95, 1.55, z + .1), V(x + sdd * .9, .9, z + .14), V(x + sdd * .7, 1.0, z + .05)]);
          add(new THREE.TubeGeometry(cv, 14, .035, 5, false), M.rubber, 0, 0, 0);
          add(nozG, M.rubber, x + sdd * .7, 1.08, z);
        });
      });
    });

    // მაღაზია
    add(RB(22, 4.6, 10, .2), M.body, 4, 2.3, -17);
    add(new THREE.BoxGeometry(22.3, .2, .12), M.yellow, 4, 4.62, -11.92);
    const glassM = basic({ map: TX.glass }); add(new THREE.PlaneGeometry(18, 2.9), glassM, 4, 1.72, -11.97);
    const signM = basic({ map: TX.shop }); add(new THREE.PlaneGeometry(9, .9), signM, 4, 3.8, -11.97);
    const shopPoolM = glow(TX.pool); add(new THREE.PlaneGeometry(26, 12).rotateX(-Math.PI / 2), shopPoolM, 4, .17, -7.5);

    // Auto Spa
    add(new THREE.BoxGeometry(.4, 4.8, 14), M.body, -26.3, 2.4, -14);
    add(new THREE.BoxGeometry(.4, 4.8, 14), M.body, -17.7, 2.4, -14);
    add(new THREE.BoxGeometry(9, 4.8, .4), M.body, -22, 2.4, -20.8);
    add(new THREE.BoxGeometry(9.4, .7, 14.4), M.body, -22, 5.15, -14);
    const spaL = basic(); add(new THREE.PlaneGeometry(6, 11).rotateX(Math.PI / 2), spaL, -22, 4.79, -14);
    const spaS = basic({ map: TX.spa }); add(new THREE.PlaneGeometry(8.6, .6), spaS, -22, 5.15, -6.78);
    const brushM = new THREE.MeshStandardMaterial({ color: 0x1b3a6b, roughness: .85, metalness: 0, emissive: 0x16408a, emissiveIntensity: 0 });
    add(new THREE.CylinderGeometry(.55, .55, 3.4, 16), brushM, -24.3, 1.9, -13);
    add(new THREE.CylinderGeometry(.55, .55, 3.4, 16), brushM, -19.7, 1.9, -13);
    const spaPoolM = glow(TX.cool); add(new THREE.PlaneGeometry(14, 20).rotateX(-Math.PI / 2), spaPoolM, -22, .16, -10);

    // ტოტემი
    add(RB(2.6, 10.4, .8, .15, 3), M.canopy, 24, 5.4, 21);
    const pyM = basic({ map: TX.pylon });
    add(new THREE.PlaneGeometry(2.3, 9.9), pyM, 24, 5.45, 21.41);
    add(new THREE.PlaneGeometry(2.3, 9.9), pyM, 24, 5.45, 20.59, Math.PI);
    add(RB(3.2, .4, 1.4, .1), M.concrete, 24, .2, 21);

    // ნათურები
    const lampM = basic(), lampPoolM = glow(TX.pool);
    const poleG = new THREE.CylinderGeometry(.1, .14, 8.2, 10), armG = new THREE.BoxGeometry(.12, .12, 3.2), headG = new THREE.BoxGeometry(.45, .14, 1.1), lpG = new THREE.PlaneGeometry(13, 13).rotateX(-Math.PI / 2);
    [-52, -18, 18, 52].forEach(x => { add(poleG, M.metal, x, 4.1, 23.2); add(armG, M.metal, x, 8.15, 24.7); add(headG, lampM, x, 8.05, 26.1); add(lpG, lampPoolM, x, .15, 27.5); });

    // შუქის ლაქა და კონუსი
    const poolM = glow(TX.pool); add(new THREE.PlaneGeometry(44, 30).rotateX(-Math.PI / 2), poolM, 0, .16, 2);
    const coneM = new THREE.ShaderMaterial({ uniforms: { uO: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: VS_UV, fragmentShader: FS_CONE });
    add(new THREE.CylinderGeometry(10.5, 15, 5.4, 48, 1, true), coneM, 0, 2.85, 2);

    // ხეები
    const spots = [], avoid = [[31, 39], [-22, 40], [16, 18], [37, 41], [-6.4, 9.8]];
    for (let k = 0; k < 3000 && spots.length < (small ? 26 : 48); k++) {
      const x = -74 + rnd() * 148, z = -52 + rnd() * 112;
      if (x > -42 && x < 42 && z > -30 && z < 25) continue;
      if (z > 20 && z < 43) continue;
      if (Math.hypot(x, z - 2) > 80) continue;
      if (avoid.some(p => Math.hypot(x - p[0], z - p[1]) < 13)) continue;
      const y = groundY(x, z); if (y === null) continue;
      spots.push({ x, y, z, s: .75 + rnd() * .65, pine: rnd() < .42, r: rnd() * 6.283, sh: .78 + rnd() * .44, sx: 1 + rnd() * .3, sy: 1.1 + rnd() * .3 });
    }
    const nP = spots.filter(p => p.pine).length;
    const trunkIM = inst(TG.trunk, treeMats.trunk, spots.length), crownIM = inst(TG.crown, treeMats.crown, spots.length - nP), pineIM = inst(TG.pine, treeMats.pine, nP);
    let ci = 0, pi = 0;
    spots.forEach((p, i) => {
      Q0.setFromAxisAngle(YAX, p.r); P0.set(p.x, p.y, p.z); S0.setScalar(p.s); M1.compose(P0, Q0, S0); trunkIM.setMatrixAt(i, M1);
      if (p.pine) { pineIM.setMatrixAt(pi, M1); pineIM.setColorAt(pi++, COL.setScalar(p.sh)); }
      else { P0.set(p.x, p.y + 3.5 * p.s, p.z); S0.set(p.s * p.sx, p.s * p.sy, p.s * p.sx); M1.compose(P0, Q0, S0); crownIM.setMatrixAt(ci, M1); crownIM.setColorAt(ci++, COL.setScalar(p.sh)); }
    });
    S0.set(1, 1, 1);
    [trunkIM, crownIM, pineIM].forEach(m => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; g.add(m); });

    // მანქანები
    const lanes = [{ z: 27.4, dir: 1 }, { z: 33.6, dir: -1 }], perLane = small ? 2 : 4, cars = [];
    lanes.forEach(ln => { for (let i = 0; i < perLane; i++) cars.push({ mv: true, ln, x: -112 + (i + rnd() * .5) * (224 / perLane), v: 11 + rnd() * 6 }); });
    const nMove = cars.length;
    [[2.6, 7.9, 0], [-2.6, -3.9, Math.PI], [-4.5, -9.2, Math.PI / 2], [7.5, -9.2, Math.PI / 2]].forEach(p => cars.push({ mv: false, x: p[0], z: p[1], r: p[2] }));
    const NC = cars.length;
    const bodyIM = inst(CG.body, carMats.body, NC), glassIM = inst(CG.glass, carMats.glass, NC), wheelIM = inst(CG.wheel, carMats.wheel, NC * 4);
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xffffff }), headIM = inst(CG.lamp, lampMat, NC * 2), tailIM = inst(CG.lamp, lampMat, NC * 2);
    const beamMat = new THREE.MeshBasicMaterial({ map: TX.beam, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), beamIM = inst(CG.beam, beamMat, nMove);
    beamIM.renderOrder = 2;
    cars.forEach((c, i) => bodyIM.setColorAt(i, COL.setHex(CAR_COLS[Math.floor(rnd() * CAR_COLS.length)])));
    [bodyIM, glassIM, wheelIM, headIM, tailIM, beamIM].forEach(m => g.add(m));
    function updateCars(dt) {
      let bi = 0;
      cars.forEach((c, i) => {
        let x, z, r;
        if (c.mv) { c.x += c.v * c.ln.dir * dt; if (c.x > 116) c.x -= 232; if (c.x < -116) c.x += 232; x = c.x; z = c.ln.z; r = c.ln.dir > 0 ? 0 : Math.PI; } else { x = c.x; z = c.z; r = c.r; }
        Q0.setFromAxisAngle(YAX, r); P0.set(x, .1, z); M0.compose(P0, Q0, S0);
        bodyIM.setMatrixAt(i, M0); glassIM.setMatrixAt(i, M0);
        for (let w = 0; w < 4; w++) { M1.multiplyMatrices(M0, WOFF[w]); wheelIM.setMatrixAt(i * 4 + w, M1); }
        const edge = c.mv ? 1 - smooth(clamp((Math.abs(x) - 70) / 36)) : 1;
        for (let k = 0; k < 2; k++) {
          M1.multiplyMatrices(M0, HOFF[k]); headIM.setMatrixAt(i * 2 + k, M1); headIM.setColorAt(i * 2 + k, COL.setRGB(1, .95, .82).multiplyScalar(c.mv ? 1.25 * edge : .05));
          M1.multiplyMatrices(M0, TOFF[k]); tailIM.setMatrixAt(i * 2 + k, M1); tailIM.setColorAt(i * 2 + k, COL.setRGB(1, .1, .06).multiplyScalar(c.mv ? edge : .25));
        }
        if (c.mv) { M1.multiplyMatrices(M0, BOFF); beamIM.setMatrixAt(bi, M1); beamIM.setColorAt(bi++, COL.setScalar(.5 * edge)); }
      });
      [bodyIM, glassIM, wheelIM, headIM, tailIM, beamIM].forEach(m => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
    }

    // ნისლი და სველი ასფალტი
    const mistM = [];
    [[.5, .09], [1.3, .07], [2.4, .045]].forEach((b, i) => {
      const m = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uO: { value: 0 }, uK: { value: 0 }, uS: { value: i * 3.7 + seed % 7 } }, transparent: true, depthWrite: false, vertexShader: VS_MIST, fragmentShader: FS_MIST });
      m.userData.base = b[1]; mistM.push(m);
      add(new THREE.PlaneGeometry(190, 150).rotateX(-Math.PI / 2), m, 0, b[0], 4).renderOrder = 3;
    });
    let refl = null;
    if (!small && THREE.Reflector) {
      try {
        refl = new THREE.Reflector(new THREE.PlaneGeometry(130, 70), { textureWidth: Math.round(innerWidth * DPR * .5), textureHeight: Math.round(innerHeight * DPR * .5), shader: WET, multisample: 0, color: 0xffffff });
        refl.rotation.x = -Math.PI / 2; refl.position.set(0, .14, 8);
        refl.material.transparent = true; refl.material.blending = THREE.AdditiveBlending; refl.material.depthWrite = false;
        refl.material.uniforms.uMask.value = TX.reflA; refl.material.uniforms.uStr.value = .55;
        refl.renderOrder = 2; refl.visible = false; g.add(refl); reflectors.push(refl);
      } catch (e) { refl = null; }
    }

    g.position.set(site.x, site.h, site.z); g.rotation.y = rotY; g.scale.setScalar(SS); scene.add(g); g.updateMatrixWorld(true);
    const wl = (col, dist, decay, lx, ly, lz) => { const l = new THREE.PointLight(col, 0, dist * SS, decay); l.position.copy(g.localToWorld(V(lx, ly, lz))); scene.add(l); return l; };
    const Lc = wl(0xfff1d6, 52, 1.7, 0, 5.0, 2);
    const Ls = wl(0xffd9a0, 16, 1.6, 4, 2.6, -9);
    const Lsp = small ? null : wl(0x9fd4ff, 12, 1.6, -22, 3.2, -9);

    st.toWorld = v => g.localToWorld(v.clone());
    st.center = g.localToWorld(V(0, 3, 2));
    st.turnOn = now => { if (!st.on) { st.on = true; st.t0 = now; } };
    st.update = (now, dt, camDist, presence, show) => {
      const pk = st.forced != null ? 1 : (presence == null ? 1 : presence);
      const vis = camDist < 30 && (st.forced != null || show !== false);
      if (g.visible !== vis) g.visible = vis;
      if (!vis) { Lc.intensity = 0; Ls.intensity = 0; if (Lsp) Lsp.intensity = 0; return; }
      const p = st.forced != null ? st.forced : (st.on ? clamp((now - st.t0) / 2600) : 0);
      st.power = p;
      const T = now / 1000;
      const flick = (sdx, a, b) => (p < a ? 0 : p > b ? 1 : (hash1(Math.floor(T * 26) + sdx) > .42 ? 1 : .08));
      const fade = (a, d) => smooth(clamp((p - a) / d));
      const lamp = flick(3, .04, .12) * pk;
      lampM.color.setRGB(1, .86, .62).multiplyScalar(lamp); lampPoolM.opacity = .09 * lamp;
      ledM.uniforms.uP.value = fade(.12, .38) * 1.02; ledM.uniforms.uT.value = T;
      ledM.uniforms.uC.value.setRGB(1, .933, 0).multiplyScalar(pk * Math.sqrt(Math.exp(-Math.pow(scene.fog.density * camDist, 2))));
      let pan = 0;
      panels.forEach(pn => { const v = flick(11 + pn.k * 7, .3 + pn.k * .05, .42 + pn.k * .05) * pk; pn.m.color.setRGB(1, .97, .88).multiplyScalar(v * .95); pan += v; });
      pan /= panels.length;
      const fas = fade(.45, .2) * pk; fasM.color.setScalar(.08 + .92 * fas); sideM.color.setScalar(.08 + .92 * fas);
      const disp = fade(.5, .2) * pk; capM.color.setRGB(1, .93, 0).multiplyScalar(.1 + .9 * disp); scrM.color.setScalar(.05 + .95 * disp); plateM.color.setScalar(.15 + .85 * disp);
      const py = flick(41, .55, .66) * pk; pyM.color.setScalar(.05 + .95 * py);
      const shop = fade(.6, .25) * pk; glassM.color.setScalar(.04 + .74 * shop); signM.color.setScalar(.06 + .94 * shop); shopPoolM.opacity = .35 * shop;
      const spa = flick(57, .7, .8) * pk; spaL.color.setRGB(.82, .92, 1).multiplyScalar(spa * .9); spaS.color.setScalar(.06 + .94 * spa); spaPoolM.opacity = .4 * spa; brushM.emissiveIntensity = .5 * spa;
      poolM.opacity = .5 * pan; coneM.uniforms.uO.value = .05 * pan;
      Lc.intensity = 2.2 * pan; Ls.intensity = 1.4 * shop; if (Lsp) Lsp.intensity = 1.2 * spa;
      const nearK = smooth(clamp((4.6 - camDist) / 1.6));
      mistM.forEach(m => { m.uniforms.uT.value = T; m.uniforms.uO.value = m.userData.base * nearK; m.uniforms.uK.value = pan; });
      if (refl) { const rk = (1 - smooth(clamp((camDist - 3.6) / 3))) * pk; refl.visible = rk > .005; refl.material.uniforms.uStr.value = .55 * rk; }
      if (camDist < 10) updateCars(dt);
    };
    updateCars(0);
    return st;
  }
  const stA = makeStation(SA, 0, 1234567);
  const stB = makeStation(SB, -2.1, 7654321);
  scene.add(new THREE.HemisphereLight(0x8899aa, 0x0c0d0e, .45));
  const moon = new THREE.DirectionalLight(0xb8c4d6, .35); moon.position.set(-10, 20, 8); scene.add(moon);

  /* ----- post-processing ----- */
  let composer = null, bloom = null, finalP = null;
  if (THREE.EffectComposer && THREE.UnrealBloomPass && THREE.ShaderPass) {
    try {
      composer = new THREE.EffectComposer(renderer);
      composer.setPixelRatio(DPR);
      composer.addPass(new THREE.RenderPass(scene, camera));
      bloom = new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), .9, .55, .6);
      composer.addPass(bloom);
      finalP = new THREE.ShaderPass({
        uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) } },
        vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'uniform sampler2D tDiffuse;uniform float uTime;uniform vec2 uRes;varying vec2 vUv;void main(){vec2 c=vUv-.5;float d=length(c);float ca=.0024*d;vec3 col;col.r=texture2D(tDiffuse,vUv+c*ca).r;col.g=texture2D(tDiffuse,vUv).g;col.b=texture2D(tDiffuse,vUv-c*ca).b;col*=1.-smoothstep(.35,.95,d)*.6;float n=fract(sin(dot(vUv*uRes+fract(uTime)*91.,vec2(12.9898,78.233)))*43758.5453);col+=(n-.5)*.045;gl_FragColor=vec4(col,1.);}'
      });
      composer.addPass(finalP);
    } catch (e) { composer = null; }
  }
  const render = () => { if (composer) composer.render(); else renderer.render(scene, camera); };

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setPixelRatio(DPR); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = w < h ? 58 : 40; camera.updateProjectionMatrix();
    if (composer) { composer.setPixelRatio(DPR); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2); finalP.uniforms.uRes.value.set(w * DPR, h * DPR); }
    reflectors.forEach(r => r.getRenderTarget().setSize(Math.round(w * DPR * .5), Math.round(h * DPR * .5)));
    buildAnchors(sCity);
  }
  addEventListener('resize', resize);
  addEventListener('load', () => buildAnchors(sCity));

  /* ----- კამერის პოზები ----- */
  const hP = V(0, 0, 0), hL = V(0, 0, 0), oP = V(0, 0, 0), oL = V(0, 0, 0), fP = V(0, 0, 0), fL = V(0, 0, 0), bP = V(0, 0, 0), bL = V(0, 0, 0);
  const wantP = V(0, 0, 0), wantL = V(0, 0, 0), camL = V(0, 0, 0), tA = V(0, 0, 0), tB = V(0, 0, 0), tC = V(0, 0, 0), pa = V(0, 0, 0), pb = V(0, 0, 0), pp = V(0, 0, 0), dir = V(0, 0, 0), side = V(0, 0, 0);
  const portrait = () => innerWidth < innerHeight;
  function orbit(st, local, lookLocal, shift, outP, outL) {
    outP.copy(st.toWorld(local)); const c = st.toWorld(lookLocal);
    const fx = c.x - outP.x, fz = c.z - outP.z, fl = Math.hypot(fx, fz) || 1;
    outL.set(c.x - fz / fl * shift, c.y, c.z + fx / fl * shift);
  }
  function heroPose(now, intro) {
    const pr = portrait(), dl = 1 + (1 - intro) * .45;
    tA.set(pr ? 21 : 31, pr ? 4.6 : 3.6, pr ? 50 : 39).multiplyScalar(dl);
    tA.x += Math.sin(now * .00011) * 2.2; tA.y += Math.sin(now * .00016) * .35;
    tB.set(pr ? 3 : -3, pr ? 1 : 4.4, 0);
    orbit(stA, tA, tB, pr ? 0 : -.3, hP, hL);
  }
  function overview() {
    if (portrait()) { oP.set(-2, 58, 30); oL.set(-2, 0, -3); } else { oP.set(9, 21, 30); oL.set(5, 0, -5); }
  }
  function follow(rt) {
    lutAt(routeL, rt, pp); lutAt(routeL, Math.min(1, rt + .025), pa); lutAt(routeL, Math.max(0, rt - .025), pb);
    dir.subVectors(pa, pb).setY(0).normalize(); side.set(-dir.z, 0, dir.x); if (side.z < 0) side.negate();
    fP.copy(pp).addScaledVector(dir, -6.2).addScaledVector(side, 3.2); fP.y = Math.max(pp.y, 0) + 4.0;
    fL.copy(pp).addScaledVector(dir, 3.5); fL.y = pp.y + .2;
  }
  function stationPose(k) {
    const pr = portrait();
    tA.set(lerp(-46, -22, k), lerp(9, 3.8, k), lerp(44, 38.5, k)); if (pr) tA.multiplyScalar(1.3);
    tB.set(-3, pr ? 6.5 : 4.2, 0);
    orbit(stB, tA, tB, pr ? 0 : .5, bP, bL);
  }

  /* ----- HUD ----- */
  const track = $('#track');
  routeKeys.forEach(k => { const s = document.createElement('s'); s.style.left = (tCity[k] * 100).toFixed(2) + '%'; s.dataset.t = tCity[k]; track.appendChild(s); });
  const geoEl = $('#geo'); let lastGeo = '';
  const ticks = $$('#track s'), cityEl = $('#city'), kmEl = $('#km'), bar = $('#bar'), dotEl = $('#dot'), hud = $('#hud'), blogEl = $('#blog');
  const ROUTE_KM = 370;
  const proj = V(0, 0, 0);
  let lastCity = '', sNow = 0, tPrev = performance.now(), camInit = false, introT = -1, introStart = 0, hidden3D = false;

  /* ----- ბლოგის ქავერები სცენიდან ----- */
  function snapCovers() {
    const out = [];
    const CW = 960, CH = 600;
    try {
      renderer.setPixelRatio(1); renderer.setSize(CW, CH, false);
      if (composer) { composer.setPixelRatio(1); composer.setSize(CW, CH); bloom.resolution.set(CW / 2, CH / 2); finalP.uniforms.uRes.value.set(CW, CH); }
      camera.aspect = CW / CH; camera.fov = 38; camera.updateProjectionMatrix();
      stA.forced = 1; stB.forced = 1;
      const n0 = performance.now();
      for (let i = 0; i < 30; i++) { stA.update(n0 + i * 60, .06, 1); stB.update(n0 + i * 60, .06, 1); }
      terrainU.uReveal.value = 1; terrainU.uHeadOn.value = 0; head.visible = false; headLight.intensity = 0; pU.uVis.value = 1;
      tube.visible = true; tube.geometry.setDrawRange(0, Infinity);
      nodes.forEach(n => { n.bm.uniforms.uO.value = n.onR ? .5 : .05; n.rings.forEach(r => { r.m.material.opacity = 0; }); });
      updateParts(.5);
      if (bloom) bloom.strength = .5;
      const shots = [
        { st: stB, cam: V(16, 3.4, 18), look: V(-1, 2.6, 2), fog: .09 },
        { st: stB, cam: V(-6.4, 2.2, 9.8), look: V(-2.6, 1.9, 5.5), fog: .09 },
        { st: stA, cam: V(37, 4.5, 41), look: V(24, 6.2, 21), fog: .09 },
        { cam: V(-6, 13, 17), look: V(-3, 0, 0), fog: .02 }
      ];
      shots.forEach(s => {
        scene.fog.density = s.fog; terrainU.uFogD.value = s.fog; terrainU.uMap.value = s.st ? 0 : 1;
        if (s.st) { camera.position.copy(s.st.toWorld(s.cam)); camera.lookAt(s.st.toWorld(s.look)); } else { camera.position.copy(s.cam); camera.lookAt(s.look); }
        camera.updateMatrixWorld(); sky.position.copy(camera.position);
        mapLines.forEach(m => { m.opacity = s.st ? 0 : m.userData.base; });
        stA.update(n0 + 1800, 0, s.st === stA ? 1 : 30); stB.update(n0 + 1800, 0, s.st === stB ? 1 : 30);
        render();
        try { out.push(renderer.domElement.toDataURL('image/jpeg', .84)); } catch (e) { out.push(''); }
      });
    } catch (e) { /* covers are optional */ }
    stA.forced = null; stB.forced = null;
    nodes.forEach(n => { n.bm.uniforms.uO.value = 0; });
    tube.geometry.setDrawRange(0, 0);
    resize();
    return out;
  }

  /* ----- კადრი ----- */
  function frame(now) {
    const dt = Math.min(.05, (now - tPrev) / 1000); tPrev = now;
    const y = uiFrame(now);
    const sT = storyAt(y);
    sNow += (sT - sNow) * (reduce ? 1 : .07);
    const s = sNow;
    if (introT >= 0 && introT < 1) introT = clamp((now - introStart) / 3400);
    const intro = reduce ? 1 : (introT < 0 ? 0 : ease(introT));
    const mapW = ease(clamp((s - .04) / .09));
    const toOver = ease(clamp((s - .035) / .095));
    const toFol = ease(clamp((s - .125) / .065));
    const rt = clamp((s - .18) / .62);
    const wSt = ease(clamp((s - .80) / .10));
    const kSt = clamp((s - .90) / .10);
    const mapVis = mapW * (1 - wSt);

    const blogTop = blogEl.getBoundingClientRect().top;
    const hide = blogTop <= -260;
    if (hide !== hidden3D) { hidden3D = hide; canvas.style.visibility = hide ? 'hidden' : 'visible'; labelsEl.style.visibility = hide ? 'hidden' : 'visible'; }
    const endFade = 1 - smooth(clamp((innerHeight * .9 - blogTop) / (innerHeight * .5)));
    hud.style.opacity = (smooth(clamp((s - .12) / .05)) * endFade * intro).toFixed(3);
    stopsEl.style.opacity = (smooth(clamp((s - .1) / .05)) * endFade).toFixed(3);
    stopsEl.style.pointerEvents = s > .1 && endFade > .5 ? 'auto' : 'none';

    if (!hidden3D) {
      heroPose(now, intro); overview(); follow(rt); stationPose(kSt);
      wantP.copy(hP).lerp(oP, toOver).lerp(fP, toFol).lerp(bP, wSt);
      wantL.copy(hL).lerp(oL, toOver).lerp(fL, toFol).lerp(bL, wSt);
      tC.subVectors(wantL, wantP).normalize();
      const rX = -tC.z, rZ = tC.x, rl = Math.hypot(rX, rZ) || 1, pk = lerp(lerp(.07, 1.2, mapW), .07, wSt) * (touch ? 0 : 1);
      wantP.x += rX / rl * nx * pk; wantP.z += rZ / rl * nx * pk; wantP.y -= ny * pk * .6;
      if (!camInit) { camera.position.copy(wantP); camL.copy(wantL); camInit = true; }
      const lf = reduce ? 1 : .062;
      camera.position.lerp(wantP, lf); camL.lerp(wantL, lf); camera.lookAt(camL);

      const fogLag = ease(clamp((s - .058) / .085));
      const fogD = lerp(.2, .0095, fogLag) + wSt * .1 + .16 * Math.sin(Math.PI * clamp((wSt - .02) / .66));
      scene.fog.density = fogD; terrainU.uFogD.value = fogD;
      terrainU.uReveal.value = Math.max(.035 * intro, mapW);
      terrainU.uMap.value = smooth(clamp(mapVis * 1.25));
      terrainU.uTime.value = now / 1000;
      pU.uVis.value = mapVis;
      const lineK = Math.max(mapVis, .25 * (1 - wSt) * (1 - smooth(clamp((.06 - s) / .04))));
      mapLines.forEach(m => { m.opacity = m.userData.base * lineK; });

      const drawn = s < .175 ? 0 : (wSt > 0 ? 1 : rt);
      tube.geometry.setDrawRange(0, Math.floor(TS * drawn) * TRS * 6);
      const tubeK = 1 - smooth(clamp((wSt - .04) / .36));
      tube.material.opacity = tubeK; tube.visible = tubeK > .01 && drawn > 0;
      lutAt(routeL, drawn, head.position); head.position.y += .02;
      const headOn = smooth(clamp((s - .168) / .03)) * (1 - smooth(clamp(wSt / .28)));
      head.visible = headOn > .01; head.material.color.setScalar(headOn); head.scale.setScalar((1 + .25 * Math.sin(now * .006)) * (.4 + .6 * headOn));
      headLight.position.copy(head.position); headLight.position.y += .4; headLight.intensity = headOn * 1.6;
      terrainU.uHead.value.copy(head.position); terrainU.uHeadOn.value += (headOn - terrainU.uHeadOn.value) * .05;
      if (mapVis > .01) updateParts(dt);

      if (!stB.on && wSt > .45) stB.turnOn(now);
      stA.update(now, dt, camera.position.distanceTo(stA.center), 1 - smooth(clamp((toOver - .22) / .4)), toOver < .62);
      stB.update(now, dt, camera.position.distanceTo(stB.center), smooth(clamp((wSt - .3) / .35)), wSt > .26);
      sky.position.copy(camera.position); starU.uT.value = now / 1000; starU.uVis.value = 1 - mapW * .85;

      let curKey = 'tbilisi';
      const sG = sCity('gori'), sK = sCity('kutaisi'), sKo = sCity('kobuleti');
      let textSide = -1;
      [[.07, 1], [(.13 + sG) / 2, -1], [(sG + sK) / 2, 1], [(sK + sKo) / 2, -1], [.8, 1]].forEach(([th, sd]) => { if (s >= th) textSide = sd; });
      nodes.forEach(n => {
        const target = n.onR ? (s >= .175 && drawn + .005 >= n.t ? 1 : 0) : 0;
        n.lit += (target - n.lit) * .06;
        if (n.onR && target) curKey = n.key;
        n.core.material.color.copy(grey).lerp(yel, n.lit); n.core.visible = n.key !== 'tbilisi' && mapVis > .02; n.core.scale.setScalar(Math.max(.03, mapVis));
        n.bm.uniforms.uO.value = (n.onR ? .08 + n.lit * .75 : .05) * mapVis;
        n.rings.forEach(r => { const ph = (now * .00035 + r.ph + n.pos.x * .05) % 1; r.m.scale.setScalar(1 + ph * (n.onR ? 3.4 : 2)); r.m.material.opacity = (1 - ph) * (n.onR ? .15 + n.lit * .6 : .12) * mapVis; });
        proj.copy(n.pos); proj.y += .25; proj.project(camera);
        const vis = proj.z < 1 && Math.abs(proj.x) < 1.1 && Math.abs(proj.y) < 1.1;
        const sx = proj.x * .5 + .5, sy = -proj.y * .5 + .5;
        const sideF = innerWidth < 700 ? smooth(clamp((.4 - sy) / .1)) : (textSide < 0 ? smooth(clamp((sx - .44) / .08)) : smooth(clamp((.5 - sx) / .08)));
        const dist = camera.position.distanceTo(n.pos);
        const op = vis ? mapVis * sideF * (n.onR ? .55 + n.lit * .45 : .4) * (1 - smooth(clamp((dist - 30) / 25))) : 0;
        n.lb.style.opacity = op.toFixed(3);
        if (op > .01) n.lb.style.transform = 'translate(' + (sx * innerWidth + 8).toFixed(1) + 'px,' + (sy * innerHeight - 8).toFixed(1) + 'px)';
        n.lb.classList.toggle('lit', n.lit > .5);
      });
      regions.forEach(g => {
        proj.copy(g.pos).project(camera);
        const vis = proj.z < 1 && Math.abs(proj.x) < 1.05 && Math.abs(proj.y) < 1.05, sx = proj.x * .5 + .5, sy = -proj.y * .5 + .5;
        const sideF = innerWidth < 700 ? smooth(clamp((.4 - sy) / .1)) : (textSide < 0 ? smooth(clamp((sx - .4) / .08)) : smooth(clamp((.56 - sx) / .08)));
        const op = vis ? mapVis * sideF * .85 * (1 - smooth(clamp((camera.position.distanceTo(g.pos) - 34) / 26))) : 0;
        g.lb.style.opacity = op.toFixed(3);
        if (op > .01) g.lb.style.transform = 'translate(' + (sx * innerWidth).toFixed(1) + 'px,' + (sy * innerHeight).toFixed(1) + 'px) translate(-50%,-50%)';
      });
      const glon = head.position.x * .1 + 43.4, glat = 42 - head.position.z / 13.3, gtxt = glat.toFixed(2) + '° N · ' + glon.toFixed(2) + '° E';
      if (gtxt !== lastGeo) { geoEl.textContent = gtxt; lastGeo = gtxt; }
      const cityTxt = wSt > .5 ? t('hud.stB') : (s < .12 ? t('hud.stA') : cityName(curKey));
      if (cityTxt !== lastCity) { cityEl.textContent = cityTxt; lastCity = cityTxt; }
      kmEl.textContent = Math.round(drawn * ROUTE_KM) + ' ' + t('hud.km');
      bar.style.width = (drawn * 100).toFixed(2) + '%'; dotEl.style.left = (drawn * 100).toFixed(2) + '%';
      ticks.forEach(tk => tk.classList.toggle('on', drawn + .005 >= Number(tk.dataset.t)));
      let act = -1;
      [[.1, 0], [sG - .04, 1], [sK - .04, 2], [sKo - .04, 3], [.8, 4]].forEach(([th, i]) => { if (s >= th) act = i; });
      $$('button', stopsEl).forEach((b, i) => b.classList.toggle('on', i === act));
      if (bloom) bloom.strength = .9 - wSt * .35;
      if (finalP) finalP.uniforms.uTime.value = now / 1000;
      render();
    }
    requestAnimationFrame(frame);
  }

  return {
    covers: () => { redrawText(); return snapCovers(); },
    intro: () => { introT = 0; introStart = performance.now(); stA.turnOn(performance.now() + 250); },
    start: () => requestAnimationFrame(frame),
    redraw: redrawText,
    pylon: (i, m) => { if (pySel.i === i && pySel.m === m) return; pySel.i = i; pySel.m = m; TX.pylon.userData.draw(); },
    setLang: () => { nodes.forEach(n => { n.lb.textContent = cityName(n.key); }); regions.forEach(g => { g.lb.textContent = lang === 'en' ? g.r[2] : g.r[1]; }); lastCity = ''; }
  };
}

/* ---------------- სტარტი ---------------- */
function start() {
  started = true;
  $('#pre').classList.add('out');
  document.body.classList.remove('loading');
  if (lenis) lenis.start();
  if (sceneApi) sceneApi.intro();
  setTimeout(() => { $$('#s-hero .split, #s-hero .rv').forEach(el => el.classList.add('on')); }, 420);
  $$('.pnl, .split, .rv, .f-logo, .post').forEach(el => { if (!el.closest('#s-hero') && (el.classList.contains('pnl') || !el.closest('.pnl'))) io.observe(el); });
  tickerStart();
}
function noGL() {
  document.documentElement.classList.add('nogl');
  buildAnchors(() => 0);
  const loop = now => { uiFrame(now); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}

applyLang(false);
setLoad(18);
const fontLoads = document.fonts ? Promise.all([
  document.fonts.load('700 40px "Google Sans"'), document.fonts.load('400 20px "Google Sans"'),
  document.fonts.load('700 40px "Google Sans"', 'ქონექთი'), document.fonts.load('600 40px "Google Sans Code"')
]).catch(() => null) : Promise.resolve();
Promise.race([fontLoads, new Promise(r => setTimeout(r, 3500))]).then(() => {
  setLoad(42);
  requestAnimationFrame(() => setTimeout(() => {
    try { sceneApi = buildScene(); } catch (e) { sceneApi = null; }
    if (!sceneApi) { noGL(); setLoad(100); return; }
    setLoad(80);
    requestAnimationFrame(() => setTimeout(() => {
      try { covers = sceneApi.covers(); } catch (e) { covers = []; }
      renderBlog();
      sceneApi.start();
      setLoad(100);
    }, 30));
  }, 30));
});
})();
