import { Schema, model } from 'mongoose';

const schema = new Schema({
  deviceId: String,
  sourceId: String,
  timestamp: Date,
  readings: Schema.Types.Mixed
});

schema.index(
  { deviceId: 1, sourceId: 1, timestamp: 1 },
  { unique: true }
);

export const Telemetry = model('Telemetry', schema);
