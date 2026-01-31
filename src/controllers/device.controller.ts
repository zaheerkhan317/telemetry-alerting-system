import { getLatestTelemetry, getTelemetryHistory } from '../repositories/telemetry.repo';

export const getLatest = async (req: any, res: any) => {
  const data = await getLatestTelemetry(req.params.id);
  res.json(data);
};

export const getHistory = async (req: any, res: any, next: any) => {
  try {
    const { from, to, page = '1', limit = '10', sort = 'desc' } = req.query;

    const data = await getTelemetryHistory(
      req.params.id,
      new Date(from),
      new Date(to),
      parseInt(page, 10),
      parseInt(limit, 10),
      sort === 'asc' ? 'asc' : 'desc'
    );

    res.json(data);
  } catch (err) {
    next(err);
  }
};