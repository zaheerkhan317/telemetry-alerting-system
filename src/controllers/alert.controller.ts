import { listAlerts } from '../repositories/alert.repo';

export const getAlerts = async (req: any, res: any) => {
  res.json(await listAlerts(req.query));
};
