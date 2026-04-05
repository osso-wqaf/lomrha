# 🚀 دليل البناء والرفع - خطوة بخطوة

## ✅ التحضيرات (تمت)

- ✅ تم تفعيل Static Export في `next.config.mjs`
- ✅ تم حذف API routes (غير مدعومة)
- ✅ تم حذف Admin panel (غير مدعوم)
- ✅ تم تحديث Prisma لـ PostgreSQL

---

## 🔨 الخطوة 1: البناء المحلي

افتح PowerShell في مجلد المشروع:

```powershell
cd "c:\Users\ossowq\Desktop\untitled folder"

# تثبيت dependencies (إذا لم تكن مثبتة)
npm install

# بناء المشروع
npm run build
```

### ما سيحدث:
```
✓ Collecting page data
✓ Generating static pages
✓ Finalizing page optimization
✓ Export successful!

المخرجات في: out/
```

---

## 📁 الخطوة 2: التحقق من المخرجات

بعد البناء، ستجد مجلد `out/` يحتوي على:

```
out/
├── index.html              (الصفحة الرئيسية)
├── about/
│   └── index.html
├── services/
│   ├── index.html
│   ├── web-development/
│   ├── ai-solutions/
│   ├── automation/
│   └── security/
├── portfolio/
│   └── index.html
├── blog/
│   └── index.html
├── contact/
│   └── index.html
├── sitemap.xml
├── robots.txt
├── _next/
│   └── static/
└── ...
```

---

## 📤 الخطوة 3: رفع الملفات

### الطريقة 1: cPanel File Manager (الأسهل)

```
1. سجل دخول لـ cPanel
   URL: https://yourdomain.com:2083
   
2. افتح File Manager
   
3. اذهب إلى public_html/
   
4. احذف المحتوى القديم:
   - index.html
   - أي ملفات قديمة
   
5. ارفع محتويات مجلد out/:
   - اضغط Upload
   - اختر جميع الملفات من out/
   - انتظر اكتمال الرفع
   
6. تأكد من الأذونات:
   - Permissions: 644 للملفات
   - Permissions: 755 للمجلدات
```

### الطريقة 2: FTP (FileZilla)

```
1. افتح FileZilla

2. اتصل بالسيرفر:
   Host: ftp.yourdomain.com
   Username: your-cpanel-username
   Password: your-cpanel-password
   Port: 21
   
3. في الجانب الأيمن (Remote):
   اذهب إلى /public_html/
   
4. في الجانب الأيسر (Local):
   اذهب إلى: c:\Users\ossowq\Desktop\untitled folder\out\
   
5. اختر جميع الملفات والمجلدات من out/
   
6. اسحبها إلى public_html/
   
7. انتظر اكتمال الرفع
```

### الطريقة 3: SSH/SCP (للمتقدمين)

```bash
# على جهازك
cd "c:\Users\ossowq\Desktop\untitled folder"

# رفع الملفات
scp -r out/* username@yourdomain.com:/home/username/public_html/
```

---

## 🔧 الخطوة 4: إعداد .htaccess (مهم!)

أنشئ ملف `.htaccess` في `public_html/`:

```apache
# Enable GZIP Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/html "access plus 1 hour"
</IfModule>

# Security Headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "DENY"
  Header set X-XSS-Protection "1; mode=block"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

# Redirect to HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Handle trailing slashes
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} !(.*)/$
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1/ [L,R=301]
```

---

## ✅ الخطوة 5: التحقق من عمل الموقع

```
1. افتح المتصفح
2. اذهب إلى: https://yourdomain.com
3. تحقق من:
   ✓ الصفحة الرئيسية تعمل
   ✓ جميع الروابط تعمل
   ✓ الصور تظهر
   ✓ CSS يعمل
   ✓ sitemap.xml موجود: /sitemap.xml
   ✓ robots.txt موجود: /robots.txt
```

---

## 🐛 حل المشاكل

### المشكلة: الصفحات تعطي 404
**الحل:**
```
تأكد من رفع المجلدات الفرعية:
- about/index.html
- services/index.html
- إلخ
```

### المشكلة: CSS لا يعمل
**الحل:**
```
تأكد من رفع مجلد _next/:
- _next/static/
- _next/...
```

### المشكلة: الصور لا تظهر
**الحل:**
```
تأكد من الأذونات:
chmod 644 للملفات
chmod 755 للمجلدات
```

### المشكلة: HTTPS لا يعمل
**الحل:**
```
في cPanel:
1. SSL/TLS Status
2. Run AutoSSL
3. انتظر اكتمال التثبيت
```

---

## 📊 بعد النشر

### 1. Google Search Console
```
1. https://search.google.com/search-console
2. Add Property
3. Verify ownership
4. Submit sitemap: https://yourdomain.com/sitemap.xml
```

### 2. Google Analytics
```
1. أنشئ GA4 property
2. احصل على Measurement ID
3. أضفه في src/app/layout.tsx
4. أعد البناء والرفع
```

### 3. اختبار الأداء
```
1. https://pagespeed.web.dev/
2. أدخل رابط موقعك
3. تحقق من النتائج
```

---

## 🔄 التحديثات المستقبلية

عند تحديث المحتوى:

```powershell
# 1. عدّل الملفات
# 2. أعد البناء
npm run build

# 3. ارفع محتويات out/ الجديدة
# (استبدل الملفات القديمة)
```

---

## 📞 الدعم

إذا واجهت مشاكل:
1. تحقق من error logs في cPanel
2. تأكد من الأذونات
3. تحقق من .htaccess
4. امسح cache المتصفح

---

**الحالة:** ✅ جاهز للبناء والرفع!

**الخطوة التالية:** نفذ `npm run build` الآن!
