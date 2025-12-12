# 📰 نظام تجميع ونشر أخبار التقنية

نظام متكامل لجمع أخبار التقنية من مصادر RSS، معالجتها بالذكاء الاصطناعي، ونشرها على Blogger مع واجهة تحكم حديثة.

## 🎯 المميزات الرئيسية

### ✨ الواجهة الأمامية (React.js)
- ✅ عرض أحدث المقالات من Blogger
- ✅ تصفية متقدمة (مصدر، تاريخ، كلمات مفتاحية)
- ✅ صفحة مقالة كاملة
- ✅ تصميم Mobile First مع TailwindCSS
- ✅ حفظ المقالات للقراءة لاحقاً
- ✅ معاينة الأخبار القادمة
- ✅ تصميم حديث يشبه The Verge

### 🎛️ لوحة التحكم (Dashboard)
- ✅ إدارة المصادر (إضافة، حذف، تفعيل، تعطيل)
- ✅ التحكم بإعدادات الذكاء الاصطناعي
- ✅ اختيار الكلمات المفتاحية
- ✅ إدارة جدولة الحصول على الأخبار
- ✅ أزرار جلب وونشر الأخبار فوراً
- ✅ عرض السجلات من n8n

### ⚙️ النظام الخلفي (n8n)
- ✅ قراءة تغذيات RSS المتعددة
- ✅ تنظيف HTML والمحتوى
- ✅ كشف وإزالة التكرارات
- ✅ إعادة صياغة AI محترفة
- ✅ حفظ كمسودات
- ✅ نشر على Blogger
- ✅ تسجيل العمليات

## 🚀 البدء السريع

### المتطلبات
- Node.js 16+ و npm
- n8n (محلي أو سحابي)
- حساب Blogger
- مفتاح OpenAI API

### 1️⃣ تثبيت الواجهة الأمامية

```bash
cd frontend
npm install
npm run dev
```

الواجهة ستكون متاحة على `http://localhost:3000`

### 2️⃣ تثبيت البرنامج الخلفي

```bash
cd backend
npm install
cp .env.example .env
# عدّل ملف .env بالقيم الصحيحة
npm run dev
```

الـ API ستكون متاحة على `http://localhost:3001`

### 3️⃣ إعداد n8n

#### الخيار 1: تثبيت محلي
```bash
npm install -g n8n
n8n start
```

#### الخيار 2: استخدام Docker
```bash
docker run -it -p 5678:5678 \
  -e DB_TYPE=sqlite \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

#### الخيار 3: استخدام سحابة n8n
- اذهب إلى [n8n.cloud](https://n8n.cloud)
- أنشئ حساب مجاني
- استوردالمخطط من `n8n-workflow/news-aggregator-workflow.json`

### 4️⃣ استيراد مخطط n8n

1. افتح واجهة n8n على `http://localhost:5678`
2. انقر على "+" لإنشاء workflow جديد
3. انقر على "Import from file"
4. اختر الملف `n8n-workflow/news-aggregator-workflow.json`

## 🔧 الإعدادات المطلوبة

### متغيرات البيئة (backend/.env)

```env
# التطوير
NODE_ENV=development
PORT=3001
JWT_SECRET=your-secret-key-here

# قاعدة البيانات (اختياري)
MONGO_URI=mongodb://localhost:27017/news-aggregator

# n8n Webhook
N8N_WEBHOOK_URL=http://localhost:5678/webhook

# Blogger API
BLOGGER_API_KEY=your-api-key-here
BLOGGER_BLOG_ID=your-blog-id-here

# OpenAI
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxx

# Admin Token
ADMIN_TOKEN=your-secure-token
```

### متغيرات n8n

في إعدادات n8n، اضبط:
- `OPENAI_API_KEY` - مفتاح OpenAI
- `BLOGGER_API_KEY` - مفتاح Blogger
- `BLOGGER_BLOG_ID` - معرف المدونة
- `ADMIN_TOKEN` - رمز المسؤول للـ API

## 🔐 الأمان

### تسجيل الدخول
```
رابط: http://localhost:3000/login
الرمز (Token): أي قيمة غير فارغة (للتطوير)
```

### حماية الـ API
- جميع طلبات API تتطلب `Authorization: Bearer {token}`
- الرموز يتم حفظها في localStorage
- يتم التحقق من الرموز في middleware

## 🌐 نشر على الإنترنت

### نشر React على Netlify

```bash
# 1. بناء المشروع
cd frontend
npm run build

# 2. إنشاء حساب Netlify وربط المشروع
npm install -g netlify-cli
netlify login
netlify init

# 3. نشر مباشر
netlify deploy --prod
```

### نشر البرنامج الخلفي على Railway

```bash
# 1. تثبيت Railway CLI
npm install -g @railway/cli

# 2. تسجيل الدخول
railway login

# 3. إنشاء project جديد
railway init

# 4. نشر
railway up
```

### نشر n8n على Railway/Render

**خيار 1: Railway**
```bash
railway init
railway up
```

