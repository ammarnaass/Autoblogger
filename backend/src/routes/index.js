import express from 'express';
import postsRoutes from './posts.js';
import draftsRoutes from './drafts.js';
import sourcesRoutes from './sources.js';
import settingsRoutes from './settings.js';
import logsRoutes from './logs.js';
import schedulerRoutes from './scheduler.js';

const router = express.Router();

router.use('/posts', postsRoutes);
router.use('/drafts', draftsRoutes);
router.use('/sources', sourcesRoutes);
router.use('/settings', settingsRoutes);
router.use('/logs', logsRoutes);
router.use('/scheduler', schedulerRoutes);

export default router;
