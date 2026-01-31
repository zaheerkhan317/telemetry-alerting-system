import { ingestTelemetry } from '../services/telemetry.service';

export const postTelemetry = async (req: any, res: any, next: any) => {
  try {
    await ingestTelemetry(req.body);
    res.status(201).send();
  } catch (err) {
    next(err); 
  }
};

