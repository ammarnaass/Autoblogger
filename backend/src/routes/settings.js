import express from 'express';

const router = express.Router();

// Mock database for settings
let settings = {
  aiSettings: {
    creativity: 0.7,
    length: 'medium',
    style: 'professional',
    enableSEO: true,
  },
  schedulerSettings: {
    enabled: true,
    interval: 60, // minutes
    publishSchedule: '12:00',
  },
  bloggerSettings: {
    blogId: '',
    accessToken: '',
  },
};

// Get all settings
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      settings: settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching settings',
      error: error.message,
    });
  }
});

// Update settings
router.post('/', (req, res) => {
  try {
    Object.assign(settings, req.body);

    // Save to localStorage on client side
    res.json({
      success: true,
      message: 'Settings updated successfully',
      settings: settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating settings',
      error: error.message,
    });
  }
});

// Update AI settings specifically
router.put('/ai', (req, res) => {
  try {
    settings.aiSettings = { ...settings.aiSettings, ...req.body };

    res.json({
      success: true,
      message: 'AI settings updated successfully',
      settings: settings.aiSettings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating AI settings',
      error: error.message,
    });
  }
});

// Update scheduler settings
router.put('/scheduler', (req, res) => {
  try {
    settings.schedulerSettings = { ...settings.schedulerSettings, ...req.body };

    res.json({
      success: true,
      message: 'Scheduler settings updated successfully',
      settings: settings.schedulerSettings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating scheduler settings',
      error: error.message,
    });
  }
});

export default router;