**خيار 2: Render**
1. اذهب إلى [render.com](https://render.com)
2. الربط مع GitHub
3. اختر Docker deployment
4. اضبط متغيرات البيئة
5. Deploy

**خيار 3: n8n.cloud (الأفضل)**
- استخدم النسخة السحابية المدارة من n8n
- لا تحتاج لاستضافة خاصة
- موثوقية عالية

## 📱 الصفحات المتاحة

### للمستخدمين العاديين
- **الرئيسية** (`/`) - عرض أحدث المقالات
- **المحفوظة** (`/saved`) - المقالات المحفوظة
- **المسودات** (`/drafts`) - الأخبار القادمة
- **الإعدادات** (`/settings`) - إعدادات المستخدم

### للمسؤولين
- **لوحة التحكم** (`/dashboard`) - إدارة شاملة
  - إدارة المصادر
  - إعدادات الذكاء الاصطناعي
  - عرض السجلات
  - أزرار التحكم

## 🔌 API Endpoints

### المقالات
- `GET /api/posts` - الحصول على المقالات
- `GET /api/posts/:id` - المقالة الواحدة
- `POST /api/posts/:id/save` - حفظ مقالة
- `DELETE /api/posts/:id/save` - إزالة من المحفوظات
- `GET /api/posts/saved/all` - المقالات المحفوظة

### المسودات
- `GET /api/drafts` - جميع المسودات
- `GET /api/drafts/:id` - مسودة واحدة
- `POST /api/drafts` - إنشاء مسودة
- `PUT /api/drafts/:id` - تعديل مسودة
- `DELETE /api/drafts/:id` - حذف مسودة
- `POST /api/drafts/:id/publish` - نشر المسودة

### المصادر
- `GET /api/sources` - جميع المصادر
- `POST /api/sources` - إضافة مصدر
- `PUT /api/sources/:id` - تعديل مصدر
- `DELETE /api/sources/:id` - حذف مصدر
- `PATCH /api/sources/:id/toggle` - تفعيل/تعطيل

### الإعدادات
- `GET /api/settings` - الحصول على الإعدادات
- `POST /api/settings` - حفظ الإعدادات
- `PUT /api/settings/ai` - إعدادات AI
- `PUT /api/settings/scheduler` - إعدادات الجدولة

### السجلات
- `GET /api/logs` - السجلات
- `POST /api/logs` - إضافة سجل
- `POST /api/logs/clear` - مسح السجلات

### الجدولة
- `POST /api/scheduler/reset` - إعادة تعيين الجدولة
- `POST /api/fetch-now` - جلب الأخبار فوراً
- `POST /api/publish-now/:id` - نشر فوراً

## 🎨 البرومبت المستخدم في n8n

```
أعد صياغة هذا الخبر التقني بأسلوب احترافي وسلس،
مع الاحتفاظ بجميع المعلومات المهمة، وإزالة أي معلومات غير ضرورية.
أضف:
- عنوان SEO قوي
- وصف Meta Description
- مقدمة قصيرة
- خلاصة للمقال
- تحسين الكلمات المفتاحية
- الكتابة بأسلوب بشري بعيد عن الروبوت
- ممنوع نسخ أكثر من 20% من المصدر
- ممنوع صياغة متحيزة
```

## 🔗 ربط Blogger API

### 1. إنشاء مشروع Google Cloud

1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com)
2. أنشئ مشروع جديد
3. فعّل Blogger API:
   - البحث عن "Blogger API"
   - انقر "Enable"

### 2. إنشاء OAuth 2.0 Credentials

1. اذهب إلى "Credentials"
2. انقر "Create Credentials" > "OAuth client ID"
3. اختر "Web application"
4. أضف URIs المصرحة:
   - `http://localhost:3000`
   - `http://localhost:3001`
   - رابط Netlify (عند النشر)

### 3. الحصول على معرف المدونة

```bash
# في Blogger:
# انقر على "Settings" > "Basic"
# ستجد Blog ID في الرابط أو الصفحة
# مثال: 123456789
```

### 4. إضافة الفتاحيس إلى ملف .env

```env
BLOGGER_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxx
BLOGGER_BLOG_ID=123456789
```

## 📦 بنية المشروع

```
news-aggregator/
├── frontend/                    # React.js Application
│   ├── src/
│   │   ├── components/         # React Components
│   │   ├── pages/              # Pages
│   │   ├── hooks/              # Custom Hooks
│   │   ├── lib/                # API & utilities
│   │   ├── store/              # Zustand Store
│   │   └── App.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/                     # Node.js/Express API
│   ├── src/
│   │   ├── routes/             # API Routes
│   │   ├── middleware/         # Express Middleware
│   │   └── server.js
│   └── package.json
│
├── n8n-workflow/               # n8n Workflow
│   └── news-aggregator-workflow.json
│
├── api/                        # API Documentation
│   └── README.md
│
└── docs/                       # Documentation
    ├── INSTALLATION.md
    ├── DEPLOYMENT.md
    └── API.md
```

## 🐛 استكشاف الأخطاء

### الخطأ: CORS
```
Access to XMLHttpRequest from origin blocked by CORS
```
**الحل:** تأكد من تفعيل CORS في backend `server.js`

### الخطأ: رمز مفقود
```
No token provided
```
**الحل:** سجّل الدخول أولاً أو أضف الرمز في localStorage

### الخطأ: OpenAI API
```
Invalid API Key
```
**الحل:** تحقق من OPENAI_API_KEY في متغيرات n8n

## 📚 موارد إضافية

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [TailwindCSS Docs](https://tailwindcss.com)
- [n8n Documentation](https://docs.n8n.io)
- [Blogger API](https://developers.google.com/blogger/docs/3.0/getting_started)
- [OpenAI API](https://platform.openai.com/docs)

## 📝 الترخيص

MIT License - انظر LICENSE للتفاصيل

## 👨‍💻 المساهمة

نرحب بالمساهمات! الرجاء:

1. Fork المشروع
2. أنشئ فرع للميزة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## 📞 الدعم

للأسئلة والدعم، الرجاء فتح issue على GitHub.

---

**آخر تحديث:** ديسمبر 2024
**الإصدار:** 1.0.0
