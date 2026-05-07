import { Response } from 'express';

export const successResponse = (
  res: Response,
  message: string,
  data: any = null,
  statusCode: number = 200
) => {
  return res.status(statusCode).json({
    ok: true,
    message,
    data,
  });
};

export const errorResponse = (
  res: Response,
  message: string,
  statusCode: number = 500,
  errors: any = null
) => {
  return res.status(statusCode).json({
    ok: false,
    message,
    errors,
  });
};
