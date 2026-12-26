(function () {
  'use strict';

  const APPS = Array.isArray(window.SHADOW_APPS) ? window.SHADOW_APPS : [];
  const META = window.SHADOW_APPS_META || {
    brandName: 'Ejaba Tech',
    developerName: 'Shadow Agency',
    googlePlayName: 'Ejaba Tech',
    appStoreUrl: 'https://apps.apple.com/eg/developer/shadow-agency/id1789907104',
    googlePlayUrl: 'https://play.google.com/store/apps/developer?id=EJaba+Tech',
    whatsappNumber: '201140342525',
  };
  const TESTIMONIALS = Array.isArray(window.SHADOW_TESTIMONIALS) ? window.SHADOW_TESTIMONIALS : [];

  const INITIAL_VISIBLE = 12;

  const state = {
    lang: document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar',
    theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
    genre: 'ALL',
    search: '',
    sort: 'newest',
    showAll: false,
    quoteService: 'publish',
    quotePlatform: 'both',
    quoteNote: '',
  };

  const I18N = {
    ar: {
      pageTitle: 'Ejaba Tech — تطوير ونشر تطبيقات الموبايل على App Store و Google Play',
      navApps: 'أعمالنا',
      navServices: 'خدماتنا',
      navTestimonials: 'آراء العملاء',
      navFaq: 'الأسئلة الشائعة',
      navContact: 'تواصل معنا',
      navCta: 'ابدأ مشروعك',
      heroBadge: 'متاح لاستقبال مشاريع جديدة',
      heroTitle: 'نحوّل فكرتك إلى تطبيق <span class="gradient-text">منشور وناجح</span> على App Store وGoogle Play',
      heroSubtitle:
        'في <strong>Ejaba Tech</strong> نساعد الشركات ورواد الأعمال في تطوير، تجهيز، ورفع تطبيقات iOS وAndroid باحترافية عالية مع متابعة دقيقة لمتطلبات المراجعة حتى الإطلاق الرسمي.',
      heroWhatsapp: 'تواصل معنا واتساب',
      heroBrowse: 'تصفح أعمالنا',
      statAppsLabel: 'تطبيق على App Store',
      statGenresLabel: 'مجال وتخصص متنوع',
      statPlatformsLabel: 'تطوير ورفع متكامل',
      appsEyebrow: 'سابقة أعمالنا المباشرة',
      appsTitle: 'تطبيقات منشورة وشغّالة على المتاجر',
      appsSubtitle:
        'تصفح قائمة التطبيقات المرتبطة بحساب المطور على App Store، واستكشف التفاصيل ولقطات الشاشة وروابط المتاجر.',
      searchPlaceholder: 'ابحث باسم التطبيق، المجال، أو الوصف...',
      sortLabel: 'الترتيب',
      sortNewest: 'الأحدث نشراً',
      sortRating: 'الأعلى تقييماً',
      sortName: 'الاسم أ - ي',
      allCategory: 'الكل',
      resetFilters: 'إعادة ضبط البحث',
      emptyStateText: 'لم يتم العثور على تطبيقات مطابقة لبحثك.',
      detailsBtn: 'التفاصيل',
      appStoreBtn: 'App Store',
      googlePlayBtn: 'Google Play',
      showAllBtn: (n) => `عرض كل التطبيقات (${n})`,
      showLessBtn: 'عرض أقل',
      resultsCount: (shown, total) => `عرض ${shown} من أصل ${total} تطبيق`,
      servicesEyebrow: 'ماذا نقدم؟',
      servicesTitle: 'حلول متكاملة من الفكرة إلى المتجر',
      servicesSubtitle:
        'سواء كنت تبدأ تطبيقك الأول أو تبحث عن فريق موثوق لرفع تطبيقاتك وتحديثها، نوفر لك كل ما تحتاجه.',
      srv1Title: 'تطوير تطبيقات الموبايل',
      srv1Desc: 'تصميم وتنفيذ تطبيقات احترافية لنظامي iOS وAndroid بواجهات سريعة وتجربة مستخدم سلسة تناسب مشروعك.',
      srv2Title: 'الرفع على App Store وGoogle Play',
      srv2Desc: 'تجهيز ملفات البناء، الصور، الوصف، وسياسات الخصوصية ومتابعة المراجعة حتى قبول التطبيق ونشره رسمياً.',
      srv3Title: 'حسابات مطورين شركات والتوافق',
      srv3Desc: 'توفير حلول حسابات شركات موثوقة ومراجعة التوافق مع سياسات أبل وجوجل لتقليل احتمالية الرفض أو التعليق.',
      srv4Title: 'صيانة وتحديثات مستمرة',
      srv4Desc: 'دعم فني بعد الإطلاق، رفع الإصدارات الجديدة، وحل ملاحظات الأنظمة الحديثة على iOS وAndroid باستمرار.',
      testiEyebrow: 'شهادات نعتز بها',
      testiTitle: 'آراء عملائنا وشركاء النجاح',
      testiSubtitle: 'ثقة عملائنا في مصر وليبيا والخليج هي أكبر دليل على جودة الشغل والالتزام في المواعيد.',
      appBadgePrefix: 'تطبيق:',
      shareReviewCta: 'اشتغلت معانا قبل كده؟ شاركنا تقييمك',
      shareReviewWaText: 'أهلاً Ejaba Tech، حابب أشارك تقييمي لتجربتي معكم:\nاسم المشروع/التطبيق:\nتقييمي:',
      faqEyebrow: 'أسئلة متكررة',
      faqTitle: 'إجابات سريعة قبل ما تبدأ',
      faqSubtitle: 'أكثر الأسئلة اللي بتوصلنا من العملاء بخصوص رفع التطبيقات ومراجعتها على المتاجر.',
      ctaEyebrow: 'جاهز تبدأ؟',
      ctaTitle: 'جهّز طلبك في ثواني وابعته على واتساب',
      ctaSubtitle: 'اختار نوع الخدمة والمنصة، وهتفتحلك رسالة منظمة جاهزة على واتساب عشان نرد عليك فوراً بالتكلفة والمدة.',
      quoteServiceLabel: 'نوع الخدمة',
      quoteSrvPublish: 'رفع تطبيق جاهز',
      quoteSrvDevelop: 'تطوير تطبيق جديد',
      quoteSrvAccount: 'حساب شركة',
      quotePlatformLabel: 'المنصة المطلوبة',
      quotePlatBoth: 'App Store و Google Play',
      quotePlatIos: 'App Store فقط',
      quotePlatAndroid: 'Google Play فقط',
      quoteNoteLabel: 'اسم التطبيق أو نبذة سريعة (اختياري)',
      quoteNotePlaceholder: 'مثال: تطبيق متجر ملابس جاهز بـ Flutter',
      ctaButton: 'إرسال الطلب عبر واتساب',
      footerTagline: 'تطوير ونشر تطبيقات iOS وAndroid باحترافية',
      modalScreenshotsTitle: 'لقطات من التطبيق',
      modalDescriptionTitle: 'نبذة عن التطبيق',
      modalVersion: (v) => `الإصدار ${v}`,
      modalRelease: (d) => `تاريخ الإصدار: ${d}`,
      modalSimilarCta: 'اطلب تطبيق مشابه عبر واتساب',
      modalCopyLink: 'نسخ رابط التطبيق',
      modalCopied: 'تم النسخ ✓',
      modalSimilarWaText: (name) =>
        `أهلاً Ejaba Tech، شفت تطبيق "${name}" على موقعكم وحابب أستفسر عن تنفيذ أو رفع تطبيق مشابه.`,
      noDescription: 'تطبيق منشور رسمياً على متجر App Store ضمن أعمال Ejaba Tech.',
      langToggleLabel: 'EN',
      footerCopy: (year) => `© ${year} Ejaba Tech — جميع الحقوق محفوظة`,
    },
    en: {
      pageTitle: 'Ejaba Tech — Mobile App Development & Store Publishing',
      navApps: 'Portfolio',
      navServices: 'Services',
      navTestimonials: 'Testimonials',
      navFaq: 'FAQ',
      navContact: 'Contact',
      navCta: 'Start Project',
      heroBadge: 'Available for new projects',
      heroTitle: 'Turn your idea into a <span class="gradient-text">live, successful app</span> on App Store & Google Play',
      heroSubtitle:
        'At <strong>Ejaba Tech</strong>, we help startups and businesses build, prepare, and publish iOS & Android apps professionally with full review compliance through launch.',
      heroWhatsapp: 'Chat on WhatsApp',
      heroBrowse: 'Explore Apps',
      statAppsLabel: 'Apps on App Store',
      statGenresLabel: 'Industry Categories',
      statPlatformsLabel: 'End-to-End Publishing',
      appsEyebrow: 'Live Portfolio',
      appsTitle: 'Published Apps Running on the Stores',
      appsSubtitle:
        'Browse all apps published under our Apple Developer account, inspect screenshots, details, and direct store links.',
      searchPlaceholder: 'Search by app name, category, or description...',
      sortLabel: 'Sort',
      sortNewest: 'Newest First',
      sortRating: 'Highest Rated',
      sortName: 'Name A - Z',
      allCategory: 'All',
      resetFilters: 'Reset Filters',
      emptyStateText: 'No apps matched your search criteria.',
      detailsBtn: 'Details',
      appStoreBtn: 'App Store',
      googlePlayBtn: 'Google Play',
      showAllBtn: (n) => `Show All Apps (${n})`,
      showLessBtn: 'Show Less',
      resultsCount: (shown, total) => `Showing ${shown} of ${total} apps`,
      servicesEyebrow: 'What We Do',
      servicesTitle: 'Complete Solutions from Concept to Store',
      servicesSubtitle:
        'Whether you are launching your first app or need a reliable publishing partner, we cover the full journey.',
      srv1Title: 'Mobile App Development',
      srv1Desc: 'Modern iOS & Android apps engineered for speed, reliability, and intuitive user experiences tailored to your business.',
      srv2Title: 'App Store & Google Play Publishing',
      srv2Desc: 'Builds, store assets, privacy compliance, and review follow-up until your app is officially approved and live.',
      srv3Title: 'Company Accounts & Compliance',
      srv3Desc: 'Trusted corporate developer account solutions and guideline audits to minimize rejection or suspension risks.',
      srv4Title: 'Ongoing Maintenance & Updates',
      srv4Desc: 'Post-launch technical support, version releases, and compatibility updates for new iOS and Android releases.',
      testiEyebrow: 'Client Feedback',
      testiTitle: 'What Our Clients Say',
      testiSubtitle: 'Trusted by founders and businesses across Egypt, Libya, and the Gulf region.',
      appBadgePrefix: 'App:',
      shareReviewCta: 'Worked with us? Share your review',
      shareReviewWaText: 'Hello Ejaba Tech, I would like to share my review:\nProject/App name:\nFeedback:',
      faqEyebrow: 'Common Questions',
      faqTitle: 'Quick Answers Before You Start',
      faqSubtitle: 'The questions clients ask most about app submission, reviews, and updates.',
      ctaEyebrow: 'Ready to Launch?',
      ctaTitle: 'Build your request in seconds & send on WhatsApp',
      ctaSubtitle: 'Select your service and target store to open a structured WhatsApp message for an instant quote.',
      quoteServiceLabel: 'Service Type',
      quoteSrvPublish: 'Publish Ready App',
      quoteSrvDevelop: 'Build New App',
      quoteSrvAccount: 'Company Account',
      quotePlatformLabel: 'Target Platform',
      quotePlatBoth: 'App Store & Google Play',
      quotePlatIos: 'App Store Only',
      quotePlatAndroid: 'Google Play Only',
      quoteNoteLabel: 'App name or quick summary (optional)',
      quoteNotePlaceholder: 'e.g., Flutter e-commerce app ready for upload',
      ctaButton: 'Send Request on WhatsApp',
      footerTagline: 'Professional iOS & Android app development and publishing',
      modalScreenshotsTitle: 'App Screenshots',
      modalDescriptionTitle: 'About This App',
      modalVersion: (v) => `Version ${v}`,
      modalRelease: (d) => `Released: ${d}`,
      modalSimilarCta: 'Request a Similar App on WhatsApp',
      modalCopyLink: 'Copy App Link',
      modalCopied: 'Copied ✓',
      modalSimilarWaText: (name) =>
        `Hi Ejaba Tech, I saw "${name}" on your portfolio and would like to inquire about building or publishing a similar app.`,
      noDescription: 'Officially published on the App Store as part of the Ejaba Tech portfolio.',
      langToggleLabel: 'عربي',
      footerCopy: (year) => `© ${year} Ejaba Tech — All rights reserved`,
    },
  };

  const FAQ_ITEMS = [
    {
      q: {
        ar: 'كم تستغرق عملية رفع التطبيق ومراجعته على المتاجر؟',
        en: 'How long does app submission and review take?',
      },
      a: {
        ar: 'عادةً تستغرق مراجعة Apple App Store من 24 إلى 72 ساعة، بينما تستغرق مراجعة Google Play من يوم إلى 7 أيام حسب نوع التطبيق وحالة الحساب.',
        en: 'Apple App Store reviews typically take 24–72 hours, while Google Play reviews usually take 1–7 days depending on the app type and account status.',
      },
    },
    {
      q: {
        ar: 'ما الملفات المطلوبة لرفع تطبيقي؟',
        en: 'What files are needed to publish my app?',
      },
      a: {
        ar: 'ملف البناء أو السورس كود (AAB / IPA)، اسم التطبيق، الوصف المختصر والكامل، الأيقونة، لقطات الشاشة، ورابط سياسة الخصوصية — ونساعدك في تجهيز أي عنصر ناقص.',
        en: 'The build or source code (AAB / IPA), app name, short and full descriptions, icon, screenshots, and a privacy policy URL — and we help prepare anything missing.',
      },
    },
    {
      q: {
        ar: 'ماذا لو تلقى التطبيق ملاحظة أو رفض أثناء المراجعة؟',
        en: 'What happens if the app gets feedback or rejected during review?',
      },
      a: {
        ar: 'نراجع سبب الملاحظة بدقة مع فريق المتجر، ونوضح التعديلات المطلوبة أو ننفذها مباشرة للتوافق مع السياسات ثم نعيد الرفع حتى يتم القبول الرسمي.',
        en: 'We carefully analyze the store feedback, guide or apply the required compliance fixes, and resubmit until the app is officially approved.',
      },
    },
    {
      q: {
        ar: 'هل يمكن رفع تحديثات مستقبلية للتطبيق بعد نشره؟',
        en: 'Can we publish future updates after launch?',
      },
      a: {
        ar: 'بالتأكيد! نوفر متابعة مستمرة ورفع أي تحديثات أو إصدارات جديدة على كل من App Store وGoogle Play بسلاسة وسرعة.',
        en: 'Yes! We support ongoing updates and new version releases smoothly across both App Store and Google Play.',
      },
    },
  ];

  const QUOTE_SERVICE_MAP = {
    publish: { ar: 'رفع تطبيق جاهز', en: 'Publish Ready App' },
    develop: { ar: 'تطوير تطبيق جديد', en: 'Build New App' },
    account: { ar: 'حساب شركة', en: 'Company Account' },
  };

  const QUOTE_PLATFORM_MAP = {
    both: { ar: 'App Store و Google Play', en: 'App Store & Google Play' },
    ios: { ar: 'App Store فقط', en: 'App Store Only' },
    android: { ar: 'Google Play فقط', en: 'Google Play Only' },
  };

  const GENRE_LABELS = {
    Shopping: { ar: 'تسوق ومتاجر', en: 'Shopping' },
    Business: { ar: 'أعمال وإدارة', en: 'Business' },
    Travel: { ar: 'سفر وتوصيل', en: 'Travel' },
    Education: { ar: 'تعليم', en: 'Education' },
    'Food & Drink': { ar: 'مطاعم وأغذية', en: 'Food & Drink' },
    Productivity: { ar: 'إنتاجية', en: 'Productivity' },
    'Health & Fitness': { ar: 'صحة ولياقة', en: 'Health & Fitness' },
    Lifestyle: { ar: 'أسلوب حياة', en: 'Lifestyle' },
    Utilities: { ar: 'أدوات مساعدة', en: 'Utilities' },
    Medical: { ar: 'طبي', en: 'Medical' },
    News: { ar: 'أخبار ومجتمع', en: 'News' },
    Other: { ar: 'أخرى', en: 'Other' },
  };

  const els = {
    langToggle: document.getElementById('lang-toggle'),
    langToggleLabel: document.getElementById('lang-toggle-label'),
    themeToggle: document.getElementById('theme-toggle'),
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    statApps: document.getElementById('stat-apps'),
    statGenres: document.getElementById('stat-genres'),
    heroFeaturedGrid: document.getElementById('hero-featured-grid'),
    searchInput: document.getElementById('app-search'),
    sortSelect: document.getElementById('app-sort'),
    filterPills: document.getElementById('filter-pills'),
    resultsCount: document.getElementById('results-count'),
    resetFilters: document.getElementById('reset-filters'),
    appsGrid: document.getElementById('apps-grid'),
    emptyState: document.getElementById('empty-state'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    showMoreWrap: document.getElementById('show-more-wrap'),
    showMoreBtn: document.getElementById('show-more-btn'),
    testimonialsGrid: document.getElementById('testimonials-grid'),
    shareReviewBtn: document.getElementById('share-review-btn'),
    faqList: document.getElementById('faq-list'),
    quoteServiceChips: document.getElementById('quote-service-chips'),
    quotePlatformChips: document.getElementById('quote-platform-chips'),
    quoteAppName: document.getElementById('quote-app-name'),
    quoteSubmitBtn: document.getElementById('quote-submit-btn'),
    footerCopy: document.getElementById('footer-copy'),
    modalBackdrop: document.getElementById('app-modal'),
    modalClose: document.getElementById('modal-close'),
    modalBody: document.getElementById('modal-body'),
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  function getGenreLabel(genre) {
    const entry = GENRE_LABELS[genre];
    return entry ? entry[state.lang] : genre;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function cleanDescriptionSnippet(desc) {
    const cleaned = String(desc || '')
      .replace(/\s+/g, ' ')
      .trim();
    return cleaned || t('noDescription');
  }

  function formatDescriptionParagraphs(desc) {
    const raw = String(desc || '').trim();
    if (!raw) return `<p>${escapeHtml(t('noDescription'))}</p>`;
    const paragraphs = raw
      .replace(/\r\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    return paragraphs
      .map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br />')}</p>`)
      .join('');
  }

  function buildWhatsAppUrl(text) {
    const base = `https://wa.me/${META.whatsappNumber}`;
    if (!text) return base;
    return `${base}?text=${encodeURIComponent(text)}`;
  }

  function getAppDeepLink(appId) {
    return `${window.location.origin}${window.location.pathname}#app=${encodeURIComponent(String(appId))}`;
  }

  function updateQuoteLink() {
    if (!els.quoteSubmitBtn) return;
    const srv = QUOTE_SERVICE_MAP[state.quoteService]?.[state.lang] || '';
    const plat = QUOTE_PLATFORM_MAP[state.quotePlatform]?.[state.lang] || '';
    const note = state.quoteNote.trim();

    let message = '';
    if (state.lang === 'ar') {
      message = `أهلاً Ejaba Tech، حابب أستفسر عن:\n• الخدمة: ${srv}\n• المنصة: ${plat}`;
      if (note) message += `\n• التفاصيل: ${note}`;
    } else {
      message = `Hi Ejaba Tech, I would like a quote for:\n• Service: ${srv}\n• Platform: ${plat}`;
      if (note) message += `\n• Details: ${note}`;
    }

    els.quoteSubmitBtn.href = buildWhatsAppUrl(message);
  }

  function hasGoodRating(app) {
    return typeof app.rating === 'number' && app.ratingCount > 0 && app.rating >= 4.0;
  }

  function getInitials(name) {
    const parts = String(name || '')
      .replace(/^(م\.|أ\.|د\.|Eng\.|Dr\.)\s*/i, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return 'ET';
    if (parts.length === 1) return parts[0].slice(0, 2);
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  function starSvg() {
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2Z"/></svg>';
  }

  function appleSvg() {
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.09-.52 2.72-1.3Z"/></svg>';
  }

  function playSvg() {
    return '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92Zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635Zm3.199-3.198 2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491ZM5.864 2.658 16.8 8.99l-2.302 2.302-8.634-8.634Z"/></svg>';
  }

  function linkSvg() {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>';
  }

  function chevronSvg() {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';
  }

  function getFilteredApps() {
    const query = state.search.trim().toLowerCase();

    const filtered = APPS.filter((app) => {
      if (state.genre !== 'ALL' && app.genre !== state.genre) {
        return false;
      }
      if (!query) return true;

      const genreAr = getGenreLabel(app.genre).toLowerCase();
      const haystack = [app.name, app.genre, genreAr, app.description].join(' ').toLowerCase();

      return haystack.includes(query);
    });

    filtered.sort((a, b) => {
      if (state.sort === 'rating') {
        const ra = hasGoodRating(a) ? a.rating : -1;
        const rb = hasGoodRating(b) ? b.rating : -1;
        if (rb !== ra) return rb - ra;
        if ((b.ratingCount || 0) !== (a.ratingCount || 0)) {
          return (b.ratingCount || 0) - (a.ratingCount || 0);
        }
        return (b.releaseDate || '').localeCompare(a.releaseDate || '');
      }
      if (state.sort === 'name') {
        return a.name.localeCompare(b.name, state.lang === 'ar' ? 'ar' : 'en');
      }
      return (b.releaseDate || '').localeCompare(a.releaseDate || '');
    });

    return filtered;
  }

  function applyTranslations() {
    document.title = t('pageTitle');
    document.documentElement.setAttribute('lang', state.lang);
    document.documentElement.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = I18N[state.lang][key];
      if (typeof val === 'string') {
        el.innerHTML = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = I18N[state.lang][key];
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    els.langToggleLabel.textContent = t('langToggleLabel');
    els.shareReviewBtn.href = buildWhatsAppUrl(t('shareReviewWaText'));
    els.footerCopy.textContent = t('footerCopy')(new Date().getFullYear());
    updateQuoteLink();
  }

  function renderStats() {
    const genres = new Set(APPS.map((a) => a.genre));
    els.statApps.textContent = String(APPS.length);
    els.statGenres.textContent = String(genres.size);
  }

  function renderHeroFeatured() {
    let featured = APPS.filter((a) => a.featured).slice(0, 6);
    if (featured.length < 6) {
      const extra = APPS.filter((a) => !a.featured).slice(0, 6 - featured.length);
      featured = featured.concat(extra);
    }

    els.heroFeaturedGrid.innerHTML = featured
      .map(
        (app) => `
        <button type="button" class="bento-tile" data-open-app="${escapeHtml(app.id)}">
          <img class="bento-icon" src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)}" loading="eager" decoding="async" />
          <div class="bento-info">
            <span class="bento-name">${escapeHtml(app.name)}</span>
            <span class="bento-genre">${escapeHtml(getGenreLabel(app.genre))}</span>
          </div>
        </button>
      `
      )
      .join('');
  }

  function renderFilterPills() {
    const counts = {};
    for (const app of APPS) {
      counts[app.genre] = (counts[app.genre] || 0) + 1;
    }

    const sortedGenres = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

    const allPill = `
      <button type="button" role="tab" aria-selected="${state.genre === 'ALL'}" class="filter-pill ${state.genre === 'ALL' ? 'active' : ''}" data-genre="ALL">
        <span>${escapeHtml(t('allCategory'))}</span>
        <span class="pill-count">${APPS.length}</span>
      </button>
    `;

    const genrePills = sortedGenres
      .map(
        (genre) => `
        <button type="button" role="tab" aria-selected="${state.genre === genre}" class="filter-pill ${state.genre === genre ? 'active' : ''}" data-genre="${escapeHtml(genre)}">
          <span>${escapeHtml(getGenreLabel(genre))}</span>
          <span class="pill-count">${counts[genre]}</span>
        </button>
      `
      )
      .join('');

    els.filterPills.innerHTML = allPill + genrePills;
  }

  function renderAppsGrid() {
    const filtered = getFilteredApps();
    const isFiltering = state.genre !== 'ALL' || state.search.trim().length > 0;
    const limit = isFiltering || state.showAll ? filtered.length : Math.min(INITIAL_VISIBLE, filtered.length);
    const visible = filtered.slice(0, limit);

    els.resetFilters.hidden = !isFiltering;
    els.resultsCount.textContent = t('resultsCount')(visible.length, filtered.length);

    if (filtered.length === 0) {
      els.appsGrid.innerHTML = '';
      els.emptyState.hidden = false;
      els.showMoreWrap.hidden = true;
      return;
    }

    els.emptyState.hidden = true;

    els.appsGrid.innerHTML = visible
      .map((app) => {
        const year = (app.releaseDate || '').slice(0, 4);
        const ratingBadge = hasGoodRating(app)
          ? `<span class="tag tag-rating">${starSvg()} ${app.rating.toFixed(1)}</span>`
          : '';
        const playButton = app.googlePlayUrl
          ? `<a href="${escapeHtml(app.googlePlayUrl)}" target="_blank" rel="noopener noreferrer" class="action-btn action-btn-play">${playSvg()}<span>${escapeHtml(t('googlePlayBtn'))}</span></a>`
          : '';

        return `
          <article class="app-card">
            <div class="app-card-top">
              <img
                class="app-icon"
                src="${escapeHtml(app.icon)}"
                alt="${escapeHtml(app.name)}"
                loading="lazy"
                decoding="async"
                data-open-app="${escapeHtml(app.id)}"
              />
              <div class="app-meta">
                <h3 class="app-name" data-open-app="${escapeHtml(app.id)}" title="${escapeHtml(app.name)}">${escapeHtml(app.name)}</h3>
                <div class="app-tags">
                  <span class="tag">${escapeHtml(getGenreLabel(app.genre))}</span>
                  ${year ? `<span class="tag">${escapeHtml(year)}</span>` : ''}
                  ${ratingBadge}
                </div>
              </div>
            </div>
            <p class="app-desc">${escapeHtml(cleanDescriptionSnippet(app.description))}</p>
            <div class="app-actions">
              <button type="button" class="action-btn action-btn-details" data-open-app="${escapeHtml(app.id)}">
                ${escapeHtml(t('detailsBtn'))}
              </button>
              <a href="${escapeHtml(app.appStoreUrl)}" target="_blank" rel="noopener noreferrer" class="action-btn">
                ${appleSvg()}
                <span>${escapeHtml(t('appStoreBtn'))}</span>
              </a>
              ${playButton}
            </div>
          </article>
        `;
      })
      .join('');

    if (!isFiltering && filtered.length > INITIAL_VISIBLE) {
      els.showMoreWrap.hidden = false;
      els.showMoreBtn.textContent = state.showAll
        ? t('showLessBtn')
        : t('showAllBtn')(filtered.length);
    } else {
      els.showMoreWrap.hidden = true;
    }
  }

  function renderTestimonials() {
    els.testimonialsGrid.innerHTML = TESTIMONIALS.map((item) => {
      const name = item.name?.[state.lang] || item.name?.ar || '';
      const role = item.role?.[state.lang] || item.role?.ar || '';
      const country = item.country?.[state.lang] || item.country?.ar || '';
      const quote = item.quote?.[state.lang] || item.quote?.ar || '';
      const stars = Array.from({ length: Math.min(5, Math.max(1, item.rating || 5)) })
        .map(() => starSvg())
        .join('');

      const linkedApp = item.appId ? APPS.find((a) => String(a.id) === String(item.appId)) : null;
      const appBadge = linkedApp
        ? `<button type="button" class="testimonial-app-btn" data-open-app="${escapeHtml(linkedApp.id)}">
            <span>${escapeHtml(t('appBadgePrefix'))} ${escapeHtml(linkedApp.name)}</span>
          </button>`
        : '';

      return `
        <article class="testimonial-card">
          <div class="stars-row" aria-label="${item.rating || 5} stars">${stars}</div>
          <p class="testimonial-quote">"${escapeHtml(quote)}"</p>
          <div class="testimonial-footer">
            <div class="client-info">
              <div class="client-avatar" aria-hidden="true">${escapeHtml(getInitials(name))}</div>
              <div>
                <div class="client-name">${escapeHtml(name)}</div>
                <div class="client-role">${escapeHtml(role)}${country ? ` • ${escapeHtml(country)}` : ''}</div>
              </div>
            </div>
            ${appBadge}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderFaq() {
    if (!els.faqList) return;
    els.faqList.innerHTML = FAQ_ITEMS.map(
      (item, idx) => `
      <details class="faq-item"${idx === 0 ? ' open' : ''}>
        <summary class="faq-question">
          <span>${escapeHtml(item.q[state.lang])}</span>
          <span class="faq-chevron" aria-hidden="true">${chevronSvg()}</span>
        </summary>
        <div class="faq-answer">
          <p>${escapeHtml(item.a[state.lang])}</p>
        </div>
      </details>
    `
    ).join('');
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      try {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  function openAppModal(appId, updateHash = true) {
    const app = APPS.find((a) => String(a.id) === String(appId));
    if (!app) return;

    const ratingBadge = hasGoodRating(app)
      ? `<span class="tag tag-rating">${starSvg()} ${app.rating.toFixed(1)} (${app.ratingCount})</span>`
      : '';

    const versionTag = app.version
      ? `<span class="tag">${escapeHtml(t('modalVersion')(app.version))}</span>`
      : '';

    const releaseTag = app.releaseDate
      ? `<span class="tag">${escapeHtml(t('modalRelease')(app.releaseDate))}</span>`
      : '';

    const playBtn = app.googlePlayUrl
      ? `<a href="${escapeHtml(app.googlePlayUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
          ${playSvg()}<span>${escapeHtml(t('googlePlayBtn'))}</span>
        </a>`
      : '';

    const screenshotsHtml =
      Array.isArray(app.screenshots) && app.screenshots.length > 0
        ? `
          <h3 class="modal-section-title">${escapeHtml(t('modalScreenshotsTitle'))}</h3>
          <div class="screenshots-strip">
            ${app.screenshots
              .map(
                (url, idx) =>
                  `<img class="screenshot-img" src="${escapeHtml(url)}" alt="${escapeHtml(app.name)} screenshot ${idx + 1}" loading="lazy" decoding="async" />`
              )
              .join('')}
          </div>
        `
        : '';

    const waUrl = buildWhatsAppUrl(t('modalSimilarWaText')(app.name));

    els.modalBody.innerHTML = `
      <div class="modal-header">
        <img class="modal-icon" src="${escapeHtml(app.icon)}" alt="${escapeHtml(app.name)}" />
        <div>
          <h2 class="modal-title" id="modal-title">${escapeHtml(app.name)}</h2>
          <div class="modal-meta-row">
            <span class="tag">${escapeHtml(getGenreLabel(app.genre))}</span>
            ${versionTag}
            ${releaseTag}
            ${ratingBadge}
          </div>
        </div>
      </div>

      <div class="modal-actions">
        <a href="${escapeHtml(app.appStoreUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          ${appleSvg()}<span>${escapeHtml(t('appStoreBtn'))}</span>
        </a>
        ${playBtn}
        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
          <span>${escapeHtml(t('modalSimilarCta'))}</span>
        </a>
        <button type="button" class="btn btn-secondary btn-copy" id="copy-app-link-btn" data-copy-url="${escapeHtml(getAppDeepLink(app.id))}">
          ${linkSvg()}<span>${escapeHtml(t('modalCopyLink'))}</span>
        </button>
      </div>

      ${screenshotsHtml}

      <h3 class="modal-section-title">${escapeHtml(t('modalDescriptionTitle'))}</h3>
      <div class="modal-description">
        ${formatDescriptionParagraphs(app.description)}
      </div>
    `;

    const copyBtn = document.getElementById('copy-app-link-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const url = copyBtn.getAttribute('data-copy-url');
        copyTextToClipboard(url)
          .then(() => {
            const label = copyBtn.querySelector('span');
            if (label) label.textContent = t('modalCopied');
            copyBtn.classList.add('copied');
            window.setTimeout(() => {
              if (label) label.textContent = t('modalCopyLink');
              copyBtn.classList.remove('copied');
            }, 2000);
          })
          .catch(() => {});
      });
    }

    if (updateHash) {
      try {
        history.replaceState(null, '', `#app=${encodeURIComponent(String(app.id))}`);
      } catch (e) {}
    }

    els.modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
    els.modalClose.focus();
  }

  function closeModal(clearHash = true) {
    els.modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (clearHash && /^#app=\d+/.test(window.location.hash)) {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (e) {}
    }
  }

  function handleDeepLinkFromHash() {
    const match = window.location.hash.match(/^#app=(\d+)$/);
    if (match) {
      openAppModal(match[1], false);
    } else if (!els.modalBackdrop.hidden) {
      closeModal(false);
    }
  }

  function resetAllFilters() {
    state.genre = 'ALL';
    state.search = '';
    els.searchInput.value = '';
    renderFilterPills();
    renderAppsGrid();
  }

  function renderAll() {
    applyTranslations();
    renderStats();
    renderHeroFeatured();
    renderFilterPills();
    renderAppsGrid();
    renderTestimonials();
    renderFaq();
  }

  // Event Listeners
  els.langToggle.addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    try {
      localStorage.setItem('shadow_lang', state.lang);
    } catch (e) {}
    renderAll();
  });

  els.themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem('shadow_theme', state.theme);
    } catch (e) {}
  });

  els.mobileMenuToggle.addEventListener('click', () => {
    const isOpen = els.mobileMenuToggle.getAttribute('aria-expanded') === 'true';
    els.mobileMenuToggle.setAttribute('aria-expanded', String(!isOpen));
    els.mobileDrawer.hidden = isOpen;
  });

  els.mobileDrawer.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      els.mobileMenuToggle.setAttribute('aria-expanded', 'false');
      els.mobileDrawer.hidden = true;
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      els.mobileMenuToggle.setAttribute('aria-expanded', 'false');
      els.mobileDrawer.hidden = true;
    }
  });

  els.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderAppsGrid();
  });

  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderAppsGrid();
  });

  els.filterPills.addEventListener('click', (e) => {
    const pill = e.target.closest('[data-genre]');
    if (!pill) return;
    state.genre = pill.getAttribute('data-genre');
    renderFilterPills();
    renderAppsGrid();
  });

  els.resetFilters.addEventListener('click', resetAllFilters);
  els.emptyResetBtn.addEventListener('click', resetAllFilters);

  els.showMoreBtn.addEventListener('click', () => {
    state.showAll = !state.showAll;
    renderAppsGrid();
    if (!state.showAll) {
      document.getElementById('apps')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  if (els.quoteServiceChips) {
    els.quoteServiceChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-service]');
      if (!btn) return;
      state.quoteService = btn.getAttribute('data-service');
      els.quoteServiceChips.querySelectorAll('.quote-chip').forEach((c) => {
        c.classList.toggle('active', c === btn);
      });
      updateQuoteLink();
    });
  }

  if (els.quotePlatformChips) {
    els.quotePlatformChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-platform]');
      if (!btn) return;
      state.quotePlatform = btn.getAttribute('data-platform');
      els.quotePlatformChips.querySelectorAll('.quote-chip').forEach((c) => {
        c.classList.toggle('active', c === btn);
      });
      updateQuoteLink();
    });
  }

  if (els.quoteAppName) {
    els.quoteAppName.addEventListener('input', (e) => {
      state.quoteNote = e.target.value;
      updateQuoteLink();
    });
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-app]');
    if (trigger) {
      openAppModal(trigger.getAttribute('data-open-app'));
    }
  });

  els.modalClose.addEventListener('click', () => closeModal(true));
  els.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.modalBackdrop) {
      closeModal(true);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.modalBackdrop.hidden) {
      closeModal(true);
    }
  });

  window.addEventListener('hashchange', handleDeepLinkFromHash);

  renderAll();
  handleDeepLinkFromHash();
})();
