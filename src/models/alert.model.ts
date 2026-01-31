import { Schema, model } from 'mongoose';

const schema = new Schema({
  deviceId: String,
  rule: String,
  severity: String,
  status: { type: String, default: 'OPEN' }
});

schema.index({ deviceId: 1, rule: 1, status: 1 });

export const Alert = model('Alert', schema);
