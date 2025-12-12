# 📝 دليل ربط Blogger API

تعلّم كيفية ربط نظام تجميع الأخبار مع Blogger لنشر المقالات تلقائياً.

## 🎯 الخطوات الأساسية

### 1️⃣ إنشاء مشروع Google Cloud

#### الخطوة 1: إنشاء حساب Google

1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com)
2. سجّل دخول بحسابك على Google (أو أنشئ واحد)

#### الخطوة 2: إنشاء مشروع جديد

1. في الزاوية العلوية اليسرى، انقر على "Google Cloud"
2. انقر على "Select a project"
3. انقر "New Project"
4. أدخل الاسم: `News Aggregator`
5. انقر "Create"

#### الخطوة 3: انتظر إنشاء المشروع

قد يستغرق دقيقة أو دقيقتين...

### 2️⃣ تفعيل Blogger API

#### الخطوة 1: فتح مكتبة الـ APIs

1. في القائمة الجانبية، انقر "APIs & Services" > "Library"

#### الخطوة 2: البحث عن Blogger API

1. في شريط البحث، اكتب `Blogger API`
2. انقر على أول نتيجة "Blogger API v3"

#### الخطوة 3: تفعيل الـ API

1. انقر على زر "Enable"
2. انتظر حتى تظهر رسالة النجاح

### 3️⃣ إنشاء بيانات اعتماد OAuth 2.0

#### الخطوة 1: إنشاء بيانات اعتماد جديدة

1. انقر "Create Credentials" أو "Credentials"
2. اختر "OAuth 2.0 Client ID"

#### الخطوة 2: اختيار نوع التطبيق

1. إذا ظهرت الرسالة "Configure OAuth consent screen"
   - انقر "Configure Consent Screen"
   - اختر "External"
   - انقر "Create"

2. أكمل البيانات:
   - App name: `News Aggregator`
   - User support email: بريدك الإلكتروني
   - Developer contact: بريدك الإلكتروني
   - انقر "Save and Continue"

#### الخطوة 3: إضافة Scopes

1. انقر "Add or Remove Scopes"
2. ابحث عن: `blogger`
3. اختر `https://www.googleapis.com/auth/blogger`
4. انقر "Update"
5. انقر "Save and Continue"

#### الخطوة 4: تأكيد التفاصيل

1. تحقق من البيانات
2. انقر "Back to Dashboard"

### 4️⃣ إنشاء OAuth Client ID

#### الخطوة 1: إنشاء الـ Credentials

1. انقر "Credentials" في القائمة الجانبية
2. انقر "+ Create Credentials" > "OAuth 2.0 Client ID"
3. اختر "Web application"

#### الخطوة 2: إضافة URIs

في حقل "Authorized redirect URIs"، أضف:

```
http://localhost:3000/callback
http://localhost:3000
http://localhost:3001/callback
https://your-netlify-domain.netlify.app/callback
```

(عدّل الروابط حسب نطاقك)

#### الخطوة 3: حفظ بيانات الاعتماد

1. انقر "Create"
2. ستظهر نافذة تحتوي على:
   - **Client ID**: احفظها
   - **Client Secret**: احفظها

```json
{
  "client_id": "123456789-abc.apps.googleusercontent.com",
  "client_secret": "GOCSPX-xxxxxxxxxxxxxxxxx",
  "redirect_uri": "http://localhost:3000/callback"
}
```

### 5️⃣ الحصول على API Key

#### الخطوة 1: إنشاء API Key

1. انقر "Credentials"
2. انقر "+ Create Credentials" > "API Key"
3. سيظهر المفتاح مباشرة

```
AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

#### الخطوة 2: تقييد الـ API Key (اختياري لكن موصى به)

1. انقر على المفتاح الذي أنشأته للتو
2. انقر "Edit API key"
3. تحت "API restrictions"
4. اختر "Restrict key"
5. اختر "Blogger API v3"
6. انقر "Save"

---

## 🔑 الحصول على معرف المدونة (Blog ID)

### الطريقة 1: من رابط المدونة

1. افتح مدونتك على Blogger
2. في الرابط: `https://www.blogger.com/blog/posts/[BLOG_ID]`
3. استخرج الأرقام = Blog ID

