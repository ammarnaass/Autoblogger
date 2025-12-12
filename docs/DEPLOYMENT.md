# 🚀 دليل النشر (Deployment)

## 🌍 نشر على الإنترنت

### 1. نشر Frontend على Netlify

#### الخطوة 1: تجهيز البناء

```bash
cd frontend
npm install
npm run build
```

#### الخطوة 2: إنشاء حساب Netlify

1. اذهب إلى [netlify.com](https://netlify.com)
2. سجّل دخول باستخدام GitHub
3. انقر "New site from Git"

#### الخطوة 3: توصيل المستودع

1. اختر GitHub
2. اختر المستودع
3. اضبط إعدادات البناء:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

#### الخطوة 4: متغيرات البيئة

في إعدادات Netlify:
```
Build environment variables:
VITE_API_URL=https://api.example.com
```

#### الخطوة 5: النشر التلقائي

Netlify سيُعيد النشر تلقائياً عند كل push

### 2. نشر Backend على Railway

#### الخطوة 1: تحضير المشروع

تأكد من وجود `Procfile` في جذر backend:
```
web: npm run start
```

#### الخطوة 2: إنشاء حساب Railway

1. اذهب إلى [railway.app](https://railway.app)
2. سجّل دخول باستخدام GitHub
3. انقر "New Project"

#### الخطوة 3: توصيل Git

1. اختر "Deploy from GitHub"
2. اختر المستودع الخاص بك
3. اختر البرنامج الخلفي

#### الخطوة 4: متغيرات البيئة

في إعدادات المتغيرات:
```
NODE_ENV=production
PORT=3001
JWT_SECRET=your-secret-key
MONGO_URI=your-mongodb-url
N8N_WEBHOOK_URL=https://n8n.example.com/webhook
BLOGGER_API_KEY=xxx
BLOGGER_BLOG_ID=xxx
OPENAI_API_KEY=sk-xxx
ADMIN_TOKEN=xxx
```

#### الخطوة 5: قاعدة البيانات (اختياري)

Railway توفر MongoDB إضافياً:
1. انقر "+ New"
2. اختر "MongoDB"
3. Railway سيوفر `MONGO_URI` تلقائياً

### 3. نشر n8n على Railway

#### الخطوة 1: استخدام Docker

```dockerfile
# Dockerfile في جذر n8n-workflow
FROM n8nio/n8n:latest

ENV DB_TYPE=postgres
ENV DB_POSTGRESDB_HOST=your-db-host
ENV DB_POSTGRESDB_PORT=5432
ENV DB_POSTGRESDB_DATABASE=n8n
ENV DB_POSTGRESDB_USER=your-user
ENV DB_POSTGRESDB_PASSWORD=your-password
```

#### الخطوة 2: النشر

```bash
cd n8n-workflow
railway init
railway up
```

#### الخطوة 3: استيراد المخطط

بعد النشر:
1. افتح n8n على الرابط الجديد
2. استورد `news-aggregator-workflow.json`

### 4. الخيار الأفضل: n8n Cloud

#### الخطوة 1: التسجيل

1. اذهب إلى [n8n.cloud](https://n8n.cloud)
2. أنشئ حساب مجاني

#### الخطوة 2: استيراد المخطط

1. انقر "Create Workflow"
2. انقر "Import from File"
3. اختر `news-aggregator-workflow.json`

#### الخطوة 3: اضبط بيانات الاعتماد

1. انقر على كل node
2. أضف بيانات الاعتماد:
   - OpenAI API Key
   - Blogger API Key

#### المميزات:
- ✅ موثوقية عالية
- ✅ دعم 24/7
- ✅ لا تحتاج صيانة
- ✅ نسخ احتياطية تلقائية

---

## 🔗 الروابط بعد النشر

بعد النشر، ستحتاج إلى تحديث الروابط:

### تحديث Frontend

في `frontend/src/lib/api.js`:
```javascript
const API_BASE_URL = 'https://api.example.com/api'
```

### تحديث Backend

في `backend/src/server.js`:
```javascript
const FRONTEND_URL = 'https://news.example.com'
```

### تحديث n8n

في المخطط:
```
Backend URL: https://api.example.com
Frontend URL: https://news.example.com
```

---

## 🔐 الأمان في الإنتاج

### 1. تفعيل HTTPS

```javascript
// backend/src/server.js
import fs from 'fs'
import https from 'https'

const sslOptions = {
  key: fs.readFileSync('/path/to/key.pem'),
  cert: fs.readFileSync('/path/to/cert.pem')
}

https.createServer(sslOptions, app).listen(PORT)
```

### 2. متغيرات الإنتاج الآمنة

```env
NODE_ENV=production
CORS_ORIGIN=https://news.example.com
JWT_SECRET=generate-a-strong-random-string
```

### 3. Rate Limiting

```javascript
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 دقائق
  max: 100 // حد أقصى 100 طلب
})

app.use('/api/', limiter)
```

### 4. CORS آمن

```javascript
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true,
  optionsSuccessStatus: 200
}))
```

---

## 📊 المراقبة والسجلات

### Netlify Logs
```bash
netlify logs
```

### Railway Logs
في لوحة تحكم Railway، اختر "Deployments" ثم "Logs"

### n8n Logs
في واجهة n8n، انقر على "Executions" لرؤية تاريخ التنفيذ

---

## ⚡ الأداء (Performance)

### تحسينات Frontend

```javascript
// استخدام Code Splitting
const Home = lazy(() => import('./pages/Home'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
```

### تحسينات Backend

```javascript
// استخدام Caching
const cache = redis.createClient()

app.get('/api/posts', async (req, res) => {
  const cached = await cache.get('posts')
  if (cached) return res.json(JSON.parse(cached))
  
  const posts = await fetchPosts()
  await cache.set('posts', JSON.stringify(posts), 'EX', 3600)
  res.json(posts)
})
```

---

## 🆘 استكشاف المشاكل

### مشكلة: الموقع بطيء

**الحل:**
- استخدم CDN (Cloudflare)
- قلل حجم الصور
- فعّل الضغط (gzip)

### مشكلة: CORS Error في الإنتاج

**الحل:**
```javascript
app.use(cors({
  origin: 'https://news.example.com',
  credentials: true
}))
```

### مشكلة: قاعدة البيانات بطيئة

**الحل:**
- أضف فهارس (indexes)
- استخدم Redis للـ caching
- قسّم البيانات

---

## 📋 Checklist النشر

- [ ] تثبيت جميع المتطلبات
- [ ] تعيين المتغيرات البيئية
- [ ] اختبار محلي
- [ ] إنشاء حسابات على Netlify, Railway, n8n
- [ ] نشر Frontend
- [ ] نشر Backend
- [ ] تكوين n8n
- [ ] اختبار على الإنترنت
- [ ] إعداد Domain (اختياري)
- [ ] تفعيل HTTPS
- [ ] إنشاء نسخ احتياطية
- [ ] مراقبة الأداء

---

**نصيحة:** استخدم `process.env` لجميع القيم الحساسة، لا تضعها في الكود مباشرة!
