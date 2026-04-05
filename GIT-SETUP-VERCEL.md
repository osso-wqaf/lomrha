# 🚀 Git Setup & Vercel Deployment - الحل الكامل

## ❌ المشكلة الحالية

```
Module not found: Can't resolve '@/components/ui/button'
```

**السبب:** المشروع ليس Git repository، لذلك Vercel لا يستطيع الوصول لجميع الملفات!

---

## ✅ الحل الكامل (خطوة بخطوة)

### الخطوة 1: إنشاء Git Repository

```bash
# في Terminal (PowerShell)
cd "c:\Users\ossowq\Desktop\untitled folder"

# إنشاء Git repository
git init

# إضافة جميع الملفات
git add .

# أول commit
git commit -m "Initial commit - Lomrah website with SEO optimization"
```

### الخطوة 2: إنشاء GitHub Repository

#### الطريقة 1: عبر GitHub Website
```
1. اذهب إلى https://github.com/new
2. Repository name: lomrah-website
3. Description: Professional web development company website
4. Public أو Private (اختر ما تريد)
5. لا تختر "Initialize with README" (لأن لديك ملفات بالفعل)
6. اضغط "Create repository"
```

#### الطريقة 2: عبر GitHub CLI (إذا كان مثبتاً)
```bash
gh repo create lomrah-website --public --source=. --remote=origin --push
```

### الخطوة 3: ربط المشروع بـ GitHub

```bash
# استبدل YOUR_USERNAME باسم المستخدم الخاص بك
git remote add origin https://github.com/YOUR_USERNAME/lomrah-website.git

# أو إذا كنت تستخدم SSH:
# git remote add origin git@github.com:YOUR_USERNAME/lomrah-website.git

# Push الملفات
git branch -M main
git push -u origin main
```

### الخطوة 4: ربط Vercel بـ GitHub

```
1. اذهب إلى https://vercel.com/new
2. اضغط "Import Git Repository"
3. اختر GitHub
4. ابحث عن "lomrah-website"
5. اضغط "Import"
```

### الخطوة 5: إعداد Environment Variables في Vercel

```
Settings → Environment Variables → أضف:

1. NEXT_PUBLIC_APP_URL = https://your-project.vercel.app
2. DATABASE_URL = postgresql://... (من Vercel Postgres)
3. NEXTAUTH_SECRET = [generate with: openssl rand -base64 32]
4. NEXTAUTH_URL = https://your-project.vercel.app
```

### الخطوة 6: Deploy!

```
Vercel سيبدأ البناء تلقائياً بعد الربط
```

---

## 🔧 إذا كنت قد ربطت Vercel بالفعل

### الخيار 1: حذف المشروع وإعادة الربط

```
1. Vercel Dashboard → Project Settings → General
2. انزل للأسفل → Delete Project
3. اتبع الخطوات 1-6 أعلاه
```

### الخيار 2: تحديث Git Repository

```bash
# في Terminal
cd "c:\Users\ossowq\Desktop\untitled folder"

# إنشاء Git repository
git init
git add .
git commit -m "Initial commit"

# ربط بـ GitHub repository الموجود
git remote add origin https://github.com/osso-wqaf/lomrha-v1.git
git branch -M main
git push -u origin main --force
```

---

## 📋 .gitignore (تأكد من وجوده)

أنشئ ملف `.gitignore` في root:

```gitignore
# Dependencies
node_modules
.pnp
.pnp.js

# Testing
coverage

# Next.js
.next
out
build
dist

# Production
.vercel

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# OS
.DS_Store
*.pem
Thumbs.db

# IDE
.vscode
.idea
*.swp
*.swo
*~

# Database
prisma/dev.db
prisma/dev.db-journal
*.db
*.db-journal

# Misc
*.log
.cache
```

---

## ✅ Checklist الكامل

### Git Setup
- [ ] `git init` تم تنفيذه
- [ ] `git add .` تم تنفيذه
- [ ] `git commit` تم تنفيذه
- [ ] GitHub repository تم إنشاؤه
- [ ] `git remote add origin` تم تنفيذه
- [ ] `git push` تم تنفيذه بنجاح

### Vercel Setup
- [ ] Vercel متصل بـ GitHub repository
- [ ] Environment Variables تم إضافتها
- [ ] Build يعمل بنجاح
- [ ] الموقع يعمل على Vercel URL

---

## 🎯 الأوامر الكاملة (نسخ ولصق)

```bash
# 1. إنشاء Git repository
cd "c:\Users\ossowq\Desktop\untitled folder"
git init
git add .
git commit -m "Initial commit - Lomrah website"

# 2. ربط بـ GitHub (استبدل YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/lomrah-website.git
git branch -M main
git push -u origin main

# إذا طلب username/password:
# Username: your-github-username
# Password: your-personal-access-token (ليس كلمة المرور!)
```

### كيفية إنشاء Personal Access Token:
```
1. GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token (classic)
4. اختر "repo" scope
5. Generate token
6. انسخ التوكن (لن تراه مرة أخرى!)
```

---

## 🔄 بعد Push إلى GitHub

### في Vercel:
```
1. New Project
2. Import Git Repository
3. اختر lomrah-website
4. Configure Project:
   - Framework: Next.js
   - Root Directory: ./
   - Build Command: npm run build
   - Output Directory: .next
5. Environment Variables: أضف الأربعة المطلوبة
6. Deploy
```

---

## 🆘 حل المشاكل

### "fatal: not a git repository"
```bash
git init
```

### "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/lomrah-website.git
```

### "failed to push"
```bash
git push -u origin main --force
```

### "Authentication failed"
استخدم Personal Access Token بدلاً من كلمة المرور

---

## 📞 الدعم

إذا واجهت مشاكل:
1. تأكد من تثبيت Git: `git --version`
2. تأكد من تسجيل الدخول لـ GitHub
3. استخدم Personal Access Token للـ authentication
4. تحقق من Build Logs في Vercel

---

**الحالة:** جاهز للتنفيذ - اتبع الخطوات بالترتيب!
