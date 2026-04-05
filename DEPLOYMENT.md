# 🚀 دليل نشر الموقع (Deployment Guide)

## 📋 المتطلبات قبل النشر

### 1. التأكد من عمل الموقع محلياً
```bash
# تثبيت الاعتماديات
npm install

# تشغيل قاعدة البيانات
npx prisma generate
npx prisma migrate dev

# تشغيل الموقع للتأكد
npm run dev
```

### 2. إعداد متغيرات البيئة للإنتاج
```bash
# إنشاء ملف .env.production
DATABASE_URL="your_production_database_url"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your_secret_key"
```

## 🌟 الطريقة الموصى بها: Vercel

### لماذا Vercel؟
- ✅ مخصص لـ Next.js
- ✅ مجاني للمشاريع الصغيرة
- ✅ نشر تلقائي مع كل تحديث
- ✅ SSL مجاني
- ✅ CDN عالي السرعة

### خطوات النشر على Vercel:

#### 1. التحضير
```bash
# رفع المشروع إلى GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/lomrah.git
git push -u origin main
```

#### 2. النشر على Vercel
1. اذهب إلى [vercel.com](https://vercel.com)
2. سجل حساب أو سجل دخول بـ GitHub
3. اضغط "New Project"
4. اختر مستودع GitHub الخاص بك
5. Vercel سيكتشف تلقائياً أنه Next.js
6. اضغط "Deploy"

#### 3. إعدادات قاعدة البيانات
```bash
# الخيار 1: Vercel Postgres (موصى به)
- من لوحة تحكم Vercel
- اذهب إلى Storage > Create Database
- اختر Postgres
- انسخ DATABASE_URL

# الخيار 2: قاعدة بيانات خارجية
- Supabase
- PlanetScale
- Railway
```

#### 4. إعدادات متغيرات البيئة في Vercel
1. من لوحة تحكم المشروع
2. اذهب إلى Settings > Environment Variables
3. أضف المتغيرات:
   - `DATABASE_URL`
   - `NEXTAUTH_URL` (رابط موقعك)
   - `NEXTAUTH_SECRET` (سعر عشوائي)

#### 5. تشغيل الـ Seed
```bash
# من لوحة تحكم Vercel
- اذهب إلى Logs
- ابحث عن "Seed" أو قم بتشغيله يدوياً
```

## 🔄 النشر التلقائي

### مع كل تحديث على GitHub:
1. ادفع التغييرات إلى GitHub
   ```bash
   git add .
   git commit -m "Update"
   git push
   ```

2. Vercel سينشر تلقائياً التغييرات

## 🌐 الخيارات الأخرى

### Netlify
```bash
# بناء المشروع
npm run build

# رفع مجلد .next إلى Netlify
```

### استضافة تقليدية (cPanel)
```bash
# بناء المشروع
npm run build

# رفع الملفات
- مجلد .next
- ملف package.json
- ملفات الإعدادات
```

## 🛠️ استكشاف الأخطاء

### مشاكل شائعة:
1. **DATABASE_URL غير صحيح**
   - تأكد من رابط قاعدة البيانات صحيح
   
2. **NEXTAUTH_SECRET مفقود**
   - أنشئ سعر عشوائي: `openssl rand -base64 32`
   
3. **Prisma errors**
   - تأكد من تشغيل `npx prisma generate`
   - تأكد من تطابق الـ schema

## 📞 المساعدة

### روابط مفيدة:
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Prisma Deployment](https://www.prisma.io/docs/deployment)

### إذا واجهت مشاكل:
1. تحقق من Logs في Vercel
2. تأكد من متغيرات البيئة صحيحة
3. تأكد من قاعدة البيانات تعمل
