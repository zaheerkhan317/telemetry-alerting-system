import express from 'express';
import telemetryRoutes from './routes/telemetry.routes';
import deviceRoutes from './routes/device.routes';
import alertRoutes from './routes/alert.routes';
import { errorHandler } from './middlewares/error.middleware';

const app = express();
app.use(express.json());

app.use('/api/v1/telemetry', telemetryRoutes);
app.use('/api/v1/devices', deviceRoutes);
app.use('/api/v1/alerts', alertRoutes);

app.use(errorHandler);
export default app;
