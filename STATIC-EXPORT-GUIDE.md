# 🚀 تصدير المشروع للاستضافة التقليدية (Static Export)

## 📋 نظرة عامة

سنحول مشروع Next.js إلى ملفات HTML/CSS/JS ثابتة يمكن رفعها على أي استضافة (Hostinger, cPanel, إلخ).

---

## ⚠️ ملاحظة مهمة

**Next.js يحتاج Node.js server** للميزات الديناميكية (API routes, SSR).

### الخيارات المتاحة:

#### خيار 1: Static Export (موصى به للبداية)
- ✅ سهل الرفع على أي استضافة
- ✅ سريع جداً
- ❌ لا يدعم API routes
- ❌ لا يدعم SSR
- ✅ مناسب لـ: المواقع التعريفية، Portfolio، Blog

#### خيار 2: Node.js Hosting (للميزات الكاملة)
- ✅ جميع ميزات Next.js
- ✅ API routes تعمل
- ✅ SSR يعمل
- ❌ يحتاج استضافة تدعم Node.js
- ✅ مناسب لـ: المواقع الديناميكية، Admin Panel

---

## 🎯 الحل الموصى به: Static Export

### الخطوة 1: تحديث `next.config.mjs`

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  
  // تعطيل الميزات غير المدعومة في static export
  images: {
    unoptimized: true,
  },
  
  // Base path إذا كان الموقع في مجلد فرعي
  // basePath: '/subfolder',
  
  // Trailing slash للتوافق مع الاستضافات
  trailingSlash: true,
};

export default nextConfig;
```

### الخطوة 2: إزالة الميزات غير المدعومة

#### أ. حذف API Routes
```bash
# احذف هذه المجلدات:
src/app/api/
```

#### ب. تعطيل Dynamic Routes (اختياري)
إذا كان لديك صفحات ديناميكية، حولها لـ static:

```typescript
// في src/app/services/[slug]/page.tsx
export async function generateStaticParams() {
  return [
    { slug: 'web-development' },
    { slug: 'ai-solutions' },
    { slug: 'automation' },
    { slug: 'security' },
  ];
}
```

### الخطوة 3: البناء

```bash
# في PowerShell
cd "c:\Users\ossowq\Desktop\untitled folder"

# تثبيت dependencies
npm install

# بناء المشروع
npm run build
```

### الخطوة 4: النتيجة

سيتم إنشاء مجلد `out/` يحتوي على:
```
out/
├── index.html
├── about.html
├── services.html
├── contact.html
├── _next/
│   ├── static/
│   └── ...
└── ...
```

---

## 📤 رفع الملفات على الاستضافة

### طريقة 1: عبر cPanel File Manager

```
1. سجل دخول لـ cPanel
2. File Manager → public_html
3. احذف المحتوى القديم (index.html, إلخ)
4. ارفع محتويات مجلد out/
5. انتظر اكتمال الرفع
6. افتح موقعك!
```

### طريقة 2: عبر FTP (FileZilla)

```
1. افتح FileZilla
2. Host: ftp.yourdomain.com
3. Username: your-username
4. Password: your-password
5. Port: 21
6. اتصل
7. ارفع محتويات out/ إلى public_html/
```

---

## 🔧 إذا كنت تحتاج API Routes و Admin Panel

### الحل: استخدم Hostinger VPS أو Node.js Hosting

#### الخطوة 1: تحديث `next.config.mjs`
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // لا تضف output: 'export'
  
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  
  compress: true,
  swcMinify: true,
};

export default nextConfig;
```

#### الخطوة 2: البناء
```bash
npm run build
```

#### الخطوة 3: رفع المشروع كاملاً
```bash
# ضغط المشروع
# ارفع كل المجلد (ليس فقط out/)
# على VPS، نفذ:
npm install
npm run build
npm start
```

---

## 📋 مقارنة الخيارات

| الميزة | Static Export | Node.js Hosting |
|--------|---------------|-----------------|
| سهولة الرفع | ✅ سهل جداً | ⚠️ متوسط |
| التكلفة | ✅ رخيص | ⚠️ أغلى قليلاً |
| السرعة | ✅ سريع جداً | ✅ سريع |
| API Routes | ❌ لا | ✅ نعم |
| Admin Panel | ❌ لا | ✅ نعم |
| Contact Form | ⚠️ يحتاج خدمة خارجية | ✅ يعمل |
| Database | ❌ لا | ✅ نعم |

---

## 🎯 التوصية

### للموقع الحالي (Lomrah):

**استخدم Static Export** لأن:
- ✅ الموقع تعريفي بشكل أساسي
- ✅ لا يحتاج database في البداية
- ✅ Contact form يمكن استخدام Formspree/EmailJS
- ✅ سهل الرفع والصيانة

**لاحقاً** إذا احتجت Admin Panel:
- انقل للـ Node.js hosting
- أو استخدم Vercel (مجاني)

---

## 📝 الخطوات التالية

1. اختر الخيار المناسب
2. اتبع التعليمات أعلاه
3. ابنِ المشروع
4. ارفع الملفات

**أخبرني أي خيار تريد وسأساعدك في التنفيذ!**
