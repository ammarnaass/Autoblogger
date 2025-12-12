# 🔌 توثيق API كاملة

قاعدة الرابط الأساسية: `http://localhost:3001/api` (أو رابط الإنتاج)

جميع الطلبات تحتاج رأس التفويض:
```
Authorization: Bearer your-admin-token
Content-Type: application/json
```

---

## 📰 مقالات (Posts)

### الحصول على جميع المقالات

```http
GET /api/posts
```

**المعاملات (Query Parameters):**
```
?search=string          # البحث بالعنوان أو الوصف
?source=string          # المصدر (ID)
?startDate=YYYY-MM-DD   # من التاريخ
?endDate=YYYY-MM-DD     # إلى التاريخ
?page=number            # رقم الصفحة (افتراضي: 1)
?limit=number           # عدد النتائج (افتراضي: 20)
```

**مثال:**
```bash
curl -H "Authorization: Bearer token" \
  "http://localhost:3001/api/posts?search=AI&page=1&limit=10"
```

**الرد:**
```json
{
  "success": true,
  "posts": [
    {
      "id": "1",
      "title": "الذكاء الاصطناعي يثور البرمجة",
      "description": "كيفية استخدام ChatGPT",
      "content": "محتوى المقال...",
      "image": "https://...",
      "source": "TechBlog",
      "category": "AI",
      "link": "https://...",
      "pubDate": "2024-01-15T10:30:00Z",
      "keywords": ["AI", "ChatGPT"],
      "status": "published"
    }
  ],
  "pagination": {
    "total": 45,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}
```

### الحصول على مقالة واحدة

```http
GET /api/posts/:id
```

**مثال:**
```bash
curl -H "Authorization: Bearer token" \
  "http://localhost:3001/api/posts/1"
```

**الرد:**
```json
{
  "success": true,
  "id": "1",
  "title": "...",
  ...
}
```

### حفظ مقالة

```http
POST /api/posts/:id/save
```

**الرد:**
```json
{
  "success": true,
  "message": "Post saved successfully"
}
```

### إزالة من المحفوظات

```http
DELETE /api/posts/:id/save
```

### الحصول على المقالات المحفوظة

```http
GET /api/posts/saved/all
```

---

## 📝 المسودات (Drafts)

### الحصول على جميع المسودات

```http
GET /api/drafts
```

**الرد:**
```json
{
  "success": true,
  "drafts": [
    {
      "id": "123456",
      "title": "مسودة جديدة",
      "description": "الوصف",
      "content": "المحتوى",
      "category": "التكنولوجيا",
      "status": "draft",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### إنشاء مسودة جديدة

```http
POST /api/drafts
Content-Type: application/json

