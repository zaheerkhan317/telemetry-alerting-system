export const errorHandler = (err: any, req: any, res: any, next: any) => {
  if (err.code === 11000) {
    return res.status(409).json({
      error: 'Duplicate telemetry entry',
      details: err.keyValue
    });
  }

  return res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
};
