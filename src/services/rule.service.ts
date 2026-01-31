const metricCState = new Map<string, number>();

export const evaluateRules = (deviceId: string, readings: any) => {
  const alerts: any[] = [];

  if (readings.metricA > 100)
    alerts.push({ rule: 'metricA', severity: 'WARNING' });

  if (readings.metricB < 50)
    alerts.push({ rule: 'metricB', severity: 'CRITICAL' });

  if (readings.metricC === 0) {
    const count = (metricCState.get(deviceId) || 0) + 1;
    metricCState.set(deviceId, count);
    if (count >= 3)
      alerts.push({ rule: 'metricC_offline', severity: 'CRITICAL' });
  } else {
    metricCState.set(deviceId, 0);
  }

  return alerts;
};
