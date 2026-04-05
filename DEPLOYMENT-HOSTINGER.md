# 🚀 دليل نشر الموقع على Hostinger VPS

## 📋 المتطلبات الأساسية

### 1. الاتصال بالخادم
```bash
ssh root@72.62.213.76
```

### 2. تثبيت Node.js على الخادم
```bash
# تحديث النظام
apt update && apt upgrade -y

# تثبيت Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# التحقق من التثبيت
node --version
npm --version
```

### 3. تثبيت PM2 (Process Manager)
```bash
npm install -g pm2
```

## 📤 رفع الملفات باستخدام SCP

### الخيار 1: رفع المجلد بأكمله
```bash
# من جهازك المحلي (استبدل المسار حسب موقع مشروعك)
scp -r "C:/Users/ossowq/Desktop/untitled folder" root@72.62.213.76:/root/lomrah-website
```

### الخيار 2: رفع ملفات معينة (موصى به)
```bash
# إنشاء مجلد مؤقت على الخادم
ssh root@72.62.213.76 "mkdir -p /root/lomrah-website"

# رفع الملفات الأساسية
scp -r "C:/Users/ossowq/Desktop/untitled folder/src" root@72.62.213.76:/root/lomrah-website/
scp "C:/Users/ossowq/Desktop/untitled folder/package.json" root@72.62.213.76:/root/lomrah-website/
scp "C:/Users/ossowq/Desktop/untitled folder/tailwind.config.ts" root@72.62.213.76:/root/lomrah-website/
scp "C:/Users/ossowq/Desktop/untitled folder/next.config.js" root@72.62.213.76:/root/lomrah-website/ 2>/dev/null || echo "next.config.js not found"
scp -r "C:/Users/ossowq/Desktop/untitled folder/prisma" root@72.62.213.76:/root/lomrah-website/
scp -r "C:/Users/ossowq/Desktop/untitled folder/public" root@72.62.213.76:/root/lomrah-website/ 2>/dev/null || echo "public folder not found"
```

## 🔧 إعداد الموقع على الخادم

### 1. الدخول إلى الخادم والانتقال للمشروع
```bash
ssh root@72.62.213.76
cd /root/lomrah-website
```

### 2. تثبيت الاعتماديات
```bash
npm install
```

### 3. إعداد متغيرات البيئة
```bash
# إنشاء ملف .env.production
cat > .env.production << EOF
NODE_ENV=production
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://72.62.213.76:3000"
NEXTAUTH_SECRET="$(openssl rand -base64 32)"
EOF
```

### 4. بناء المشروع
```bash
npm run build
```

### 5. إعداد قاعدة البيانات
```bash
# توليد Prisma Client
npx prisma generate

# تشغيل الـ migrations
npx prisma migrate deploy

# تشغيل الـ seed (إذا كان موجود)
npx prisma db seed 2>/dev/null || echo "Seed completed"
```

## 🚀 تشغيل الموقع

### 1. تشغيل باستخدام PM2
```bash
# إنشاء ملف ecosystem.config.js
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'lomrah-website',
    script: 'npm',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env_file: '.env.production'
  }]
};
EOF

# تشغيل التطبيق
pm2 start ecosystem.config.js

# حفظ الإعدادات
pm2 save

# تشغيل PM2 عند إعادة تشغيل الخادم
pm2 startup
```

### 2. التحقق من تشغيل الموقع
```bash
# عرض حالة العمليات
pm2 status

# عرض الـ logs
pm2 logs

# اختبار الموقع محلياً
curl http://localhost:3000
```

## 🔥 إعداد Firewall

### 1. السماح بمنفذ 3000
```bash
# إذا كنت تستخدم UFW
ufw allow 3000
ufw enable

# أو إذا كنت تستخدم iptables
iptables -A INPUT -p tcp --dport 3000 -j ACCEPT
```

## 🌐 الوصول للموقع

### 1. الوصول المباشر
```
http://72.62.213.76:3000
```

### 2. إعداد Nginx (اختياري - للوصول عبر port 80)
```bash
# تثبيت Nginx
apt install nginx -y

# إنشاء ملف إعدادات
cat > /etc/nginx/sites-available/lomrah << EOF
server {
    listen 80;
    server_name 72.62.213.76;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

# تفعيل الموقع
ln -s /etc/nginx/sites-available/lomrah /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

## 📋 أوامر الصيانة

### إدارة PM2
```bash
# إعادة تشغيل الموقع
pm2 restart lomrah-website

# إيقاف الموقع
pm2 stop lomrah-website

# عرض الـ logs
pm2 logs lomrah-website

# تحديث الموقع (بعد رفع ملفات جديدة)
pm2 restart lomrah-website
```

### تحديث الموقع
```bash
# على جهازك المحلي - رفع التغييرات
scp -r "C:/Users/ossowq/Desktop/untitled folder/src" root@72.62.213.76:/root/lomrah-website/
scp "C:/Users/ossowq/Desktop/untitled folder/package.json" root@72.62.213.76:/root/lomrah-website/

# على الخادم - التحديث
cd /root/lomrah-website
npm install
npm run build
pm2 restart lomrah-website
```

## 🔧 استكشاف الأخطاء

### مشاكل شائعة وحلولها
```bash
# إذا لم يعمل الموقع
pm2 logs lomrah-website

# إذا كانت هناك مشاكل في الاعتماديات
rm -rf node_modules package-lock.json
npm install

# إذا كانت هناك مشاكل في قاعدة البيانات
npx prisma migrate dev
npx prisma generate

# إذا كان المنفذ محجوب
netstat -tlnp | grep :3000
```

## 🎞️ النتيجة النهائية

الموقع سيعمل على:
- **بدون Nginx**: `http://72.62.213.76:3000`
- **مع Nginx**: `http://72.62.213.76`

## 📞 المساعدة

إذا واجهت أي مشاكل:
1. تحقق من الـ logs: `pm2 logs`
2. تأكد من المنافذ مفتوحة
3. تحقق من Firewall settings
4. تأكد من Node.js و npm يعملان بشكل صحيح
