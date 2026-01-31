import { Router } from 'express';
import { postTelemetry } from '../controllers/telemetry.controller';

const router = Router();
router.post('/', postTelemetry);
export default router;
