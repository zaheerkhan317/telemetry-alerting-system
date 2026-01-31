import { Router } from 'express';
import { getLatest, getHistory } from '../controllers/device.controller';

const router = Router();
router.get('/:id/latest', getLatest);
router.get('/:id/history', getHistory);
export default router;
