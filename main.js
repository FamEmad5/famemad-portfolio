/* Fam Emad portfolio */
(function () {
  'use strict';

  var I18N = {
    en: {
      'nav.work': 'Work', 'nav.about': 'About', 'nav.skills': 'Skills', 'nav.experience': 'Experience', 'nav.contact': 'Contact',
      'hero.tag': 'Portfolio, 2026', 'hero.place': 'Cairo, Egypt', 'hero.open': 'Open for freelance',
      'hero.role1': 'WordPress', 'hero.role2': '& PHP developer',
      'hero.lead': 'I build multilingual WordPress sites and the custom code behind them: custom themes, custom plugins, and the logic that holds a site together.',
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
      'contact.eyebrow': 'Contact',
      'contact.l1': 'Have a site', 'contact.l2': 'that needs', 'contact.l3': 'doing properly?',
      'contact.phone': 'Phone / WhatsApp', 'contact.cv': 'CV', 'contact.cvfile': 'PDF, one page',
      'footer.built': 'Built by hand with HTML, CSS and JavaScript'
    },
    ar: {
      'nav.work': 'الأعمال', 'nav.about': 'عني', 'nav.skills': 'المهارات', 'nav.experience': 'الخبرة', 'nav.contact': 'تواصل',
      'hero.tag': 'بورتفوليو 2026', 'hero.place': 'القاهرة، مصر', 'hero.open': 'متاح لمشاريع فريلانس',
      'hero.role1': 'مطوّر ووردبريس', 'hero.role2': 'و PHP',
      'hero.lead': 'أبني مواقع ووردبريس متعددة اللغات، والكود المخصص اللي وراها: قوالب وإضافات مخصصة، والمنطق اللي ماسك الموقع من الأول للآخر.',
      'hero.cta1': 'شوف الأعمال', 'hero.cta2': 'حمّل السيرة', 'hero.scroll': 'انزل',
      'about.stat1': 'مشروع مكتمل', 'about.stat2': 'سنة خبرة في تطوير الويب', 'about.stat3': 'عميل سعيد',
      'work.eyebrow': 'أعمال مختارة', 'work.title': '3 مشاريع، 3 مشاكل اتحلّت',
      'work.lead': 'مواقع شغالة، اتبنت واتسلّمت من الأول للآخر. الصور من الموقع نفسه.',
      'work.built': 'اللي عملته', 'work.visit': 'زور الموقع',
      'p1.kicker': 'أدوية بيطرية · كتالوج منتجات',
      'p1.desc': 'كتالوج منتجات رقمي لشركة أدوية بيطرية: كل الأصناف، بفلترة، وطريق سهل من المنتج لمحادثة مع فريق البيع.',
      'p1.built': 'نظام فلترة مخصص بجافاسكريبت، وبيانات المنتجات المعقدة وراه على ACF، والموقع شغال بلغتين عن طريق Polylang.',
      'p2.kicker': 'خدمات تنظيف · حائل، السعودية',
      'p2.desc': 'موقع خدمي لشركة تنظيف، مبني عشان يظهر في البحث المحلي ويحوّل الزوار لاستفسارات.',
      'p2.built': 'هيكل نظيف سهل الأرشفة وأقسام تفاعلية خفيفة، عشان الصفحات تتأرشف صح وتفضل مقروءة على الموبايل.',
      'p3.kicker': 'تطبيق ويب بلغتين · فرنسا',
      'p3.desc': 'تطبيق ويب بالفرنسي والإنجليزي فيه أدوات ذكية بتساعد الزائر يوصف احتياجه قبل ما حد يكلّمه.',
      'p3.built': 'شات بوت مخصص بيحدد احتياجات العميل، ولوحة تحكم مخصصة الفريق بيدير بيها البيانات ورا التطبيق.',
      'about.eyebrow': 'نبذة',
      'about.big': 'باخد الفكرة اللي كبرت على بيئة بناء جاهزة وأبنيها صح.',
      'about.p1': 'أنا مطوّر ووردبريس و PHP. قوالب مخصصة، إضافات مخصصة، والمنطق اللي ماسك الموقع من الواجهة للباك إند.',
      'about.p2': 'أساسي جاي من معهد تكنولوجيا المعلومات (ITI) في مصر: هياكل البيانات، البرمجة كائنية التوجه، وواجهات REST API. عشان كده مش بوقف عند الأدوات الجاهزة، بكتب الكود اللي المشروع محتاجه فعلًا.',
      'about.p3': 'النتيجة موقع شكله حاد، وثابت تحت الضغط، وسهل على العميل يديره بعد التسليم.',
      'skills.eyebrow': 'المهارات', 'skills.title': 'العدّة',
      'skills.g1': 'أنظمة المحتوى والويب', 'skills.g2': 'البرمجة', 'skills.g3': 'الواجهة الأمامية', 'skills.g4': 'الواجهة الخلفية', 'skills.g5': 'الأدوات', 'skills.g6': 'كمان',
      'skills.responsive': 'تصميم متجاوب', 'skills.cpt': 'أنواع محتوى مخصصة', 'skills.themeplugin': 'قوالب وإضافات',
      'skills.seo': 'تحسين محركات البحث', 'skills.perf': 'أداء المواقع',
      'exp.eyebrow': 'الخبرة', 'exp.title': 'فين اشتغلت واتدربت',
      'exp.since': 'من 2024',
      'exp.job1': 'مطوّر ووردبريس · iLamp',
      'exp.job1desc': 'بناء وتخصيص وتحسين مواقع وإضافات ووردبريس: تطوير قوالب، WooCommerce، ومواقع متجاوبة صديقة لمحركات البحث.',
      'exp.job2': 'تدريب تطوير برمجيات · ITI',
      'exp.job2desc': 'معهد تكنولوجيا المعلومات، مصر. أساسيات البرمجة (OOP، هياكل البيانات، أنظمة التشغيل وتطوير الويب)، بعدها تدريب عملي على الواجهة والباك إند مطبّق على ووردبريس.',
      'exp.edu': 'التعليم', 'exp.degree': 'بكالوريوس علوم',
      'exp.langline': 'اللغات: العربية (اللغة الأم)، الإنجليزية (B2)، الألمانية (A2).',
      'contact.eyebrow': 'تواصل',
      'contact.l1': 'عندك موقع', 'contact.l2': 'محتاج يتعمل', 'contact.l3': 'صح؟',
      'contact.phone': 'تليفون / واتساب', 'contact.cv': 'السيرة', 'contact.cvfile': 'PDF صفحة واحدة',
      'footer.built': 'مبني بالإيد بـ HTML و CSS و JavaScript'
    }
  };
  var TITLES = { en: 'Fam Emad · WordPress & PHP Developer', ar: 'فام عماد · مطوّر ووردبريس و PHP' };

  var root = document.documentElement;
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
    try { localStorage.setItem('fam-lang', lang); } catch (e) {}
  }

  if (langBtn) langBtn.addEventListener('click', function () { applyLang(current === 'ar' ? 'en' : 'ar'); });
  var saved = null;
  try { saved = localStorage.getItem('fam-lang'); } catch (e) {}
  if (saved === 'ar' || (!saved && (navigator.language || '').indexOf('ar') === 0)) applyLang('ar');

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
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

  var yr = document.getElementById('year');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
