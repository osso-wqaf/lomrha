# 🚀 Vercel Deployment Guide - Lomrah

## ⚠️ المشكلة الحالية

البناء توقف بعد تثبيت الـ dependencies. السبب المحتمل:
1. متغيرات البيئة غير مُعرّفة
2. Database connection مفقود
3. Build configuration غير صحيح

---

## ✅ الحل الكامل

### الخطوة 1: إعداد متغيرات البيئة في Vercel

اذهب إلى **Vercel Dashboard** → **Project Settings** → **Environment Variables**

أضف المتغيرات التالية:

#### 1. App URL
```
Name: NEXT_PUBLIC_APP_URL
Value: https://your-project.vercel.app
Environment: Production, Preview, Development
```

#### 2. Database URL (PostgreSQL)
```
Name: DATABASE_URL
Value: postgresql://user:password@host:5432/database?sslmode=require
Environment: Production, Preview, Development
```

**للحصول على Database مجاني:**
- اذهب إلى Vercel Dashboard
- اضغط على **Storage** → **Create Database**
- اختر **Postgres**
- انسخ `DATABASE_URL` وأضفه في Environment Variables

#### 3. NextAuth Secret
```
Name: NEXTAUTH_SECRET
Value: [generate using: openssl rand -base64 32]
Environment: Production, Preview, Development
```

**لتوليد Secret:**
```bash
# في Terminal
openssl rand -base64 32
```

#### 4. NextAuth URL
```
Name: NEXTAUTH_URL
Value: https://your-project.vercel.app
Environment: Production, Preview, Development
```

#### 5. Resend API (اختياري - للإيميلات)
```
Name: RESEND_API_KEY
Value: re_xxxxxxxxxxxxxxxxxx
Environment: Production, Preview, Development
```

---

### الخطوة 2: إعداد Prisma للـ Production

أنشئ ملف `postinstall` script:

**في `package.json`:**
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "prisma generate && next build",
    "start": "next start",
    "lint": "next lint",
    "postinstall": "prisma generate"
  }
}
```

---

### الخطوة 3: إعداد Build Settings في Vercel

في **Project Settings** → **Build & Development Settings**:

```
Framework Preset: Next.js
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

---

### الخطوة 4: إضافة `.vercelignore`

أنشئ ملف `.vercelignore` في root:

```
node_modules
.next
.env
.env.local
*.log
.DS_Store
prisma/dev.db
prisma/dev.db-journal
```

---

### الخطوة 5: تحديث `prisma/schema.prisma`

تأكد من أن الـ datasource صحيح:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

---

### الخطوة 6: إعادة Deploy

بعد إضافة جميع المتغيرات:

1. اذهب إلى **Deployments**
2. اضغط على **Redeploy**
3. أو push commit جديد:

```bash
git add .
git commit -m "Fix Vercel deployment configuration"
git push
```

---

## 🔧 حل المشاكل الشائعة

### مشكلة 1: Build يفشل عند Prisma Generate
```
Error: Prisma Client could not locate the Query Engine
```

**الحل:**
```json
// في package.json
"scripts": {
  "postinstall": "prisma generate"
}
```

### مشكلة 2: Database Connection Error
```
Error: Can't reach database server
```

**الحل:**
1. تأكد من `DATABASE_URL` صحيح
2. تأكد من `?sslmode=require` في نهاية الـ URL
3. استخدم Vercel Postgres Database

### مشكلة 3: Environment Variables غير موجودة
```
Error: NEXT_PUBLIC_APP_URL is not defined
```

**الحل:**
1. أضف المتغيرات في Vercel Dashboard
2. اضغط **Redeploy**
3. تأكد من اختيار جميع Environments (Production, Preview, Development)

### مشكلة 4: Build Timeout
```
Error: Build exceeded maximum duration
```

**الحل:**
```json
// في package.json - حذف dependencies غير مستخدمة
// أو upgrade إلى Vercel Pro للحصول على build time أطول
```

---

## 📋 Checklist قبل Deploy

- [ ] جميع Environment Variables مُضافة في Vercel
- [ ] `DATABASE_URL` صحيح ويعمل
- [ ] `NEXTAUTH_SECRET` تم توليده
- [ ] `NEXT_PUBLIC_APP_URL` يشير للدومين الصحيح
- [ ] `postinstall` script موجود في package.json
- [ ] `prisma/schema.prisma` يستخدم PostgreSQL
- [ ] `.vercelignore` موجود
- [ ] Build يعمل محلياً: `npm run build`

---

## 🎯 الخطوات السريعة (TL;DR)

### 1. أضف Environment Variables في Vercel:
```
NEXT_PUBLIC_APP_URL=https://your-project.vercel.app
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=generated-secret
NEXTAUTH_URL=https://your-project.vercel.app
```

### 2. حدّث package.json:
```json
"scripts": {
  "build": "prisma generate && next build",
  "postinstall": "prisma generate"
}
```

### 3. Redeploy:
```bash
git add .
git commit -m "Fix deployment"
git push
```

---

## 🆘 إذا استمرت المشكلة

### افحص Build Logs:
1. اذهب إلى Vercel Dashboard
2. اضغط على آخر Deployment
3. اقرأ الـ Logs بالكامل
4. ابحث عن السطر الذي يحتوي على "Error"

### الأخطاء الشائعة في Logs:

**Error: Missing environment variable**
→ أضف المتغير في Vercel Settings

**Error: Prisma schema not found**
→ تأكد من وجود `prisma/schema.prisma`

**Error: Cannot connect to database**
→ تحقق من `DATABASE_URL`

**Error: Module not found**
→ نظّف node_modules: `npm ci`

---

## 📞 الدعم

إذا واجهت مشكلة:
1. اقرأ Build Logs بالكامل
2. ابحث عن الخطأ في Google
3. تحقق من Vercel Documentation
4. اسأل في Vercel Discord

---

## ✅ بعد النشر الناجح

1. افتح الموقع: `https://your-project.vercel.app`
2. افحص `/sitemap.xml`
3. افحص `/robots.txt`
4. اختبر جميع الصفحات
5. أرسل sitemap لـ Google Search Console

---

**آخر تحديث:** 2024-04-05  
**الحالة:** جاهز للنشر
