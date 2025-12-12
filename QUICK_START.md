# ⚡ البدء السريع

## 🎯 الخطوات الأساسية

### 1. تثبيت الأدوات المطلوبة

```bash
# Node.js و npm (تحميل من https://nodejs.org)
node --version
npm --version

# اختياري: Docker (لسهولة التطوير)
docker --version
docker-compose --version
```

### 2. استنساخ المشروع

```bash
git clone https://github.com/your-username/news-aggregator.git
cd news-aggregator
```

### 3. خيار التطوير المحلي (السريع)

#### بدون Docker (موصى به للمبتدئين)

```bash
# تثبيت Frontend
cd frontend
npm install
npm run dev
# سيعمل على http://localhost:3000

# في terminal جديد - تثبيت Backend
cd backend
npm install
npm run dev
# سيعمل على http://localhost:3001
```

#### مع Docker (للمحترفين)

```bash
# تشغيل جميع الخدمات
docker-compose up -d

# المتاحة:
# Frontend: http://localhost:3000
# Backend: http://localhost:3001
# MongoDB: localhost:27017
# n8n: http://localhost:5678
# Redis: localhost:6379
```

### 4. تكوين n8n

#### الخيار الأول: n8n Local (الأسهل للتطوير)

```bash
# إذا لم تكن تستخدم Docker:
npm install -g n8n
n8n start
# سيعمل على http://localhost:5678
```

#### الخيار الثاني: n8n Cloud (الموصى به)

1. اذهب إلى https://n8n.cloud
2. أنشئ حساب مجاني
3. في لوحة التحكم، انقر "Import"
4. اختر الملف `n8n-workflow/news-aggregator-workflow.json`

### 5. إعداد متغيرات البيئة

```bash
# Backend
cd backend
cp .env.example .env
# عدّل .env بالقيم الفعلية:
# OPENAI_API_KEY=sk-xxx
# BLOGGER_API_KEY=xxx
# BLOGGER_BLOG_ID=xxx
```

### 6. أول تسجيل دخول

```
الرابط: http://localhost:3000/login
الرمز: أي قيمة غير فارغة (مثل: admin123)
```

---

## 📱 الميزات الأساسية الجاهزة للاختبار

| الميزة | الرابط | الحالة |
|--------|--------|--------|
| الصفحة الرئيسية | `http://localhost:3000/` | ✅ جاهز |
| صفحة المقال | `http://localhost:3000/article/1` | ✅ جاهز |
| المقالات المحفوظة | `http://localhost:3000/saved` | ✅ جاهز |
| المسودات | `http://localhost:3000/drafts` | ✅ جاهز |
| لوحة التحكم | `http://localhost:3000/dashboard` | ✅ جاهز |
| API - المقالات | `http://localhost:3001/api/posts` | ✅ جاهز |
| API - المصادر | `http://localhost:3001/api/sources` | ✅ جاهز |

---

## 🧪 اختبار سريع

### اختبار Frontend
```bash
cd frontend
npm run dev
# اذهب إلى http://localhost:3000
```

### اختبار Backend API
```bash
curl -H "Authorization: Bearer demo-token" \
  http://localhost:3001/api/posts
```

### اختبار n8n
```bash
# انقر على "Test Workflow" في واجهة n8n
```

---

## 🔗 الروابط الهامة

| الخدمة | الرابط | بيانات الدخول |
|--------|--------|-------|
| Frontend | http://localhost:3000 | أي رمز |
| API Backend | http://localhost:3001 | Bearer token |
| n8n | http://localhost:5678 | admin / admin123 |
| MongoDB (Docker) | localhost:27017 | admin / password |

---

## 📚 المراجع السريعة

```bash
# عرض الملفات الرئيسية
tree -L 2

# عرض حالة الخدمات
ps aux | grep node

# إيقاف الخدمات
# Ctrl + C في كل terminal

# مسح بيانات MongoDB
mongo --username admin --password password --authenticationDatabase admin
# db.dropDatabase()
```

---

## ❌ استكشاف الأخطاء الشائعة

### الخطأ: Port already in use

```bash
# البحث عن البرنامج الذي يستخدم المنفذ
lsof -i :3000  # للـ port 3000
lsof -i :3001  # للـ port 3001

# إيقاف البرنامج
kill -9 <PID>
```

### الخطأ: npm not found

```bash
# تثبيت Node.js من https://nodejs.org
# أو باستخدام nvm
nvm install 18
nvm use 18
```

### الخطأ: CORS Error

```
تأكد من تشغيل البرنامج الخلفي على http://localhost:3001
وأن Frontend يصل إليه بشكل صحيح
```

### الخطأ: لا يوجد بيانات

```
تحقق من:
1. هل MongoDB تعمل؟
2. هل n8n نشر البيانات؟
3. هل ترى السجلات في Dashboard > Logs؟
```

---

## 🚀 التطوير

### بنية المشروع

```
├── frontend/          # React.js
│   ├── src/
│   │   ├── components/   # المكونات
│   │   ├── pages/        # الصفحات
│   │   ├── hooks/        # الـ hooks
│   │   ├── lib/          # API و utilities
│   │   └── store/        # Zustand Store
│   └── package.json
│
├── backend/           # Node.js/Express
│   ├── src/
│   │   ├── routes/       # API Routes
│   │   └── middleware/   # Middleware
│   └── package.json
│
├── n8n-workflow/      # n8n Workflow
│   └── news-aggregator-workflow.json
│
└── docs/              # التوثيق
```

### إضافة ميزة جديدة

1. **Frontend:**
   ```bash
   cd frontend
   # أضف صفحة أو مكون
   # استخدم الـ API الموجودة
   npm run dev
   ```

2. **Backend:**
   ```bash
   cd backend
   # أضف route جديد في routes/
   # اختبر مع curl
   npm run dev
   ```

3. **n8n:**
   - أضف nodes جديدة للمخطط
   - اختبر مع "Test Workflow"
   - استورد المخطط الجديد

---

## 💡 نصائح مهمة

1. **استخدم الـ console logs للـ debugging:**
   ```javascript
   console.log('Debug:', data)
   ```

2. **استخدم Network tab في المتصفح:**
   - F12 > Network tab
   - شاهد الطلبات والردود

3. **احفظ ملف .env بأمان:**
   - لا تشاركها على GitHub
   - استخدم .env.example

4. **اختبر محلياً قبل النشر:**
   ```bash
   npm run build
   npm run preview
   ```

---

## 📞 تحتاج إلى مساعدة؟

1. اقرأ `README.md` للمزيد من التفاصيل
2. ابحث في `docs/` عن الإجابات
3. افتح issue على GitHub
4. تواصل مع الفريق

---

**استمتع بالتطوير! 🎉**

آخر تحديث: ديسمبر 2024
