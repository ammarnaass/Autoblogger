import express from 'express';

const router = express.Router();

// Mock database for sources
let sources = [
  {
    id: '1',
    name: 'The Verge',
    url: 'https://www.theverge.com/rss/index.xml',
    category: 'أخبار عامة',
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Hacker News',
    url: 'https://news.ycombinator.com/rss',
    category: 'برمجة',
    active: true,
    createdAt: new Date().toISOString(),
  },
];

// Get all sources
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      sources: sources,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching sources',
      error: error.message,
    });
  }
});

// Create source
router.post('/', (req, res) => {
  try {
    const { name, url, category } = req.body;

    if (!name || !url) {
      return res.status(400).json({
        success: false,
        message: 'Name and URL are required',
      });
    }

    const newSource = {
      id: Date.now().toString(),
      name,
      url,
      category: category || 'عام',
      active: true,
      createdAt: new Date().toISOString(),
    };

    sources.push(newSource);

    res.status(201).json({
      success: true,
      message: 'Source created successfully',
      source: newSource,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating source',
      error: error.message,
    });
  }
});

// Update source
router.put('/:id', (req, res) => {
  try {
    const source = sources.find(s => s.id === req.params.id);
    if (!source) {
      return res.status(404).json({
        success: false,
        message: 'Source not found',
      });
    }

    Object.assign(source, req.body);

    res.json({
      success: true,
      message: 'Source updated successfully',
      source,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating source',
      error: error.message,
    });
  }
});

// Delete source
router.delete('/:id', (req, res) => {
  try {
    const index = sources.findIndex(s => s.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Source not found',
      });
    }

    sources.splice(index, 1);

    res.json({
      success: true,
      message: 'Source deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting source',
      error: error.message,
    });
  }
});

// Toggle source active status
router.patch('/:id/toggle', (req, res) => {
  try {
    const source = sources.find(s => s.id === req.params.id);
    if (!source) {
      return res.status(404).json({
        success: false,
        message: 'Source not found',
      });
    }

    source.active = !source.active;

    res.json({
      success: true,
      message: `Source ${source.active ? 'activated' : 'deactivated'} successfully`,
      source,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error toggling source',
      error: error.message,
    });
  }
});

export default router;
