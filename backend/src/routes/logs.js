import express from 'express';

const router = express.Router();

// Mock database for logs
let logs = [
  {
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    level: 'info',
    message: 'Scheduler started',
    details: { interval: 60 },
  },
  {
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    level: 'info',
    message: 'Fetched 5 new articles from RSS feeds',
    details: { count: 5, sources: 2 },
  },
  {
    timestamp: new Date(Date.now() - 900000).toISOString(),
    level: 'success',
    message: 'Published 2 articles to Blogger',
    details: { count: 2, blogId: '123' },
  },
];

// Get all logs
router.get('/', (req, res) => {
  try {
    const { level, limit = 50 } = req.query;

    let filtered = logs;

    if (level) {
      filtered = filtered.filter(log => log.level === level);
    }

    // Sort by timestamp descending
    filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    // Apply limit
    filtered = filtered.slice(0, parseInt(limit));

    res.json({
      success: true,
      logs: filtered,
      total: logs.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching logs',
      error: error.message,
    });
  }
});

// Clear logs
router.post('/clear', (req, res) => {
  try {
    logs = [];
    res.json({
      success: true,
      message: 'Logs cleared successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error clearing logs',
      error: error.message,
    });
  }
});

// Add log (for n8n to use)
router.post('/', (req, res) => {
  try {
    const { level = 'info', message, details } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required',
      });
    }

    const newLog = {
      timestamp: new Date().toISOString(),
      level,
      message,
      details,
    };

    logs.unshift(newLog);

    // Keep only last 1000 logs
    if (logs.length > 1000) {
      logs = logs.slice(0, 1000);
    }

    res.status(201).json({
      success: true,
      message: 'Log added successfully',
      log: newLog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding log',
      error: error.message,
    });
  }
});

export default router;
