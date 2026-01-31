import { saveTelemetry } from '../repositories/telemetry.repo';
import { evaluateRules } from './rule.service';
import { findOpenAlert, createAlert } from '../repositories/alert.repo';

export const ingestTelemetry = async (payload: any) => {
  await saveTelemetry(payload);

  const alerts = evaluateRules(payload.deviceId, payload.readings);
  for (const alert of alerts) {
    const exists = await findOpenAlert(payload.deviceId, alert.rule);
    if (!exists) {
      await createAlert({
        deviceId: payload.deviceId,
        rule: alert.rule,
        severity: alert.severity,
        status: 'OPEN'
      });
    }
  }
};
