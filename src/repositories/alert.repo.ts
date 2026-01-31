import { Alert } from '../models/alert.model';

export const findOpenAlert = (deviceId: string, rule: string) =>
  Alert.findOne({ deviceId, rule, status: 'OPEN' });

export const createAlert = (data: any) => Alert.create(data);

export const listAlerts = (filter: any) => Alert.find(filter);
