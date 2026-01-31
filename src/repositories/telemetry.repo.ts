import { Telemetry } from '../models/telemetry.model';

export const saveTelemetry = (data: any) => Telemetry.create(data);

export const getLatestTelemetry = (deviceId: string) =>
  Telemetry.findOne({ deviceId }).sort({ timestamp: -1 });

export const getTelemetryHistory = async (
  deviceId: string,
  from: Date,
  to: Date,
  page: number,
  limit: number,
  sort: 'asc' | 'desc'
) => {
  const skip = (page - 1) * limit;

  return Telemetry.aggregate([
    {
      $match: {
        deviceId,
        timestamp: {
          $gte: from,
          $lte: to
        }
      }
    },
    {
      $sort: {
        timestamp: sort === 'asc' ? 1 : -1
      }
    },
    { $skip: skip },
    { $limit: limit }
  ]);
};