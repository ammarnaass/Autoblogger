# 🛠️ دليل الإعداد الشامل

## 🎯 هدف هذا الدليل

شرح خطوة بخطوة كيفية إعداد وتشغيل النظام بالكامل

---

## 📋 قائمة المراجعة الأساسية

قبل البدء، تأكد من لديك:

- [ ] Node.js 16+ (تحميل من https://nodejs.org)
- [ ] npm أو yarn (يأتي مع Node.js)
- [ ] محرر نصوص (VSCode موصى به)
- [ ] Git (اختياري)
- [ ] حساب GitHub (اختياري)
- [ ] حساب Google Cloud (لـ Blogger API)
- [ ] حساب OpenAI (للذكاء الاصطناعي)

---

## ✅ الخطوة 1: التحقق من التثبيت

```bash
# تحقق من إصدار Node.js
node --version
# يجب أن يكون 16 أو أعلى

# تحقق من npm
npm --version
```

---

## 📥 الخطوة 2: استنساخ أو تحميل المشروع

### الخيار 1: من GitHub

```bash
git clone https://github.com/your-username/news-aggregator.git
cd news-aggregator
```

### الخيار 2: من ملف مضغوط

```bash
# استخرج الملف
unzip news-aggregator.zip
cd news-aggregator
```

---

## 🔧 الخطوة 3: إعداد البيئة

### 3.1 إعداد Frontend

```bash
cd frontend

# تثبيت الحزم
npm install

# التحقق من التثبيت
npm list
```

### 3.2 إعداد Backend

```bash
cd ../backend

# تثبيت الحزم
npm install

# إنشاء ملف .env
cp .env.example .env
```

### 3.3 تحرير ملف .env

افتح `backend/.env` وأضف القيم الفعلية:

```env
NODE_ENV=development
PORT=3001
JWT_SECRET=your-super-secret-key-here-change-this

# اختياري - للـ MongoDB
MONGO_URI=mongodb://localhost:27017/news-aggregator

# اختياري - للـ Blogger
BLOGGER_API_KEY=your-api-key-here
BLOGGER_BLOG_ID=your-blog-id-here

# اختياري - للـ OpenAI
OPENAI_API_KEY=sk-your-key-here

# للاختبار المحلي
ADMIN_TOKEN=test-token-123
```

---

## 🚀 الخطوة 4: تشغيل التطبيق

### الطريقة 1: في Terminals منفصلة (الأسهل للمبتدئين)

#### Terminal 1 - Frontend

```bash
cd frontend
npm run dev
```

**الناتج:**
```
VITE v5.0.0  ready in 456 ms

➜  Local:   http://localhost:3000/
```

#### Terminal 2 - Backend

```bash
cd backend
npm run dev
```

**الناتج:**
```
✅ Server running on port 3001
📺 Environment: development
```

#### Terminal 3 - n8n (اختياري)

```bash
npm install -g n8n
n8n start
```

**الناتج:**
```
n8n ready on, url: http://localhost:5678/
```

### الطريقة 2: باستخدام Docker (الأفضل)

```bash
# من جذر المشروع
docker-compose up -d

# عرض السجلات
docker-compose logs -f

# إيقاف الخدمات
docker-compose down
```

---

## 🌐 الخطوة 5: الوصول للتطبيق

### الروابط الأساسية:

| الخدمة | الرابط | الحالة |
|--------|--------|--------|
| Frontend | http://localhost:3000 | ✅ اختبار |
| Backend | http://localhost:3001 | ✅ API |
| n8n | http://localhost:5678 | ✅ Automation |

### الوصول الأول:

1. افتح http://localhost:3000 في المتصفح
2. ستُعاد إلى صفحة تسجيل الدخول
3. أدخل أي رمز (مثل: `demo123`)
4. انقر "تسجيل الدخول"

**ستدخل للصفحة الرئيسية!**

---

## 🧪 الخطوة 6: الاختبار الأساسي

### تجربة الصفحات:

1. **الرئيسية** - يجب أن ترى مقالتين تجريبيتين
2. **المحفوظة** - ستكون فارغة حالياً
3. **المسودات** - حاول إضافة مسودة جديدة
4. **لوحة التحكم** - جرّب إضافة مصدر جديد
5. **تسجيل خروج** - انقر على الأيقونة في الزاوية

### اختبار API:

```bash
# اختبر المقالات
curl -H "Authorization: Bearer demo123" \
  http://localhost:3001/api/posts

# اختبر المصادر
curl -H "Authorization: Bearer demo123" \
  http://localhost:3001/api/sources
```

---

## 🔗 الخطوة 7: إعداد Blogger (اختياري)

هذا الجزء لنشر المقالات تلقائياً على Blogger.

### اقرأ الدليل الكامل:
```
docs/BLOGGER_SETUP.md
```

---

## 🤖 الخطوة 8: إعداد n8n (اختياري)

لتفعيل معالجة أخبار RSS التلقائية.

### الخطوات السريعة:

1. **الدخول لـ n8n:**
   - افتح http://localhost:5678
   - الاسم: `admin`
   - كلمة المرور: `admin123`

2. **استيراد المخطط:**
   - انقر "+" لإنشاء workflow
   - اختر "Import from file"
   - حدد `n8n-workflow/news-aggregator-workflow.json`

3. **اضبط بيانات الاعتماد:**
   - انقر على المفتاح (أيقونة المتغيرات)
   - أضف:
     - `OPENAI_API_KEY`
     - `BLOGGER_API_KEY`
     - `ADMIN_TOKEN`

4. **فعّل المخطط:**
   - انقر "Activate workflow"
   - يجب أن يعمل كل 30 دقيقة

---

## 💾 الخطوة 9: قاعدة البيانات (اختياري)

### استخدام MongoDB محلياً:

#### الطريقة 1: Docker

```bash
docker run -d \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  mongo:latest
```

#### الطريقة 2: التثبيت المحلي

```bash
# على Ubuntu/Debian
sudo apt-get install mongodb

# على macOS (مع Homebrew)
brew install mongodb-community

# تشغيل الخدمة
sudo systemctl start mongod
```

#### التحقق من الاتصال:

```bash
mongosh --username admin --password password
db.test.insertOne({ test: "hello" })
```

---

## 🔑 الخطوة 10: متغيرات البيئة الحساسة

**⚠️ مهم جداً:** لا تشارك هذه المعلومات على GitHub!

### كيفية التعامل الآمن:

1. **في التطوير المحلي:**
   ```
   استخدم .env file فقط (موجود في .gitignore)
   ```

2. **في الإنتاج:**
   ```
   استخدم متغيرات البيئة من المنصة
   (Netlify, Railway, etc.)
   ```

3. **أبداً:**
   ```
   ❌ لا تضع المفاتيح في الكود
   ❌ لا تشارك .env على GitHub
   ❌ لا تستخدم كلمات مرور ضعيفة
   ```

---

## 🛠️ استكشاف المشاكل الشائعة

### المشكلة: "npm command not found"

```bash
# تحقق من التثبيت
node --version

# أعد التثبيت من https://nodejs.org
```

### المشكلة: "Port already in use"

```bash
# ابحث عن البرنامج الذي يستخدم المنفذ
lsof -i :3000

# اقتل العملية
kill -9 <PID>

# أو غيّر المنفذ في الكود
```

### المشكلة: "Module not found"

```bash
# أعد تثبيت الحزم
rm -rf node_modules package-lock.json
npm install
```

### المشكلة: "Cannot connect to API"

```bash
1. تأكد من تشغيل Backend
2. تحقق من الرابط: http://localhost:3001
3. تحقق من رسائل الأخطاء في Terminal
```

### المشكلة: "Login not working"

```bash
1. تأكد من localStorage فارغ
2. مسح بيانات المتصفح (F12 > Storage)
3. حاول رمز جديد
```

---

## 📚 الخطوات التالية

### بعد الإعداد الناجح:

1. **اقرأ التوثيق:**
   - README.md - الدليل الشامل
   - docs/API.md - توثيق API
   - docs/REACT_INTEGRATION.md - شرح React

2. **جرّب الميزات:**
   - أضف مصدر RSS جديد
   - أنشئ مسودة
   - اختبر البحث والتصفية

3. **تخصيص المشروع:**
   - غيّر الألوان والـ Logo
   - أضف مصادرك الخاصة
   - عدّل النصوص

4. **للإنتاج:**
   - اتبع docs/DEPLOYMENT.md
   - أعد الإعدادات للأمان
   - اختبر بشكل كامل

---

## ✨ علامات النجاح

تأكد من:

- ✅ Frontend يعمل على 3000
- ✅ Backend يعمل على 3001
- ✅ يمكن تسجيل الدخول
- ✅ تظهر المقالات التجريبية
- ✅ لا توجد رسائل خطأ في Console

---

## 🎉 تهانينا!

أنت الآن جاهز للبدء!

### إذا أردت مساعدة:

1. اقرأ الدليل الشامل (README.md)
2. ابحث في التوثيق (docs/)
3. افتح Issue على GitHub
4. تواصل مع الفريق

---

## 📱 العمل على الهاتف (اختياري)

للوصول من هاتفك للتطبيق:

```bash
# اكتشف عنوان IP الخاص بحاسوبك
ipconfig getifaddr en0  # macOS
hostname -I             # Linux

# استخدم الرابط على الهاتف
http://192.168.1.100:3000/
```

---

## 🚀 الخطوات السريعة (نسخة مختصرة)

```bash
# 1. استنساخ
git clone <url> && cd news-aggregator

# 2. تثبيت
npm install
cd frontend && npm install && cd ../backend && npm install && cd ..

# 3. إعداد .env
cp backend/.env.example backend/.env

# 4. تشغيل (في 3 terminals)
# Terminal 1
cd frontend && npm run dev

# Terminal 2
cd backend && npm run dev

# Terminal 3 (اختياري)
npm install -g n8n && n8n start

# 5. افتح http://localhost:3000
```

---

**أتمنى لك تطويراً موفقاً! 🚀**

---

آخر تحديث: ديسمبر 2024
الإصدار: 1.0.0