### الطريقة 2: من إعدادات Blogger

1. اذهب إلى https://www.blogger.com
2. اختر مدونتك
3. انقر "Settings" > "Basic"
4. في حقل "Blog ID" ستجد الرقم

---

## 📋 الإعدادات النهائية

### تحديث ملف .env

```env
# Backend/.env
BLOGGER_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
BLOGGER_BLOG_ID=123456789
```

### تحديث متغيرات n8n

في لوحة تحكم n8n:

1. انقر على أيقونة المفتاح
2. أضف المتغيرات:

```
BLOGGER_API_KEY = AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
BLOGGER_BLOG_ID = 123456789
BLOGGER_ACCESS_TOKEN = ya29.a0xxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## 🧪 الاختبار

### تجربة نشر مقالة

```bash
# استخدم curl لاختبار
curl -X POST \
  "https://www.googleapis.com/blogger/v3/blogs/{BLOG_ID}/posts?key={API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "اختبار المقالة",
    "content": "محتوى المقالة للاختبار",
    "labels": ["اختبار", "تقنية"],
    "status": "DRAFT"
  }'
```

**الرد الناجح:**
```json
{
  "kind": "blogger#post",
  "id": "1234567890",
  "blog": {
    "id": "123456789"
  },
  "published": "2024-01-15T10:30:00Z",
  "updated": "2024-01-15T10:30:00Z",
  "title": "اختبار المقالة",
  "content": "محتوى المقالة للاختبار",
  "status": "DRAFT"
}
```

---

## 🔐 الأمان

### ✅ أفضل الممارسات

1. **لا تشارك API Key أو Secret على GitHub**
   - استخدم `.env` و `.gitignore`

2. **قيّد الـ API Keys**
   - حدد الـ APIs المسموحة
   - حدد الروابط المسموحة

3. **استخدم متغيرات البيئة**
   ```javascript
   const API_KEY = process.env.BLOGGER_API_KEY
   ```

4. **عيّن صلاحيات محدودة**
   - استخدم service accounts عند الحاجة
   - لا تستخدم حسابات شخصية

---

## 🆘 استكشاف المشاكل

### المشكلة: "Invalid API Key"

**السبب:** API Key غير صحيح

**الحل:**
1. انسخ المفتاح مرة أخرى من Google Cloud
2. تأكد من عدم وجود مسافات
3. جدد المفتاح إذا لزم الأمر

### المشكلة: "Blogger API not enabled"

**السبب:** لم تفعّل الـ API

**الحل:**
1. انقر إلى Google Cloud Console
2. تأكد من تفعيل Blogger API
3. انتظر دقيقة أو دقيقتين

### المشكلة: "Invalid Blog ID"

**السبب:** معرف المدونة غير صحيح

**الحل:**
1. تحقق من Blog ID من Blogger Settings
2. تأكد من أنك تستخدم الأرقام فقط
3. استخدم المدونة الصحيحة

### المشكلة: "CORS Error"

**السبب:** الرابط ليس مصرح

**الحل:**
1. أضف رابطك إلى OAuth consent screen
2. تأكد من الرابط بالضبط (مع www أو بدونها)

---

## 📚 مراجع إضافية

- [Blogger API Documentation](https://developers.google.com/blogger/docs/3.0/getting_started)
- [Google Cloud Console](https://console.cloud.google.com)
- [OAuth 2.0 Guide](https://developers.google.com/identity/protocols/oauth2)

---

## 🎓 شرح سريع للمفاهيم

### API Key
- مفتاح عام يُستخدم للوصول إلى البيانات العامة
- لا يتطلب مصادقة مستخدم
- يُستخدم للطلبات البسيطة (قراءة البيانات فقط)

### OAuth 2.0 Client ID
- مستخدم لـ تطبيقات ويب
- يتطلب مصادقة المستخدم
- يمكنه الوصول إلى البيانات الخاصة

### Blog ID
- معرف فريد لمدونتك
- يتغير من مدونة لأخرى
- مثال: `123456789`

---

**ملاحظة:** حفظ بيانات الاعتماد بأمان حاسم للغاية!

آخر تحديث: ديسمبر 2024
