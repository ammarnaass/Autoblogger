# ⚛️ دليل تكامل React مع n8n API

شرح شامل لكيفية استخدام React Hooks للربط مع الـ APIs

## 🔌 الـ API Client Setup

### ملف: `frontend/src/lib/api.js`

```javascript
import axios from 'axios';

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:3001/api';

// إنشاء instance من axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor - إضافة Token لكل طلب
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor - معالجة الأخطاء
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

---

## 📦 Store Management (Zustand)

### ملف: `frontend/src/store/newsStore.js`

```javascript
import { create } from 'zustand';

export const useNewsStore = create((set, get) => ({
  // State
  posts: [],
  loading: false,
  error: null,

  // Actions
  setPosts: (posts) => set({ posts }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  // Computed
  getPostById: (id) => {
    const { posts } = get();
    return posts.find(p => p.id === id);
  },
}));
```

---

## 🪝 Custom Hooks

### مثال 1: استخدام البيانات

```javascript
// frontend/src/hooks/useNews.js

import { useEffect } from 'react';
import { useNewsStore } from '../store/newsStore';
import { postsAPI } from '../lib/api';

export const useNews = () => {
  const {
    posts,
    setPosts,
    setLoading,
    setError,
    filters,
  } = useNewsStore();

  // تحميل البيانات عند تغيير الـ filters
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const response = await postsAPI.getAll(filters);
        setPosts(response.data.posts || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [filters]);

  return { posts };
};
```

### استخدام الـ Hook

```javascript
// frontend/src/pages/Home.jsx

import { useNews } from '../hooks/useNews';

export default function Home() {
  const { posts } = useNews();

  return (
    <div>
      {posts.map(post => (
        <ArticleCard key={post.id} article={post} />
      ))}
    </div>
  );
}
```

---

## 🔄 الحصول على البيانات

### طريقة 1: استخدام Hooks البسيطة

```javascript
// Component يستخدم Hook مخصص

import { useNews } from '../hooks/useNews';
import { useNewsStore } from '../store/newsStore';

export default function PostsList() {
  const { posts } = useNews();
  const { postsLoading, postsError } = useNewsStore();

  if (postsLoading) return <div>جاري التحميل...</div>;
  if (postsError) return <div>خطأ: {postsError}</div>;

  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}
```

### طريقة 2: استخدام useEffect مباشرة

```javascript
import { useEffect, useState } from 'react';
import { postsAPI } from '../lib/api';

export default function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await postsAPI.getAll();
        setPosts(response.data.posts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div>جاري التحميل...</div>;
  if (error) return <div>خطأ: {error}</div>;

  return (
    <div>
      {posts.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}
```

---

## 💾 حفظ البيانات

### إضافة مقالة جديدة

```javascript
import { draftsAPI } from '../lib/api';
import { useState } from 'react';

export default function CreateDraft() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await draftsAPI.create({
        title,
        content,
      });

      // نجح - افعل شيء
      alert('تم إنشاء المسودة');
      setTitle('');
      setContent('');
    } catch (error) {
      alert('خطأ: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="العنوان"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="المحتوى"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'جاري الحفظ...' : 'حفظ'}
      </button>
    </form>
  );
}
```

---

## 🔄 تحديث البيانات

### تحديث مسودة

```javascript
const handleUpdateDraft = async (draftId, updatedData) => {
  try {
    const response = await draftsAPI.update(draftId, updatedData);
    // تحديث الـ Store
    refetch();
    alert('تم التحديث');
  } catch (error) {
    alert('خطأ: ' + error.message);
  }
};
```

---

## 🗑️ حذف البيانات

### حذف مسودة

```javascript
const handleDeleteDraft = async (draftId) => {
  if (!window.confirm('هل تريد الحذف؟')) return;

  try {
    await draftsAPI.delete(draftId);
    refetch(); // تحديث القائمة
    alert('تم الحذف');
  } catch (error) {
    alert('خطأ: ' + error.message);
  }
};
```

---

## 🌍 التصفية والبحث

### مثال: تطبيق تصفية

```javascript
import { useState, useEffect } from 'react';
import { postsAPI } from '../lib/api';

export default function FilteredPosts() {
  const [posts, setPosts] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    source: '',
    page: 1,
  });

  useEffect(() => {
    const fetchFiltered = async () => {
      try {
        const response = await postsAPI.getAll(filters);
        setPosts(response.data.posts);
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchFiltered();
  }, [filters]);

  return (
    <div>
      <input
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        placeholder="بحث..."
      />

      <select
        value={filters.source}
        onChange={(e) => setFilters({ ...filters, source: e.target.value })}
      >
        <option value="">جميع المصادر</option>
        <option value="verge">The Verge</option>
        <option value="hackernews">Hacker News</option>
      </select>

      <div>
        {posts.map(post => (
          <div key={post.id}>{post.title}</div>
        ))}
      </div>
    </div>
  );
}
```

---

## 🔐 المصادقة والتفويض

### تسجيل الدخول

```javascript
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [token, setToken] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // للتطوير: قبول أي رمز
    localStorage.setItem('auth_token', token);
    navigate('/');
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        value={token}
        onChange={(e) => setToken(e.target.value)}
        type="password"
        placeholder="رمز الوصول"
      />
      <button type="submit">دخول</button>
    </form>
  );
}
```

### تسجيل الخروج

```javascript
const handleLogout = () => {
  localStorage.removeItem('auth_token');
  window.location.href = '/login';
};
```

---

## 📊 أمثلة عملية

### مثال 1: عرض قائمة المقالات مع التحميل

```javascript
import { useNews } from '../hooks/useNews';
import { useNewsStore } from '../store/newsStore';
import ArticleCard from '../components/ArticleCard';
import Loader from '../components/Loader';