{
  "title": "عنوان المسودة",
  "description": "وصف قصير",
  "content": "محتوى المقالة الكامل",
  "category": "التكنولوجيا"
}
```

**الرد:**
```json
{
  "success": true,
  "message": "Draft created successfully",
  "draft": {
    "id": "123456",
    "title": "...",
    "status": "draft",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### تعديل مسودة

```http
PUT /api/drafts/:id
Content-Type: application/json

{
  "title": "العنوان المحدّث",
  "description": "الوصف المحدّث",
  "content": "المحتوى المحدّث"
}
```

### حذف مسودة

```http
DELETE /api/drafts/:id
```

### نشر مسودة

```http
POST /api/drafts/:id/publish
```

**الرد:**
```json
{
  "success": true,
  "message": "Draft published successfully",
  "draft": {
    "id": "123456",
    "status": "published",
    "publishedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## 🔗 المصادر (Sources)

### الحصول على جميع المصادر

```http
GET /api/sources
```

**الرد:**
```json
{
  "success": true,
  "sources": [
    {
      "id": "1",
      "name": "The Verge",
      "url": "https://www.theverge.com/rss/index.xml",
      "category": "أخبار عامة",
      "active": true,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### إضافة مصدر جديد

```http
POST /api/sources
Content-Type: application/json

{
  "name": "اسم المصدر",
  "url": "https://example.com/rss",
  "category": "البرمجة"
}
```

### تعديل مصدر

```http
PUT /api/sources/:id
Content-Type: application/json

{
  "name": "اسم جديد",
  "url": "https://newurl.com/rss",
  "category": "أخبار عامة"
}
```

### حذف مصدر

```http
DELETE /api/sources/:id
```

### تفعيل/تعطيل مصدر

```http
PATCH /api/sources/:id/toggle
```

**الرد:**
```json
{
  "success": true,
  "message": "Source activated successfully",
  "source": {
    "id": "1",
    "active": true
  }
}
```

---

## ⚙️ الإعدادات (Settings)

### الحصول على جميع الإعدادات

```http
GET /api/settings
```

**الرد:**
```json
{
  "success": true,
  "settings": {
    "aiSettings": {
      "creativity": 0.7,
      "length": "medium",
      "style": "professional",
      "enableSEO": true
    },
    "schedulerSettings": {
      "enabled": true,
      "interval": 60,
      "publishSchedule": "12:00"
    },
    "bloggerSettings": {
      "blogId": "123456",
      "accessToken": "..."
    }
  }
}
```

### حفظ الإعدادات

```http
POST /api/settings
Content-Type: application/json

{
  "aiSettings": {
    "creativity": 0.8,
    "length": "long",
    "style": "storytelling",
    "enableSEO": true
  },
  "schedulerSettings": {
    "enabled": true,
    "interval": 45,
    "publishSchedule": "14:00"
  }
}
```

### تحديث إعدادات AI فقط

```http
PUT /api/settings/ai
Content-Type: application/json

{
  "creativity": 0.9,
  "length": "long",
  "style": "technical",
  "enableSEO": true
}
```

### تحديث إعدادات الجدولة

```http
PUT /api/settings/scheduler
Content-Type: application/json

{
  "enabled": true,
  "interval": 30,
  "publishSchedule": "09:00"
}
```

---

## 📋 السجلات (Logs)

### الحصول على السجلات

```http
GET /api/logs
```

**المعاملات:**
```
?level=info|warn|error      # مستوى السجل
?limit=50                    # عدد السجلات
```

**الرد:**
```json
{
  "success": true,
  "logs": [
    {
      "timestamp": "2024-01-15T10:30:00Z",
      "level": "info",
      "message": "Fetched 5 new articles",
      "details": {
        "count": 5,
        "sources": 2
      }
    }
  ],
  "total": 125
}
```

### إضافة سجل (من n8n)

```http
POST /api/logs
Content-Type: application/json

{
  "level": "info",
  "message": "Processing news articles",
  "details": {
    "count": 10,
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

### مسح السجلات

```http
POST /api/logs/clear
```

---

## ⏰ الجدولة (Scheduler)

### إعادة تعيين الجدولة

```http
POST /api/scheduler/reset
```

**الرد:**
```json
{
  "success": true,
  "message": "Scheduler reset successfully",
  "nextRun": "2024-01-15T11:00:00Z"
}
```

---

## 🚀 العمليات السريعة

### جلب الأخبار فوراً

```http
POST /api/fetch-now
```

**الرد:**
```json
{
  "success": true,
  "message": "Fetching news...",
  "startedAt": "2024-01-15T10:30:00Z"
}
```

### نشر مقالة فوراً

```http
POST /api/publish-now/:draftId
```

**الرد:**
```json
{
  "success": true,
  "message": "Article published successfully",
  "blogPostId": "abc123"
}
```

---

## 🔐 رموز الخطأ (Error Codes)

| الكود | المعنى | الحل |
|------|--------|------|
| 200 | نجح | ✓ |
| 400 | طلب غير صحيح | تحقق من البيانات |
| 401 | غير مصرح (بدون رمز) | أضف Authorization header |
| 403 | محظور (رمز غير صالح) | استخدم رمز صحيح |
| 404 | غير موجود | تحقق من الرابط |
| 500 | خطأ في الخادم | حاول لاحقاً |

---

## 💡 أمثلة استخدام

### مثال: الحصول على أحدث 10 مقالات

```javascript
const response = await fetch(
  'http://localhost:3001/api/posts?limit=10&page=1',
  {
    headers: {
      'Authorization': 'Bearer your-token'
    }
  }
);
const data = await response.json();
console.log(data.posts);
```

### مثال: إضافة مصدر جديد

```javascript
const response = await fetch('http://localhost:3001/api/sources', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer your-token',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'TechCrunch',
    url: 'https://feeds.techcrunch.com/techcrunch/',
    category: 'البرمجة'
  })
});
const data = await response.json();
console.log(data.source);
```

### مثال: نشر مسودة

```javascript
const response = await fetch(
  'http://localhost:3001/api/drafts/123456/publish',
  {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer your-token'
    }
  }
);
const data = await response.json();
console.log(data.message);
```

---

**ملاحظة:** استبدل `your-token` برمزك الفعلي والرابط بالرابط الصحيح في الإنتاج.
