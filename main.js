/* Fam Emad portfolio */
(function () {
  'use strict';

  var I18N = {
    en: {
      'nav.work': 'Work', 'nav.about': 'About', 'nav.skills': 'Skills', 'nav.experience': 'Experience', 'nav.contact': 'Contact',
      'motion': 'Motion', 'hero.tag': 'Portfolio, 2026', 'hero.place': 'Cairo, Egypt', 'hero.open': 'Open for freelance',
      'name.full': 'Fam Emad', 'name.mark': 'FE', 'name.first': 'Fam', 'name.last': 'Emad', 'name.legal': 'Fam Emad Azmy', 'hero.role1': 'WordPress', 'hero.role2': '& PHP developer',
      'hero.lead': 'I build multilingual WordPress sites and the custom code behind them: custom themes, custom plugins, and the logic that holds a site together.',
      'hv.mod': '6 modules in orbit', 'hv.hint': 'move to tilt / click to pulse',
      'work.mission': 'Mission', 'hud.launch': 'Launch',
      'orbit.prev': 'Previous project', 'orbit.next': 'Next project', 'orbit.nav': 'Choose a project', 'view.home': 'Home page', 'view.category': 'Category page', 'view.product': 'Product page', 'view.services': 'Services page', 'view.contact': 'Contact section', 'view.dashboard': 'Dashboard', 'view.chatbot': 'Chatbot',
      'hero.cta1': 'See the work', 'hero.cta2': 'Download CV', 'hero.scroll': 'Scroll',
      'about.stat1': 'projects completed', 'about.stat2': 'years in web development', 'about.stat3': 'happy clients',
      'work.eyebrow': 'Selected work', 'work.title': 'Three builds, three problems',
      'work.lead': 'Live sites, built and shipped end to end. Screenshots from the real thing.',
      'work.built': 'What I built', 'work.visit': 'Visit the site',
      'p1.kicker': 'Veterinary pharmaceuticals · catalog',
      'p1.desc': 'A digital product catalog for a veterinary pharmaceutical company: the whole range, filterable, with an easy route from a product to a conversation with the sales team.',
      'p1.built': 'a custom JavaScript filtering system and the complex product data behind it in ACF, with the site running in two languages through Polylang.',
      'p2.kicker': 'Cleaning services · Hail, Saudi Arabia',
      'p2.desc': 'A service site for a cleaning company, built to be found in local search and to turn visitors into enquiries.',
      'p2.built': 'a clean, crawlable structure and light interactive sections, so pages are easy to index and easy to read on a phone.',
      'p3.kicker': 'Bilingual web app · France',
      'p3.desc': 'A French and English web application with smart tools that help a visitor describe what they need before anyone picks up the phone.',
      'p3.built': 'a custom chatbot that qualifies client needs, and a custom dashboard the team uses to manage the data behind it.',
      'about.eyebrow': 'About',
      'about.big': 'I take an idea that has outgrown a page builder and build the thing properly.',
      'about.p1': 'I am a WordPress and PHP developer. Custom themes, custom plugins, and the front-end and back-end logic that hold a site together.',
      'about.p2': 'My foundation comes from the Information Technology Institute (ITI) in Egypt: data structures, object-oriented programming and REST APIs. That is why I do not stop at ready-made tools, I write the code a project actually needs.',
      'about.p3': 'The result is a site that looks sharp, holds up under real traffic, and is easy for the client to run afterwards.',
      'skills.eyebrow': 'Skills', 'skills.title': 'The toolkit',
      'skills.g1': 'CMS & web', 'skills.g2': 'Programming', 'skills.g3': 'Front-end', 'skills.g4': 'Back-end', 'skills.g5': 'Tools', 'skills.g6': 'Also',
      'skills.responsive': 'Responsive design', 'skills.cpt': 'Custom post types', 'skills.themeplugin': 'Themes & plugins',
      'skills.seo': 'SEO optimization', 'skills.perf': 'Site performance',
      'exp.eyebrow': 'Experience', 'exp.title': 'Where I worked and trained',
      'exp.since': 'Since 2024',
      'exp.job1': 'WordPress developer · iLamp',
      'exp.job1desc': 'Building, customizing and optimizing WordPress sites and plugins: theme development, WooCommerce, SEO-friendly responsive builds.',
      'exp.job2': 'Software development internship · ITI',
      'exp.job2desc': 'Information Technology Institute, Egypt. Programming foundations (OOP, data structures, operating systems and web development), then hands-on front-end and back-end training applied to WordPress.',
      'exp.edu': 'Education', 'exp.degree': 'Bachelor of Science',
      'exp.langline': 'Languages: Arabic (native), English (B2), German (A2).',
      'contact.eyebrow': 'Contact', 'contact.chan': 'Open channel', 'contact.email': 'Email', 'contact.send': 'Send a message',
      'contact.l1': 'Have a site', 'contact.l2': 'that needs', 'contact.l3': 'doing properly?',
      'contact.phone': 'Phone / WhatsApp', 'contact.cv': 'CV', 'contact.cvfile': 'PDF, one page',
      'nav.review': 'Science review',
    },
    ar: {
      'nav.work': 'الأعمال', 'nav.about': 'عني', 'nav.skills': 'المهارات', 'nav.experience': 'الخبرة', 'nav.contact': 'تواصل',
      'motion': 'الحركة', 'hero.tag': 'بورتفوليو 2026', 'hero.place': 'القاهرة، مصر', 'hero.open': 'متاح لشغل فريلانس',
      'name.full': 'فام عماد', 'name.mark': 'فع', 'name.first': 'فام', 'name.last': 'عماد', 'name.legal': 'فام عماد', 'hero.role1': 'مطوّر ووردبريس', 'hero.role2': 'و PHP',
      'hero.lead': 'ببني مواقع ووردبريس متعددة اللغات، وكل اللي وراها من كود مخصص: قوالب وإضافات من الصفر، والمنطق اللي ماسك الموقع كله.',
      'hv.mod': 'ست وحدات في المدار', 'hv.hint': 'حرّك المؤشر للإمالة / اضغط للنبض',
      'work.mission': 'المهمة', 'hud.launch': 'الإقلاع',
      'orbit.prev': 'المشروع السابق', 'orbit.next': 'المشروع التالي', 'orbit.nav': 'اختار مشروع', 'view.home': 'الصفحة الرئيسية', 'view.category': 'صفحة التصنيف', 'view.product': 'صفحة المنتج', 'view.services': 'صفحة الخدمات', 'view.contact': 'قسم التواصل', 'view.dashboard': 'لوحة التحكم', 'view.chatbot': 'الشات بوت',
      'hero.cta1': 'شوف الأعمال', 'hero.cta2': 'حمّل السيرة', 'hero.scroll': 'انزل',
      'about.stat1': 'مشروع مكتمل', 'about.stat2': 'سنة خبرة في تطوير الويب', 'about.stat3': 'عميل سعيد',
      'work.eyebrow': 'أعمال مختارة', 'work.title': '3 مشاريع، 3 مشاكل اتحلّت',
      'work.lead': 'مواقع لايف شغالة، اتبنت واتسلّمت من أول سطر كود لحد الإطلاق. كل اللقطات من المواقع الحقيقية.',
      'work.built': 'اللي عملته', 'work.visit': 'زور الموقع',
      'p1.kicker': 'أدوية بيطرية · كتالوج منتجات',
      'p1.desc': 'كتالوج منتجات رقمي لشركة أدوية بيطرية: الأصناف كلها قدامك بفلترة سريعة، ومن أي منتج لمحادثة مع فريق المبيعات في خطوة واحدة.',
      'p1.built': 'نظام فلترة مكتوب مخصوص بجافاسكريبت، وبيانات المنتجات المعقدة متنظمة بـ ACF، والموقع شغال بلغتين عن طريق Polylang.',
      'p2.kicker': 'خدمات تنظيف · حائل، السعودية',
      'p2.desc': 'موقع لشركة خدمات تنظيف، متبني عشان يتصدر نتايج البحث المحلي ويحوّل الزائر لعميل بيتواصل.',
      'p2.built': 'هيكل نظيف سهل الزحف، وأقسام تفاعلية خفيفة، عشان الصفحات تتفهرس صح وتفضل مريحة للقراءة على الموبايل.',
      'p3.kicker': 'تطبيق ويب بلغتين · فرنسا',
      'p3.desc': 'تطبيق ويب بالفرنسي والإنجليزي فيه أدوات ذكية بتخلي الزائر يوصف اللي محتاجه بوضوح قبل أول مكالمة.',
      'p3.built': 'شات بوت مخصص بيأهّل العميل ويحدد احتياجه، ولوحة تحكم مخصصة بيدير بيها الفريق كل البيانات.',
      'about.eyebrow': 'نبذة',
      'about.big': 'أي مشروع بيبدأ بفكرة، والفكرة محتاجة اللي ينفذها بأفضل شكل.',
      'about.p1': 'أنا مطور ووردبريس و PHP. ببني القوالب والإضافات من الصفر، وبكتب منطق الفرونت إند والباك إند اللي الموقع واقف عليه.',
      'about.p2': 'أساسي جاي من معهد تكنولوجيا المعلومات (ITI) في مصر: هياكل البيانات، البرمجة كائنية التوجه، وواجهات REST API. عشان كده مش بوقف عند الأدوات الجاهزة، بكتب الكود اللي المشروع محتاجه فعلًا.',
      'about.p3': 'النتيجة موقع شكله احترافي، وثابت تحت ضغط الزيارات، وسهل على العميل يديره بعد التسليم.',
      'skills.eyebrow': 'المهارات', 'skills.title': 'الأدوات',
      'skills.g1': 'أنظمة المحتوى والويب', 'skills.g2': 'البرمجة', 'skills.g3': 'الواجهة الأمامية', 'skills.g4': 'الواجهة الخلفية', 'skills.g5': 'الأدوات', 'skills.g6': 'كمان',
      'skills.responsive': 'تصميم متجاوب', 'skills.cpt': 'أنواع محتوى مخصصة', 'skills.themeplugin': 'قوالب وإضافات',
      'skills.seo': 'تحسين محركات البحث', 'skills.perf': 'أداء المواقع',
      'exp.eyebrow': 'الخبرة', 'exp.title': 'فين اشتغلت واتدربت',
      'exp.since': 'من 2024',
      'exp.job1': 'مطوّر ووردبريس · iLamp',
      'exp.job1desc': 'بناء وتخصيص وتحسين مواقع وإضافات ووردبريس: تطوير قوالب، WooCommerce، ومواقع متجاوبة محسّنة لمحركات البحث.',
      'exp.job2': 'تدريب تطوير برمجيات · ITI',
      'exp.job2desc': 'معهد تكنولوجيا المعلومات، مصر. أساسيات البرمجة (OOP، هياكل البيانات، أنظمة التشغيل وتطوير الويب)، بعدها تدريب عملي على الواجهة والباك إند مطبّق على ووردبريس.',
      'exp.edu': 'التعليم', 'exp.degree': 'بكالوريوس علوم',
      'exp.langline': 'اللغات: العربية (اللغة الأم)، الإنجليزية (B2)، الألمانية (A2).',
      'contact.eyebrow': 'تواصل', 'contact.chan': 'قناة مفتوحة', 'contact.email': 'الإيميل', 'contact.send': 'ابعت رسالة',
      'contact.l1': 'عندك موقع', 'contact.l2': 'محتاج يتعمل', 'contact.l3': 'صح؟',
      'contact.phone': 'تليفون / واتساب', 'contact.cv': 'السيرة', 'contact.cvfile': 'PDF صفحة واحدة',
      'nav.review': 'مراجعة علمية',
    }
  };
  var TITLES = { en: 'Fam Emad · WordPress & PHP Developer', ar: 'فام عماد · مطوّر ووردبريس و PHP' };

  var root = document.documentElement;
  root.classList.add('js');
  var MOTION_KEY = 'fe-motion', motionOff = false;
  try { motionOff = window.localStorage.getItem(MOTION_KEY) === 'off'; } catch (e) {}
  if (motionOff) root.classList.add('no-motion');
  try {
    if (window.sessionStorage.getItem('fe-skip-launch') === '1') { window.sessionStorage.removeItem('fe-skip-launch'); root.classList.add('no-launch'); }
  } catch (e) {}
  var langBtn = document.getElementById('langToggle');
  var current = 'en';

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.en;
    current = lang;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = TITLES[lang];
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i18n');
      if (dict[k]) nodes[i].textContent = dict[k];
    }
    if (langBtn) {
      langBtn.textContent = lang === 'ar' ? 'EN' : 'ع';
      langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل للعربية');
    }
    paintMotion();
    if (window.__fam_after) window.__fam_after();
  }

  if (langBtn) langBtn.addEventListener('click', function () { applyLang(current === 'ar' ? 'en' : 'ar'); });
  /* English is always the default: Arabic only after the visitor taps the toggle, never from browser language or a stored choice */
  try { localStorage.removeItem('fam-lang'); } catch (e) {}

  /* motion on/off, remembered */
  var motionBtn = document.getElementById('motionToggle');
  function paintMotion() {
    if (!motionBtn) return;
    var ar = current === 'ar';
    var label = motionOff ? (ar ? 'تشغيل الحركة' : 'Play motion') : (ar ? 'إيقاف الحركة' : 'Stop motion');
    motionBtn.setAttribute('aria-pressed', motionOff ? 'false' : 'true');
    motionBtn.setAttribute('aria-label', label);
    motionBtn.setAttribute('title', label);
  }
  if (motionBtn) {
    motionBtn.addEventListener('click', function () {
      motionOff = !motionOff;
      try { window.localStorage.setItem(MOTION_KEY, motionOff ? 'off' : 'on'); } catch (e) {}
      try {
        window.sessionStorage.setItem('fe-scroll', String(window.scrollY || 0));
        window.sessionStorage.setItem('fe-skip-launch', '1');
      } catch (e) {}
      window.location.reload();
    });
  }
  paintMotion();

  /* tag extra elements for staggered reveals */
  (function () {
    var sel = '.sec__num,.sec__title,.sec__note,.about__big,.about__txt p,.row,.tl__item,.contact__big,.contact__mail,.contact__links a,.case__head,.case__body';
    var els = document.querySelectorAll(sel);
    for (var a = 0; a < els.length; a++) els[a].classList.add('rv');
    var groups = document.querySelectorAll('.about__txt,.rows,.tl,.contact__links,.case__body');
    for (var g = 0; g < groups.length; g++) {
      var kids = groups[g].querySelectorAll('.rv');
      for (var k = 0; k < kids.length; k++) kids[k].style.setProperty('--d', (k * 0.09).toFixed(2) + 's');
    }
    var spans = document.querySelectorAll('.row dd span');
    for (var s2 = 0; s2 < spans.length; s2++) {
      var idx = 0, n = spans[s2];
      while ((n = n.previousElementSibling)) idx++;
      spans[s2].style.setProperty('--i', idx);
    }
  })();

  var staticMode = /[?&]static=1/.test(location.search);
  if (staticMode) {
    root.classList.add('static');
    var all = document.querySelectorAll('.rv,.shot');
    for (var s = 0; s < all.length; s++) all[s].classList.add('in');
  } else {
    root.classList.add('rv-on');
  }

  /* top bar + rail */
  var bar = document.getElementById('top-bar');
  var rail = document.getElementById('railFill');
  function onScroll() {
    var y = window.scrollY || 0;
    if (bar) bar.classList.toggle('stuck', y > 20);
    if (rail) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      rail.style.height = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    }
    spy();
    parallax();
  }

  /* mobile sheet */
  var burger = document.getElementById('burger');
  var sheet = document.getElementById('mobileMenu');
  if (burger && sheet) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', open ? 'false' : 'true');
      sheet.hidden = open;
    });
    sheet.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { sheet.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* reveal */
  var targets = document.querySelectorAll('.rv');
  var shotHosts = document.querySelectorAll('.case');
  function revealShots(host) {
    var ss = host.querySelectorAll('.shot');
    for (var q = 0; q < ss.length; q++) ss[q].classList.add('in');
  }
  if ('IntersectionObserver' in window && !staticMode) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        revealShots(en.target);
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    for (var t1 = 0; t1 < targets.length; t1++) io.observe(targets[t1]);
    for (var t2 = 0; t2 < shotHosts.length; t2++) io.observe(shotHosts[t2]);
    setTimeout(function () {
      for (var h = 0; h < shotHosts.length; h++) {
        var r = shotHosts[h].getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) revealShots(shotHosts[h]);
      }
    }, 500);
  } else {
    for (var t3 = 0; t3 < targets.length; t3++) targets[t3].classList.add('in');
    for (var t4 = 0; t4 < shotHosts.length; t4++) revealShots(shotHosts[t4]);
  }

  /* counters */
  var counted = false;
  function runCounters() {
    if (counted) return;
    counted = true;
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var t = parseInt(el.getAttribute('data-count'), 10) || 0;
      var suffix = t >= 20 ? '+' : '';
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / 1300);
        el.textContent = Math.round(t * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  var stats = document.querySelector('.hero__stats');
  if (stats && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (en) { if (en.isIntersecting) { runCounters(); o.disconnect(); } });
    }, { threshold: 0.3 }).observe(stats);
  } else { runCounters(); }

  /* parallax on project shots */
  var pxItems = [].slice.call(document.querySelectorAll('[data-parallax]'));
  var reduce = motionOff;
  function parallax() {
    if (staticMode || !pxItems.length) return;
    var vh = window.innerHeight;
    pxItems.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh + 120 && r.bottom > -120) el.classList.add('in');
      if (reduce) return;
      if (r.bottom < -200 || r.top > vh + 200) return;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
      var off = (r.top + r.height / 2 - vh / 2) * -speed;
      el.style.transform = 'translate3d(0,' + off.toFixed(2) + 'px,0)';
    });
  }

  /* nav spy */
  var secs = ['work', 'about', 'skills', 'experience', 'contact'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var navLinks = document.querySelectorAll('.nav a');
  function spy() {
    if (!secs.length) return;
    var pos = (window.scrollY || 0) + window.innerHeight * 0.3;
    var act = null;
    secs.forEach(function (s) { if (s.offsetTop <= pos) act = s.id; });
    navLinks.forEach(function (a) {
      a.classList.toggle('on', act !== null && a.getAttribute('href') === '#' + act);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();


  /* hero: orbital energy core + starfield */
  (function () {
    var cv = document.getElementById('hvCanvas');
    var sv = null;
    var hv = document.getElementById('hv');
    var hero = document.querySelector('.hero');
    var tiltEl = document.getElementById('hvTilt');
    if (!cv || !hero) return;
    var small = window.matchMedia && window.matchMedia('(max-width:719px)').matches;
    var fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    var cx2 = cv.getContext('2d'), sx = null;
    var LIME = '215,255,62', VIO = '179,157,255';
    var W = 0, H = 0, SW = 0, SH = 0, dpr = 1;
    var NP = small ? 170 : 430, NS = small ? 46 : 120;
    var parts = [], stars = [], shoot = null, nextShoot = 3;
    var i;
    for (i = 0; i < NP; i++) {
      var r = 0.52 + Math.pow(Math.random(), 1.4) * 0.55;
      parts.push({ a: Math.random() * 6.283, r: r, h: (Math.random() - 0.5) * 0.09, v: 0.42 / Math.pow(r, 1.5), s: 0.8 + Math.random() * 1.7, c: Math.random() < 0.08 ? VIO : (Math.random() < 0.12 ? '255,255,255' : LIME) });
    }
    for (i = 0; i < NS; i++) stars.push({ x: Math.random(), y: Math.random(), d: 0.25 + Math.random() * 0.75, p: Math.random() * 6.283, c: Math.random() < 0.18 ? LIME : '255,255,255' });
    var SYS = [
      { tx: 1.05, tz: -0.32 },
      { tx: 1.05, tz: -0.32 },
      { tx: 0.45, tz: 0.7 },
      { tx: 1.38, tz: 0.15 }
    ];
    var RING = [null, 1.0, 1.22, 1.42];
    var PL = [
      { sys: 1, a: 0.5, v: 0.32, l: 'WordPress', s: 4.2 },
      { sys: 1, a: 3.6, v: 0.32, l: 'PHP', s: 3.2 },
      { sys: 2, a: 1.9, v: -0.24, l: 'REST API', s: 3.6 },
      { sys: 2, a: 5.0, v: -0.24, l: 'ACF', s: 3 },
      { sys: 3, a: 2.6, v: 0.18, l: 'Polylang', s: 3.4 },
      { sys: 3, a: 5.8, v: 0.18, l: 'JavaScript', s: 3.2 }
    ];
    var mx = 0, my = 0, gx = 0, gy = 0, kick = 0, waves = [], tAcc = 0, last = 0, onscreen = true, running = true, raf = 0, frameSkip = 0;
    var heroPX = 0, heroPY = 0;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      var b = cv.getBoundingClientRect();
      W = Math.max(1, b.width); H = Math.max(1, b.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      var hb = hero.getBoundingClientRect();
      SW = hb.width; SH = hb.height;
      if (sv) { sv.width = Math.round(SW * dpr); sv.height = Math.round(SH * dpr); }
    }
    function proj(x, y, z, sys, R) {
      var s = SYS[sys], ct = Math.cos(s.tx), st = Math.sin(s.tx), cz = Math.cos(s.tz), sz = Math.sin(s.tz);
      var y1 = y * ct - z * st, z1 = y * st + z * ct;
      var x2 = x * cz - y1 * sz, y2 = x * sz + y1 * cz;
      var cyy = Math.cos(gy), syy = Math.sin(gy), cxx = Math.cos(gx), sxx = Math.sin(gx);
      var x3 = x2 * cyy + z1 * syy, z3 = -x2 * syy + z1 * cyy;
      var y4 = y2 * cxx - z3 * sxx, z4 = y2 * sxx + z3 * cxx;
      var k = 3.2 / (3.2 + z4);
      return { x: W / 2 + x3 * R * k, y: H * 0.5 + y4 * R * k, z: z4, k: k };
    }
    function glow(c, x, y, r, col, a) {
      var g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
    }
    function drawCore(t) {
      var R = Math.min(W, H * 1.08) * 0.3;
      var c = cx2;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, W, H);
      c.globalCompositeOperation = 'lighter';
      glow(c, W * 0.62, H * 0.38, R * 1.5, VIO, 0.07);
      var pulse = 1 + 0.05 * Math.sin(t * 2.1) + kick * 0.25;
      var q, p, j;
      var front = [];
      /* orbit rings */
      for (q = 1; q < 4; q++) {
        c.lineWidth = 1;
        for (j = 0; j < 72; j++) {
          var a0 = j / 72 * 6.283, a1 = (j + 1) / 72 * 6.283;
          var p0 = proj(Math.cos(a0) * RING[q], 0, Math.sin(a0) * RING[q], q, R), p1 = proj(Math.cos(a1) * RING[q], 0, Math.sin(a1) * RING[q], q, R);
          var al = (p0.z < 0 ? 0.3 : 0.09);
          c.strokeStyle = 'rgba(' + LIME + ',' + al + ')';
          c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); c.stroke();
        }
      }
      /* back half of disk */
      for (j = 0; j < parts.length; j++) {
        p = parts[j];
        var rr = p.r * (1 + kick * 0.3 * Math.sin(p.a * 3 + t * 6));
        var pp = proj(Math.cos(p.a) * rr, p.h, Math.sin(p.a) * rr, 0, R);
        var dep = Math.max(0.15, Math.min(1, 0.65 - pp.z * 0.35));
        pp.pa = p; pp.dep = dep;
        if (pp.z >= 0) { c.fillStyle = 'rgba(' + p.c + ',' + (dep * 0.9).toFixed(3) + ')'; c.beginPath(); c.arc(pp.x, pp.y, p.s * pp.k * 0.9, 0, 6.283); c.fill(); }
        else front.push(pp);
      }
      /* planets behind */
      var pls = [];
      for (j = 0; j < PL.length; j++) {
        var P = PL[j], ang = P.a;
        var pr = proj(Math.cos(ang) * RING[P.sys], 0, Math.sin(ang) * RING[P.sys], P.sys, R);
        pr.P = P; pls.push(pr);
        for (var tr = 1; tr <= 9; tr++) {
          var ta = ang - Math.sign(P.v) * tr * 0.05;
          var tp = proj(Math.cos(ta) * RING[P.sys], 0, Math.sin(ta) * RING[P.sys], P.sys, R);
          c.fillStyle = 'rgba(' + LIME + ',' + ((1 - tr / 10) * 0.4).toFixed(3) + ')';
          c.beginPath(); c.arc(tp.x, tp.y, P.s * tp.k * (1 - tr / 12), 0, 6.283); c.fill();
        }
      }
      function drawPlanet(pr) {
        var P = pr.P, s = P.s * pr.k * (pulse > 1.2 ? 1.2 : 1);
        glow(c, pr.x, pr.y, s * 5, LIME, 0.35);
        c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.arc(pr.x, pr.y, s, 0, 6.283); c.fill();
      }
      for (j = 0; j < pls.length; j++) if (pls[j].z >= 0) drawPlanet(pls[j]);
      /* shockwaves */
      for (j = waves.length - 1; j >= 0; j--) {
        var w = waves[j]; w.t += 1;
        var rad = R * (0.2 + w.t * 0.035), al2 = Math.max(0, 1 - w.t / 48);
        if (al2 <= 0) { waves.splice(j, 1); continue; }
        c.strokeStyle = 'rgba(' + LIME + ',' + (al2 * 0.7).toFixed(3) + ')'; c.lineWidth = 1.5;
        c.beginPath(); c.arc(W / 2, H * 0.5, rad, 0, 6.283); c.stroke();
      }
      /* core */
      glow(c, W / 2, H * 0.5, R * 0.95 * pulse, LIME, 0.22);
      glow(c, W / 2, H * 0.5, R * 0.5 * pulse, LIME, 0.55);
      var fl = 0.25 + 0.1 * Math.sin(t * 5);
      var lg = c.createLinearGradient(W / 2 - R * 1.7, 0, W / 2 + R * 1.7, 0);
      lg.addColorStop(0, 'rgba(' + LIME + ',0)'); lg.addColorStop(0.5, 'rgba(255,255,255,' + fl + ')'); lg.addColorStop(1, 'rgba(' + LIME + ',0)');
      c.fillStyle = lg; c.fillRect(W / 2 - R * 1.7, H * 0.5 - 0.6, R * 3.4, 1.2);
      var cg = c.createRadialGradient(W / 2 - R * 0.05, H * 0.5 - R * 0.06, 0, W / 2, H * 0.5, R * 0.2 * pulse);
      cg.addColorStop(0, 'rgba(255,255,255,1)'); cg.addColorStop(0.45, 'rgba(' + LIME + ',1)'); cg.addColorStop(1, 'rgba(' + LIME + ',.0)');
      c.fillStyle = cg; c.beginPath(); c.arc(W / 2, H * 0.5, R * 0.2 * pulse, 0, 6.283); c.fill();
      /* front half of disk */
      for (j = 0; j < front.length; j++) {
        pp = front[j];
        c.fillStyle = 'rgba(' + pp.pa.c + ',' + Math.min(1, pp.dep * 1.1).toFixed(3) + ')';
        c.beginPath(); c.arc(pp.x, pp.y, pp.pa.s * pp.k * 1.15, 0, 6.283); c.fill();
      }
      for (j = 0; j < pls.length; j++) if (pls[j].z < 0) drawPlanet(pls[j]);
      /* labels */
      c.globalCompositeOperation = 'source-over';
      c.font = '500 ' + (small ? 9 : 10.5) + 'px JetBrains Mono, monospace';
      c.textBaseline = 'middle';
      for (j = 0; j < pls.length; j++) {
        pr = pls[j];
        var la = Math.max(0.25, Math.min(1, 0.7 - pr.z * 0.9));
        c.fillStyle = 'rgba(' + (pr.z < 0 ? LIME : '170,170,176') + ',' + la.toFixed(2) + ')';
        var flip = pr.x > W - 95; c.textAlign = flip ? 'right' : 'left'; c.fillText(pr.P.l.toUpperCase(), pr.x + (flip ? -11 : 11) * pr.k, pr.y - 11 * pr.k); c.textAlign = 'left';
      }
    }
    function drawStars(t, dt) {
      if (!sx) return;
      var c = sx;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, SW, SH);
      var k, s;
      for (k = 0; k < stars.length; k++) {
        s = stars[k];
        s.x -= dt * 0.004 * s.d; if (s.x < 0) s.x += 1;
        var x = s.x * SW - heroPX * s.d * 18, y = s.y * SH - heroPY * s.d * 12;
        var tw = 0.55 + 0.45 * Math.sin(t * (1 + s.d * 2) + s.p);
        c.fillStyle = 'rgba(' + s.c + ',' + (s.d * tw * 0.85).toFixed(3) + ')';
        var sz = 0.5 + s.d * 1.3;
        c.fillRect(x, y, sz, sz);
      }
      if (!shoot) { nextShoot -= dt; if (nextShoot < 0) { shoot = { x: SW * (0.35 + Math.random() * 0.6), y: SH * Math.random() * 0.35, t: 0 }; nextShoot = 4 + Math.random() * 6; } }
      else {
        shoot.t += dt; var sp = shoot.t / 0.8;
        if (sp >= 1) shoot = null; else {
          var hx = shoot.x - sp * 340, hy = shoot.y + sp * 150;
          var g = c.createLinearGradient(hx, hy, hx + 110, hy - 48);
          g.addColorStop(0, 'rgba(' + LIME + ',' + (1 - sp).toFixed(2) + ')'); g.addColorStop(1, 'rgba(' + LIME + ',0)');
          c.strokeStyle = g; c.lineWidth = 1.4; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + 110, hy - 48); c.stroke();
        }
      }
    }
    function step(ts) {
      raf = 0;
      if (!running || !onscreen) return;
      var t = ts / 1000, dt = Math.min(0.05, last ? t - last : 0.016);
      if (small) { frameSkip += dt; if (frameSkip < 0.033) { raf = requestAnimationFrame(step); return; } dt = frameSkip; frameSkip = 0; }
      last = t;
      var tmx = fine ? mx : 0.35 * Math.sin(t * 0.35), tmy = fine ? my : 0.25 * Math.cos(t * 0.3);
      gy += ((t * 0.12 + tmx * 0.55) - gy) * Math.min(1, dt * 3);
      gx += ((tmy * 0.4 - 0.1) - gx) * Math.min(1, dt * 3);
      kick = Math.max(0, kick - dt * 1.8);
      var j;
      for (j = 0; j < parts.length; j++) parts[j].a += parts[j].v * dt;
      for (j = 0; j < PL.length; j++) PL[j].a += PL[j].v * dt;
      drawCore(t); drawStars(t, dt);
      tAcc += dt;
      if (tiltEl && tAcc > 0.15) { tAcc = 0; var dy = ((gx + 0.1) * 57.3), dx = ((tmx) * 31); tiltEl.textContent = 'tilt ' + (dx >= 0 ? '+' : '') + dx.toFixed(1) + ' / ' + (dy >= 0 ? '+' : '') + dy.toFixed(1); }
      raf = requestAnimationFrame(step);
    }
    function kickoff() { if (!raf && running && onscreen) { last = 0; raf = requestAnimationFrame(step); } }
    size();
    window.addEventListener('resize', function () { size(); if (staticMode || reduce) { drawCore(2); drawStars(2, 0); } }, { passive: true });
    if (staticMode || reduce) {
      gy = 0.5; gx = 0.1;
      var go = function () { size(); drawCore(2); drawStars(2, 0); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
      go();
      return;
    }
    if (fine) hero.addEventListener('pointermove', function (e) {
      var b = hv.getBoundingClientRect();
      mx = Math.max(-1.3, Math.min(1.3, ((e.clientX - (b.left + b.width / 2)) / (b.width / 2))));
      my = Math.max(-1.3, Math.min(1.3, ((e.clientY - (b.top + b.height / 2)) / (b.height / 2))));
      var hb = hero.getBoundingClientRect();
      heroPX = (e.clientX - hb.left) / hb.width - 0.5; heroPY = (e.clientY - hb.top) / hb.height - 0.5;
    });
    hv.addEventListener('pointerdown', function () { kick = 1; waves.push({ t: 0 }); });
    document.addEventListener('visibilitychange', function () { running = !document.hidden; kickoff(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; kickoff(); }, { threshold: 0 }).observe(hero);
    }
    kickoff();
  })();

  /* pointer effects (fine pointers only) */
  (function () {
    if (staticMode || reduce || !window.matchMedia || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var hero = document.querySelector('.hero');
    var win = document.getElementById('hvWin');
    var hv = document.getElementById('hv');
    if (hero) hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
      if (win && hv) {
        var b = hv.getBoundingClientRect();
        var nx = ((e.clientX - b.left) / b.width - 0.5) * 2;
        var ny = ((e.clientY - b.top) / b.height - 0.5) * 2;
        nx = Math.max(-1.4, Math.min(1.4, nx)); ny = Math.max(-1.4, Math.min(1.4, ny));
        win.style.setProperty('--ry', (nx * 5).toFixed(2) + 'deg');
        win.style.setProperty('--rx', (-ny * 4).toFixed(2) + 'deg');
      }
    });
    if (hero) hero.addEventListener('pointerleave', function () {
      if (win) { win.style.setProperty('--ry', '0deg'); win.style.setProperty('--rx', '0deg'); }
    });
    [].forEach.call(document.querySelectorAll('.shot'), function (sh) {
      sh.addEventListener('pointermove', function (e) {
        var r = sh.getBoundingClientRect();
        sh.style.setProperty('--px', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
        sh.style.setProperty('--py', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
      });
    });
    [].forEach.call(document.querySelectorAll('.btn,.top__cta,.lang,.case__go'), function (m) {
      m.addEventListener('pointermove', function (e) {
        var r = m.getBoundingClientRect();
        m.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1) + 'px';
      });
      m.addEventListener('pointerleave', function () { m.style.translate = ''; });
    });
  })();

  /* band reacts to scroll speed */
  (function () {
    var band = document.querySelector('.band');
    if (!band || staticMode || reduce) return;
    var lastY = window.scrollY, v = 0, raf = 0;
    function loop() {
      v *= 0.9;
      band.style.setProperty('--sk', (Math.max(-9, Math.min(9, v))).toFixed(2) + 'deg');
      if (Math.abs(v) > 0.05) raf = requestAnimationFrame(loop); else { raf = 0; band.style.setProperty('--sk', '0deg'); }
    }
    window.addEventListener('scroll', function () {
      var y = window.scrollY; v += (y - lastY) * -0.06; lastY = y;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
  })();

  /* ===== space experience: cosmos, sectors, scroll storytelling ===== */
  (function () {
    var small = window.matchMedia && window.matchMedia('(max-width:719px)').matches;
    var fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    var still = staticMode || reduce;
    var cc = document.getElementById('cosmos');
    var ctx = cc ? cc.getContext('2d') : null;
    var W = 0, H = 0, dpr = 1, stars = [], i;
    var v = 0, vt = 0, lastY = window.scrollY || 0, warp = 0, warpDir = 1, mx = 0, my = 0, comet = null, nextComet = 5;
    var NS = small ? 70 : 170;
    for (i = 0; i < NS; i++) stars.push({ x: Math.random(), y: Math.random(), d: 0.15 + Math.random() * 0.85, p: Math.random() * 6.283, c: Math.random() < 0.15 ? '215,255,62' : (Math.random() < 0.1 ? '179,157,255' : '255,255,255') });
    function size() {
      if (!cc) return;
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      W = window.innerWidth; H = window.innerHeight;
      cc.width = Math.round(W * dpr); cc.height = Math.round(H * dpr);
    }
    function paint(t, dt) {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var sy0 = window.scrollY || 0;
      for (var k = 0; k < stars.length; k++) {
        var s = stars[k];
        var y = (((s.y * H - sy0 * s.d * 0.35) % H) + H) % H;
        var x = s.x * W + mx * s.d * 14;
        var tw = 0.55 + 0.45 * Math.sin(t * (0.8 + s.d * 2) + s.p);
        var a = s.d * tw * 0.9;
        var L = Math.min(190, Math.abs(v) * s.d * 2.4);
        if (L > 2.5) {
          var dir = v > 0 ? 1 : -1;
          var g = ctx.createLinearGradient(x, y, x, y + dir * L);
          g.addColorStop(0, 'rgba(' + s.c + ',' + Math.min(1, a + 0.25).toFixed(2) + ')'); g.addColorStop(1, 'rgba(' + s.c + ',0)');
          ctx.strokeStyle = g; ctx.lineWidth = 0.6 + s.d * 1.1;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + dir * L); ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(' + s.c + ',' + a.toFixed(3) + ')';
          var z = 0.6 + s.d * 1.5; ctx.fillRect(x, y, z, z);
        }
      }
      if (dt) {
        if (!comet) { nextComet -= dt; if (nextComet < 0) { comet = { x: W * (0.4 + Math.random() * 0.6), y: H * Math.random() * 0.4, t: 0 }; nextComet = 6 + Math.random() * 8; } }
        else {
          comet.t += dt; var pr = comet.t / 0.9;
          if (pr >= 1) comet = null; else {
            var hx = comet.x - pr * 420, hy = comet.y + pr * 190;
            var gg = ctx.createLinearGradient(hx, hy, hx + 140, hy - 63);
            gg.addColorStop(0, 'rgba(215,255,62,' + (1 - pr).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(215,255,62,0)');
            ctx.strokeStyle = gg; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 140, hy - 63); ctx.stroke();
          }
        }
      }
    }
    var lastT = 0, acc = 0, raf = 0, runningC = true;
    function loop(ts) {
      raf = 0;
      if (!runningC) return;
      var t = ts / 1000, dt = Math.min(0.06, lastT ? t - lastT : 0.016); lastT = t;
      if (small) { acc += dt; if (acc < 0.033) { raf = requestAnimationFrame(loop); return; } dt = acc; acc = 0; }
      if (warp > 0) { v = Math.max(Math.abs(v), warp * 85) * warpDir; warp = Math.max(0, warp - dt * 1.15); }
      else { v += (vt - v) * 0.25; }
      vt *= 0.8;
      paint(t, dt);
      raf = requestAnimationFrame(loop);
    }
    size();
    window.addEventListener('resize', function () { size(); if (still) paint(2, 0); }, { passive: true });
    if (still) { paint(2, 0); } else {
      document.addEventListener('visibilitychange', function () { runningC = !document.hidden; if (runningC && !raf) raf = requestAnimationFrame(loop); });
      raf = requestAnimationFrame(loop);
    }

    /* sector tracking, HUD, scramble */
    var ids = ['top', 'work', 'about', 'skills', 'experience', 'contact'];
    var secEls = ids.map(function (id) { return document.getElementById(id); });
    var dots = [].slice.call(document.querySelectorAll('.dots a'));
    var hudS = document.getElementById('hudSector'), hudC = document.getElementById('hudClock');
    var curSec = '';
    function scramble(el, text) {
      if (!el) return;
      clearInterval(el._t);
      if (still || root.lang === 'ar') { el.textContent = text; return; }
      var chars = '01<>/#+*=', f = 0, F = 12;
      el._t = setInterval(function () {
        f++;
        var keep = Math.floor(f / F * text.length), out = '';
        for (var q = 0; q < text.length; q++) out += (q < keep || text.charAt(q) === ' ') ? text.charAt(q) : chars.charAt(Math.floor(Math.random() * chars.length));
        el.textContent = out;
        if (f >= F) { clearInterval(el._t); el.textContent = text; }
      }, 60);
    }
    function sectorName(id) {
      var d = document.querySelector('.dots a[data-sec="' + id + '"] span');
      return d ? d.textContent : id;
    }
    var t0 = Date.now();
    if (hudC) setInterval(function () {
      var s = Math.floor((Date.now() - t0) / 1000), m = Math.floor(s / 60);
      hudC.textContent = 'T+' + ('0' + m).slice(-2) + ':' + ('0' + (s % 60)).slice(-2);
    }, 1000);

    /* about statement: words ignite with scroll */
    var big = document.querySelector('.about__big'), words = [];
    function setupWords() {
      curSec = '';
      if (!big || still) return;
      var txt = big.textContent.replace(/\s+/g, ' ').trim();
      big.textContent = '';
      words = txt.split(' ').map(function (w) {
        var sp = document.createElement('span'); sp.className = 'w'; sp.textContent = w;
        big.appendChild(sp); big.appendChild(document.createTextNode(' ')); return sp;
      });
      frame();
    }
    window.__fam_after = setupWords;


    /* project scenes: scroll-scrubbed stage with per-project transitions */
    var scenes = [].slice.call(document.querySelectorAll('.scene')).map(function (el) {
      return { el: el, grid: el.querySelector('.scene__grid'), stage: el.querySelector('.scene__stage'), figs: [].slice.call(el.querySelectorAll('.view')), tabs: [].slice.call(el.querySelectorAll('.scene__tabs button')), step: el.querySelector('.win__step'), pip: el.querySelector('.win__pip'), idx: -1, started: false };
    });
    var stickyMQ = window.matchMedia ? window.matchMedia('(min-width:900px)') : { matches: false };
    function setIdx(sc, i) {
      if (i === sc.idx) return;
      sc.idx = i;
      if (sc.pip) sc.pip.style.transform = 'translateX(' + (i * 16) + 'px)';
      for (var q = 0; q < sc.figs.length; q++) {
        sc.figs[q].classList.toggle('on', q === i);
        sc.figs[q].classList.toggle('past', q < i);
        if (sc.pfigs) { sc.pfigs[q].classList.toggle('on', q === i); sc.pfigs[q].classList.toggle('past', q < i); }
        sc.tabs[q].classList.toggle('on', q === i);
        sc.tabs[q].setAttribute('aria-pressed', q === i ? 'true' : 'false');
      }
      if (sc.step) sc.step.textContent = '0' + (i + 1) + ' / 0' + sc.figs.length;
    }
    scenes.forEach(function (sc) {
      sc.tabs.forEach(function (tb, k) {
        tb.addEventListener('click', function () {
          if (stickyMQ.matches && !orbitOn) {
            var gr = sc.grid.getBoundingClientRect(), range = gr.height - sc.stage.offsetHeight;
            var top = gr.top + (window.scrollY || 0) + ((k + 0.5) / sc.figs.length) * range - 86;
            window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
          } else { sc.started = true; setIdx(sc, k); window.__famGrace = Date.now() + 20000; }
        });
      });
      if (still) { sc.started = true; setIdx(sc, 0); }
    });
    var orbitOn = false;
    function updateScenes(vh) {
      if (orbitOn) return;
      for (var s = 0; s < scenes.length; s++) {
        var sc = scenes[s], r = sc.grid.getBoundingClientRect();
        if (!sc.started && r.top < vh * 0.82 && r.bottom > 0) { sc.started = true; setIdx(sc, 0); }
        if (sc.started && stickyMQ.matches) {
          var range = Math.max(1, r.height - sc.stage.offsetHeight);
          var p = Math.max(0, Math.min(0.9999, (86 - r.top) / range));
          setIdx(sc, Math.floor(p * sc.figs.length));
        }
      }
    }


    /* planetary orbit: each sphere is one project */
    (function () {
      if (scenes.length < 2) return;
      var work = document.getElementById('work'), first = scenes[0].el, n = scenes.length;
      var orbit = document.createElement('div'); orbit.className = 'orbit';
      var sceneEl = document.createElement('div'); sceneEl.className = 'orbit__scene'; sceneEl.setAttribute('role', 'group');
      var panels = document.createElement('div'); panels.className = 'orbit__panels';
      first.parentNode.insertBefore(orbit, first);
      orbit.appendChild(sceneEl); orbit.appendChild(panels);
      var sun = document.createElement('i'); sun.className = 'orbit__sun'; sun.setAttribute('aria-hidden', 'true');
      var rings = [1.14, 1, 0.5].map(function (k, q) { var r = document.createElement('i'); r.className = 'orbit__ring orbit__ring--' + q; r.setAttribute('aria-hidden', 'true'); r.setAttribute('data-k', k); sceneEl.appendChild(r); return r; });
      sceneEl.appendChild(sun);
      var beam = document.createElement('i'); beam.className = 'orbit__beam'; beam.setAttribute('aria-hidden', 'true'); sceneEl.appendChild(beam);
      var planets = scenes.map(function (sc, i) {
        var name = sc.el.querySelector('h3').textContent;
        var p = document.createElement('button'); p.type = 'button'; p.className = 'planet';
        p.setAttribute('data-enter', sc.el.getAttribute('data-enter'));
        p.style.setProperty('--acc', sc.el.style.getPropertyValue('--acc'));
        var body = document.createElement('span'); body.className = 'planet__body';
        sc.pfigs = sc.figs.map(function (f) {
          var im = f.querySelector('img'), fg = document.createElement('span'); fg.className = 'pv';
          var c = document.createElement('img'); c.src = im.currentSrc || im.src; c.alt = ''; c.setAttribute('aria-hidden', 'true'); c.decoding = 'async'; c.draggable = false;
          fg.appendChild(c); body.appendChild(fg); return fg;
        });
        var shade = document.createElement('span'); shade.className = 'planet__shade'; body.appendChild(shade);
        var halo = document.createElement('span'); halo.className = 'planet__halo'; halo.setAttribute('aria-hidden', 'true');
        var lab = document.createElement('span'); lab.className = 'planet__name mono'; lab.innerHTML = '<b>0' + (i + 1) + '</b> ' + name;
        p.appendChild(halo); p.appendChild(body); p.appendChild(lab);
        p.setAttribute('aria-label', name + ' (' + (i + 1) + '/' + n + ')');
        p.addEventListener('click', function () { if (i === a) return; grace(); go(i); });
        sceneEl.appendChild(p);
        /* panel: reuse the article for details; its window stage is replaced by the sphere */
        var st = sc.el.querySelector('.scene__stage'), tabs = sc.el.querySelector('.scene__tabs'), info = sc.el.querySelector('.scene__info');
        info.insertBefore(tabs, info.querySelector('.scene__cta'));
        var tw = document.createElement('div'); tw.className = 'scene__text';
        tw.appendChild(sc.el.querySelector('.case__head')); tw.appendChild(info); sc.el.appendChild(tw);
        panels.appendChild(sc.el);
        return p;
      });
      var prev = document.createElement('button'), next = document.createElement('button');
      prev.type = next.type = 'button'; prev.className = 'orbit__arr orbit__arr--prev'; next.className = 'orbit__arr orbit__arr--next';
      prev.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
      next.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
      sceneEl.appendChild(prev); sceneEl.appendChild(next);
      var rtl = function () { return document.documentElement.getAttribute('dir') === 'rtl'; };
      function lbl() {
        var ar = document.documentElement.getAttribute('lang') === 'ar';
        prev.setAttribute('aria-label', ar ? 'المشروع السابق' : 'Previous project');
        next.setAttribute('aria-label', ar ? 'المشروع التالي' : 'Next project');
        sceneEl.setAttribute('aria-label', ar ? 'مدار المشاريع' : 'Project orbit');
      }
      var W = 0, H = 0, D = 0, rx = 0, ry = 0, cx = 0, cy = 0;
      function layout() {
        W = sceneEl.clientWidth || 600; D = Math.min(150, W * 0.26);
        rx = (W / 2 - D * 0.3) / 0.87; ry = rx * 0.24; cy = ry * 0.5 + D * 0.3 + 20; H = Math.round(cy + ry + D / 2 + 34); cx = W / 2;
        sceneEl.style.height = H + 'px';
        rings.forEach(function (r) { var k = +r.getAttribute('data-k'); r.style.width = (2 * rx * k) + 'px'; r.style.height = (2 * ry * k) + 'px'; r.style.left = (cx - rx * k) + 'px'; r.style.top = (cy - ry * k) + 'px'; });
        sun.style.left = (cx - 28) + 'px'; sun.style.top = (cy - 28) + 'px';
        var stg = orbit.querySelector('.case.is-cur .scene__stage'), sw = (stg && stg.clientWidth) || W, bw = Math.min(W, sw) * 0.94, bh = Math.max(40, cy + ry - D * 0.5 + 6);
        beam.style.width = bw + 'px'; beam.style.height = bh + 'px'; beam.style.left = (cx - bw / 2) + 'px';
        var pw = Math.min(50, (D * 0.7 / bw) * 100); beam.style.clipPath = 'polygon(0 0,100% 0,' + (50 + pw / 2) + '% 100%,' + (50 - pw / 2) + '% 100%)';
        draw();
      }
      var a = 0, phi = 90, target = 90, raf = 0, dt = 0, DRIFT = 17, dRaf = 0, dLast = 0, dVis = true;
      function dLoop(ts) {
        dRaf = 0; if (reduce || !dVis || document.hidden) return;
        if (dLast) dt += Math.min(0.1, (ts - dLast) / 1000); dLast = ts;
        if (!raf) draw(); dRaf = requestAnimationFrame(dLoop);
      }
      function dStart() { if (!dRaf && !reduce && dVis && !document.hidden) { dLast = 0; dRaf = requestAnimationFrame(dLoop); } }
      document.addEventListener('visibilitychange', dStart);
      if (window.IntersectionObserver) new IntersectionObserver(function (es) { dVis = es[0].isIntersecting; dStart(); }, { threshold: 0 }).observe(sceneEl);
      dStart();
      function draw() {
        var d = rtl() ? -1 : 1;
        for (var i = 0; i < n; i++) {
          var dv = reduce ? 0 : DRIFT * (i === a ? 0.3 : 1) * Math.sin(dt * (0.55 + 0.13 * i) + i * 2.1), th = (phi - 120 * i + dv) * Math.PI / 180, s = Math.sin(th), t = (s + 1) / 2;
          var u = Math.max(0, Math.min(1, (t - 0.72) / 0.28)); u = u * u * (3 - 2 * u); var sc = 0.58 + 0.42 * u, size = D * sc;
          var x = cx + d * rx * Math.cos(th), y = cy + ry * s;
          var p = planets[i];
          p.style.width = size + 'px'; p.style.height = size + 'px';
          p.style.transform = 'translate3d(' + (x - size / 2).toFixed(1) + 'px,' + (y - size / 2).toFixed(1) + 'px,0)';
          var z = Math.round(1000 + s * 100);
          if (z !== p._z) { p._z = z; p.style.zIndex = z; }
          var dep = t.toFixed(2);
          if (dep !== p._dep) { p._dep = dep; p.style.setProperty('--dep', dep); }
        }
      }
      var stLast = 0;
      function step(ts) {
        var diff = target - phi;
        if (Math.abs(diff) < 0.08) { phi = target; draw(); raf = 0; stLast = 0; return; }
        var k = 1;
        if (!reduce) {
          var now = ts || performance.now(), dtms = 16.7;
          if (stLast) { dtms = Math.min(64, now - stLast); }
          stLast = now;
          k = 1 - Math.pow(1 - 0.075, dtms / 16.7);
        }
        phi += diff * k; draw(); raf = requestAnimationFrame(step);
      }
      function render() {
        scenes.forEach(function (sc, i) {
          var on = i === a;
          sc.el.hidden = !on; sc.el.classList.toggle('is-cur', on);
          planets[i].classList.toggle('on', on); if (on) sceneEl.style.setProperty('--acc', sc.el.style.getPropertyValue('--acc'));
          if (on) planets[i].setAttribute('aria-current', 'true'); else planets[i].removeAttribute('aria-current');
        });
      }
      function flare() { beam.classList.remove('flare'); void beam.offsetWidth; beam.classList.add('flare'); }
      function go(i) {
        i = ((i % n) + n) % n; if (i === a) return;
        a = i; var t0 = 90 + 120 * a; t0 += 360 * Math.round((phi - t0) / 360); target = t0;
        render(); layout(); flare();
        var s2 = scenes[a];
        s2.figs.concat(s2.pfigs).forEach(function (f) { f.classList.remove('on', 'past'); });
        void s2.el.offsetWidth; s2.idx = -1; setIdx(s2, 0);
        s2.el.classList.remove('enter'); void s2.el.offsetWidth; s2.el.classList.add('enter');
        if (!raf) raf = requestAnimationFrame(step);
      }
      prev.addEventListener('click', function () { grace(); go(a - 1); });
      next.addEventListener('click', function () { grace(); go(a + 1); });
      orbit.addEventListener('keydown', function (e) {
        if (e.target.closest && e.target.closest('.scene__tabs')) { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; }
        if (e.key === 'ArrowRight') { grace(); go(a + (rtl() ? -1 : 1)); e.preventDefault(); }
        else if (e.key === 'ArrowLeft') { grace(); go(a + (rtl() ? 1 : -1)); e.preventDefault(); }
      });
      var sx = null, sy = 0;
      sceneEl.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
      sceneEl.addEventListener('pointerup', function (e) {
        if (sx === null) return; var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { grace(); go(a + ((dx < 0) !== rtl() ? 1 : -1)); }
      });
      sceneEl.addEventListener('pointercancel', function () { sx = null; });
      sceneEl.addEventListener('pointermove', function (e) {
        var r = sceneEl.getBoundingClientRect();
        sceneEl.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        sceneEl.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
      orbitOn = true; work.classList.add('orbit-on');
      scenes.forEach(function (sc) { sc.started = true; setIdx(sc, 0); });
      render(); lbl(); layout(); flare();
      scenes[0].el.classList.add('enter');
      window.addEventListener('resize', layout);
      new MutationObserver(function () { lbl(); layout(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
      if (window.ResizeObserver) new ResizeObserver(function () { if (sceneEl.clientWidth !== W) layout(); }).observe(sceneEl);

      /* idle auto-advance: one timer plays the current project's pages, then turns the orbit to the next project */
      var PAGE_DELAY = 5000, autoTimer = 0, autoHold = false, autoVisible = false;
      var fine = window.matchMedia ? window.matchMedia('(hover:hover) and (pointer:fine)').matches : true;
      function grace() { window.__famGrace = Date.now() + 20000; }
      function autoClear() { if (autoTimer) { clearTimeout(autoTimer); autoTimer = 0; } }
      function autoArm() {
        autoClear();
        if (reduce || autoHold || !autoVisible || document.hidden) return;
        autoTimer = setTimeout(tick, Math.max(PAGE_DELAY, (window.__famGrace || 0) - Date.now()));
      }
      function tick() {
        if (reduce || autoHold || !autoVisible || document.hidden) { autoArm(); return; }
        var sc = scenes[a];
        if (sc.idx < sc.figs.length - 1) { setIdx(sc, sc.idx + 1); }
        else { go(a + 1); }
        autoArm();
      }
      /* the projected screen itself flips to the next page of the same project */
      scenes.forEach(function (sc) {
        var vw = sc.el.querySelector('.win__view'); if (!vw) return;
        vw.setAttribute('role', 'button'); vw.setAttribute('tabindex', '0');
        function nextPage() { sc.started = true; setIdx(sc, (sc.idx + 1) % sc.figs.length); window.__famGrace = Date.now() + 20000; autoArm(); }
        vw.addEventListener('click', nextPage);
        vw.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); nextPage(); } });
      });
      scenes.forEach(function (sc) {
        var vw = sc.el.querySelector('.win__view'); if (!vw) return;
        vw.querySelectorAll('img').forEach(function (im) { im.draggable = false; });
        var sx0 = null, sy0 = 0, swiped = false;
        vw.addEventListener('pointerdown', function (e) { sx0 = e.clientX; sy0 = e.clientY; swiped = false; });
        vw.addEventListener('pointerup', function (e) {
          if (sx0 === null) return; var dx = e.clientX - sx0, dy = e.clientY - sy0; sx0 = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            swiped = true; var fwd = (dx < 0) !== rtl(); var n2 = sc.figs.length;
            sc.started = true; setIdx(sc, (sc.idx + (fwd ? 1 : -1) + n2) % n2); window.__famGrace = Date.now() + 20000; autoArm();
          }
        });
        vw.addEventListener('pointercancel', function () { sx0 = null; });
        vw.addEventListener('click', function (e) { if (swiped) { swiped = false; e.stopImmediatePropagation(); } }, true);
      });
      function pageLbl() { var ar = rtl(); scenes.forEach(function (sc) { var vw = sc.el.querySelector('.win__view'); if (vw) vw.setAttribute('aria-label', ar ? 'الصفحة التالية في المشروع' : 'Next page of this project'); }); }
      pageLbl(); new MutationObserver(pageLbl).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
      orbit.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' || fine) { autoHold = true; autoClear(); } });
      orbit.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' || fine) { autoHold = false; autoArm(); } });
      orbit.addEventListener('focusin', function () { if (fine) { autoHold = true; autoClear(); } else { autoArm(); } });
      orbit.addEventListener('focusout', function () { autoHold = false; autoArm(); });
      orbit.addEventListener('pointerdown', autoArm);
      orbit.addEventListener('click', autoArm);
      orbit.addEventListener('keydown', autoArm);
      document.addEventListener('visibilitychange', autoArm);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { autoVisible = es[0].isIntersecting; autoArm(); }, { threshold: 0.25 }).observe(orbit);
      } else { autoVisible = true; autoArm(); }
    })();

    /* scroll-driven frame */
    var shipTl = document.querySelector('.tl'), tlItems = [].slice.call(document.querySelectorAll('.tl__item'));
    var contact = document.getElementById('contact'), hero = document.querySelector('.hero');
    var spans = [].slice.call(document.querySelectorAll('.row dd span'));
    var queued = false;
    function frame() {
      queued = false;
      var vh = window.innerHeight, y = window.scrollY || 0, q;
      var act = ids[0], pos = y + vh * 0.38;
      for (q = 0; q < secEls.length; q++) if (secEls[q] && (q === 0 || secEls[q].offsetTop <= pos)) act = ids[q];
      if (act !== curSec) {
        curSec = act; root.setAttribute('data-sec', act);
        for (q = 0; q < dots.length; q++) dots[q].classList.toggle('on', dots[q].getAttribute('data-sec') === act);
        scramble(hudS, sectorName(act));
      }
      updateScenes(vh);
      if (hero) hero.style.setProperty('--hs', Math.min(1, y / (vh * 0.85)).toFixed(3));
      if (big && words.length) {
        var r = big.getBoundingClientRect();
        var p = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (vh * 0.45 + r.height * 0.5)));
        var n = Math.round(p * words.length);
        for (q = 0; q < words.length; q++) words[q].classList.toggle('lit', q < n);
      }
      if (shipTl) {
        var tr = shipTl.getBoundingClientRect();
        shipTl.style.setProperty('--sp', Math.max(0, Math.min(1, (vh * 0.62 - tr.top) / tr.height)).toFixed(3));
        for (q = 0; q < tlItems.length; q++) tlItems[q].classList.toggle('hit', tlItems[q].getBoundingClientRect().top < vh * 0.62);
      }
      if (contact) {
        var cr = contact.getBoundingClientRect();
        contact.style.setProperty('--cp', Math.max(0, Math.min(1, (vh - cr.top) / (vh * 0.9))).toFixed(3));
      }
    }
    function onS() {
      var yy = window.scrollY || 0;
      vt += (yy - lastY) * 0.9; vt = Math.max(-140, Math.min(140, vt)); lastY = yy;
      if (!queued) { queued = true; requestAnimationFrame(frame); }
    }
    window.addEventListener('scroll', onS, { passive: true });
    window.addEventListener('resize', onS, { passive: true });
    setupWords(); frame();

    /* warp flash on anchor navigation */
    var flash = document.createElement('div'); flash.className = 'warpflash'; document.body.appendChild(flash);
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a || still) return;
      var id = a.getAttribute('href').slice(1), el = id ? document.getElementById(id) : document.body;
      if (!el) return;
      warpDir = (el.getBoundingClientRect().top > 0) ? 1 : -1;
      warp = 1;
      flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
    });

    if (!fine || still) return;

    /* pointer: starfield parallax, reticle, project tilt, skill proximity */
    var cur = document.createElement('div'); cur.className = 'cur'; document.body.appendChild(cur);
    var cx = 0, cy = 0, tx = 0, ty = 0, curRaf = 0;
    function curLoop() {
      cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22;
      cur.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)';
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) curRaf = requestAnimationFrame(curLoop); else curRaf = 0;
    }
    var proxQ = false, px = 0, py = 0;
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; cur.classList.add('on');
      mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2;
      var hot = e.target.closest && e.target.closest('a,button,.win');
      cur.classList.toggle('hot', !!hot);
      if (!curRaf) curRaf = requestAnimationFrame(curLoop);
      px = e.clientX; py = e.clientY;
      if (!proxQ) { proxQ = true; requestAnimationFrame(function () {
        proxQ = false;
        for (var q2 = 0; q2 < spans.length; q2++) {
          var b = spans[q2].getBoundingClientRect();
          if (b.bottom < 0 || b.top > window.innerHeight) continue;
          var dx = px - (b.left + b.width / 2), dy = py - (b.top + b.height / 2);
          var near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 150);
          spans[q2].style.setProperty('--near', near.toFixed(2));
        }
      }); }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
    [].forEach.call(document.querySelectorAll('.win'), function (m) {
      var view = m.querySelector('.win__view');
      m.addEventListener('pointermove', function (e) {
        var r = m.getBoundingClientRect();
        m.style.setProperty('--cry', (((e.clientX - r.left) / r.width - 0.5) * 5).toFixed(2) + 'deg');
        m.style.setProperty('--crx', (-((e.clientY - r.top) / r.height - 0.5) * 3.5).toFixed(2) + 'deg');
        var vr = view.getBoundingClientRect();
        view.style.setProperty('--px', (((e.clientX - vr.left) / vr.width - 0.5) * 2).toFixed(3));
        view.style.setProperty('--py', (((e.clientY - vr.top) / vr.height - 0.5) * 2).toFixed(3));
      });
      m.addEventListener('pointerleave', function () { m.style.setProperty('--cry', '0deg'); m.style.setProperty('--crx', '0deg'); });
    });
    [].forEach.call(document.querySelectorAll('.case__media'), function (m) {
      m.addEventListener('pointermove', function (e) {
        var r = m.getBoundingClientRect();
        m.style.setProperty('--cry', (((e.clientX - r.left) / r.width - 0.5) * 6).toFixed(2) + 'deg');
        m.style.setProperty('--crx', (-((e.clientY - r.top) / r.height - 0.5) * 4).toFixed(2) + 'deg');
      });
      m.addEventListener('pointerleave', function () { m.style.setProperty('--cry', '0deg'); m.style.setProperty('--crx', '0deg'); });
    });
  })();

  try {
    var sy = window.sessionStorage.getItem('fe-scroll');
    if (sy !== null) {
      window.sessionStorage.removeItem('fe-scroll');
      var syv = parseInt(sy, 10) || 0;
      window.scrollTo(0, syv);
      onScroll();
    }
  } catch (e) {}

  var yr = document.getElementById('year');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
