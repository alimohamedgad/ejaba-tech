# موقع بورتفوليو Ejaba Tech

موقع عرض أعمال احترافي لبراند **Ejaba Tech** لعرض التطبيقات المنشورة على **App Store** (`Shadow Agency`) و**Google Play** (`Ejaba Tech`)، مع قسم مخصص لآراء العملاء، الأسئلة الشائعة، منشئ طلب عرض سعر سريع عبر واتساب، روابط مباشرة لكل تطبيق (`#app=<id>`)، وتبديل اللغة (**عربي / English**) والوضع الداكن والفاتح (**Dark / Light**).

- **الرابط المباشر:** https://alimohamedgad.github.io/ejaba-tech/
- **مثال رابط مباشر لتطبيق:** https://alimohamedgad.github.io/ejaba-tech/#app=6535647299

---

## 1. معاينة الموقع محلياً

يمكنك فتح ملف `index.html` مباشرة في المتصفح، أو تشغيل خادم محلي بسيط:

```bash
python3 -m http.server 8765
```

ثم فتح الرابط: `http://127.0.0.1:8765`

---

## 2. التحديث التلقائي للتطبيقات من App Store

يوجد ملف GitHub Action في `.github/workflows/sync-apps.yml` يقوم تلقائياً كل يوم إثنين الساعة 6 صباحاً (UTC) بتشغيل:

```bash
node scripts/sync-apps.mjs
```

وتحديث `data/apps.js` تلقائياً عند وجود أي تطبيقات جديدة على حساب Apple. كما يمكنك تشغيل التحديث يدوياً في أي وقت من تبويب **Actions** في GitHub أو من جهازك.

---

## 3. إضافة روابط Google Play أو تمييز/إخفاء تطبيقات

افتح الملف `data/overrides.json` وأضف رقم التطبيق (App Store ID) كـ key:

```json
{
  "6535647299": {
    "googlePlayUrl": "https://play.google.com/store/apps/details?id=alghad.center.app",
    "featured": true
  },
  "1234567890": {
    "hidden": true
  }
}
```

ثم أعد تشغيل `node scripts/sync-apps.mjs` وارفع التغييرات.

---

## 4. تعديل آراء العملاء

> ⚠️ الآراء الحالية في `data/testimonials.js` هي **نماذج تجريبية** جاهزة للاستبدال بآراء عملائك الحقيقيين.

افتح `data/testimonials.js` وعدّل أو أضف العناصر داخل `window.SHADOW_TESTIMONIALS`. يمكنك ربط أي رأي بتطبيق معين عبر حقل `appId` ليظهر كزر قابل للنقر يفتح تفاصيل التطبيق مباشرة.

---

## 5. ربط دومين خاص (مثال: `ejabatech.com`)

1. أنشئ ملفاً باسم `CNAME` في المجلد الرئيسي للمشروع وضع بداخله اسم الدومين فقط (مثلاً `ejabatech.com`).
2. اضبط سجلات DNS لدى مزود الدومين لتشير إلى خوادم GitHub Pages، ثم فعّل **Enforce HTTPS** من إعدادات Pages في المستودع.
