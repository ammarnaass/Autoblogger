import express from 'express';

const router = express.Router();

// Mock database for posts
let posts = [
  {
    id: '1',
    title: 'الذكاء الاصطناعي يثور عالم البرمجة',
    description: 'كيفية استخدام ChatGPT و AI في تطوير البرمجيات',
    content: 'محتوى المقال...',
    image: 'https://via.placeholder.com/400x300?text=AI+Programming',
    source: 'TechBlog',
    category: 'ذكاء اصطناعي',
    link: 'https://example.com/1',
    pubDate: new Date().toISOString(),
    keywords: ['AI', 'Programming', 'ChatGPT'],
    status: 'published'
  },
  {
    id: '2',
    title: 'أحدث إصدارات React 19',
    description: 'ميزات جديدة ومحسنات في React 19',
    content: 'محتوى المقال...',
    image: 'https://via.placeholder.com/400x300?text=React+19',
    source: 'React Blog',
    category: 'تطوير ويب',
    link: 'https://example.com/2',
    pubDate: new Date(Date.now() - 86400000).toISOString(),
    keywords: ['React', 'JavaScript', 'Web Development'],
    status: 'published'
  }
];

// Get all posts with filters
router.get('/', (req, res) => {
  try {
    const { search, source, startDate, endDate, page = 1, limit = 20 } = req.query;
    
    let filtered = posts;

    // Apply filters
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
      );
    }

    if (source) {
      filtered = filtered.filter(p => p.source === source);
    }

    if (startDate) {
      filtered = filtered.filter(p => new Date(p.pubDate) >= new Date(startDate));
    }

    if (endDate) {
      filtered = filtered.filter(p => new Date(p.pubDate) <= new Date(endDate));
    }

    // Pagination
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 20;
    const start = (pageNum - 1) * limitNum;
    const paginatedPosts = filtered.slice(start, start + limitNum);

    res.json({
      success: true,
      posts: paginatedPosts,
      pagination: {
        total: filtered.length,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(filtered.length / limitNum),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching posts',
      error: error.message,
    });
  }
});

// Get single post
router.get('/:id', (req, res) => {
  try {
    const post = posts.find(p => p.id === req.params.id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }
    res.json({ success: true, ...post });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching post',
      error: error.message,
    });
  }
});

// Save post for later
router.post('/:id/save', (req, res) => {
  try {
    const post = posts.find(p => p.id === req.params.id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }
    
    // In real app, save to database
    res.json({
      success: true,
      message: 'Post saved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error saving post',
      error: error.message,
    });
  }
});

// Remove saved post
router.delete('/:id/save', (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Post removed from saved',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error removing saved post',
      error: error.message,
    });
  }
});

// Get saved posts
router.get('/saved/all', (req, res) => {
  try {
    res.json({
      success: true,
      posts: [],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching saved posts',
      error: error.message,
    });
  }
});

export default router;
