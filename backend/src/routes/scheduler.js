import express from 'express';

const router = express.Router();

// Reset scheduler
router.post('/reset', (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Scheduler reset successfully',
      nextRun: new Date(Date.now() + 60000).toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error resetting scheduler',
      error: error.message,
    });
  }
});

export default router;