export default function PostsList() {
  const { posts } = useNews();
  const { postsLoading, postsError } = useNewsStore();

  return (
    <div className="grid grid-cols-3 gap-4">
      {postsLoading && <Loader />}
      {postsError && <Error message={postsError} />}
      
      {posts.map(post => (
        <ArticleCard key={post.id} article={post} />
      ))}
    </div>
  );
}
```

### مثال 2: عرض تفاصيل مقالة واحدة

```javascript
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { postsAPI } from '../lib/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await postsAPI.getById(id);
        setArticle(response.data);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  if (loading) return <div>جاري التحميل...</div>;
  if (!article) return <div>لم يتم العثور على المقالة</div>;

  return (
    <article>
      <h1>{article.title}</h1>
      <p>{article.content}</p>
    </article>
  );
}
```

### مثال 3: نموذج حفظ مسودة

```javascript
import { useState } from 'react';
import { draftsAPI } from '../lib/api';

export default function DraftForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await draftsAPI.create(formData);
      setMessage('تم حفظ المسودة بنجاح');
      setFormData({
        title: '',
        description: '',
        content: '',
        category: '',
      });
    } catch (error) {
      setMessage('خطأ: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {message && <div>{message}</div>}
      
      <input
        value={formData.title}
        onChange={(e) => setFormData({
          ...formData,
          title: e.target.value
        })}
        placeholder="العنوان"
        required
      />

      <textarea
        value={formData.content}
        onChange={(e) => setFormData({
          ...formData,
          content: e.target.value
        })}
        placeholder="المحتوى"
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? 'جاري الحفظ...' : 'حفظ المسودة'}
      </button>
    </form>
  );
}
```

---

## 🧠 أفضل الممارسات

### 1. استخدم Custom Hooks للمنطق المتكرر

```javascript
// ✅ صحيح
const { posts } = useNews();

// ❌ خطأ
const [posts, setPosts] = useState([]);
useEffect(() => {
  postsAPI.getAll().then(data => setPosts(data.posts));
}, []);
```

### 2. تعامل مع الأخطاء بشكل صريح

```javascript
try {
  const response = await api.get('/data');
  setData(response.data);
} catch (error) {
  setError(error.message);
  console.error('API Error:', error);
}
```

### 3. استخدم Loading States

```javascript
if (loading) return <Skeleton />;
if (error) return <ErrorComponent />;
return <Content />;
```

### 4. تنظيف الـ Subscriptions

```javascript
useEffect(() => {
  let isMounted = true;

  const fetch = async () => {
    const data = await api.get('/data');
    if (isMounted) {
      setData(data);
    }
  };

  fetch();

  return () => {
    isMounted = false;
  };
}, []);
```

---

## 🔗 الربط الكامل

### البنية الموصى بها

```
src/
├── components/
│   ├── ArticleCard.jsx
│   ├── FilterBar.jsx
│   └── Loader.jsx
├── pages/
│   ├── Home.jsx
│   ├── Article.jsx
│   └── Dashboard.jsx
├── hooks/
│   └── useNews.js
├── lib/
│   └── api.js
├── store/
│   └── newsStore.js
└── App.jsx
```

---

**كل ما تحتاجه متاح! ابدأ الآن! 🚀**

آخر تحديث: ديسمبر 2024
