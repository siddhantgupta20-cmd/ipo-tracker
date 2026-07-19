import express from 'express';
import { getIPOs, getIPOById, seedIPOs, getUpcomingIPOs, getOpenIPOs, getListedIPOs } from '../controllers/ipoController.js';

const router = express.Router();

router.get('/', getIPOs);
router.post('/seed', seedIPOs); // Seed mock data
router.get('/upcoming', getUpcomingIPOs);
router.get('/open', getOpenIPOs);
router.get('/listed', getListedIPOs);
router.get('/:id', getIPOById);

export default router;
