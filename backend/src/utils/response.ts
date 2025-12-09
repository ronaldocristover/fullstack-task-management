import { Context } from 'hono';
import { HTTP_STATUS } from '../config/constants';
import { ApiResponse } from '../types';

export const successResponse = <T>(
  c: Context,
  data: T,
  message?: string,
  statusCode: number = HTTP_STATUS.OK
) => {
  const response: ApiResponse<T> = {
    success: true,
    data,
    ...(message && { message }),
  };
  return c.json(response, statusCode);
};

export const errorResponse = (
  c: Context,
  error: string,
  statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR
) => {
  const response: ApiResponse = {
    success: false,
    error,
  };
  return c.json(response, statusCode);
};

export const createdResponse = <T>(c: Context, data: T, message?: string) => {
  return successResponse(c, data, message, HTTP_STATUS.CREATED);
};

export const noContentResponse = (c: Context) => {
  return c.body(null, HTTP_STATUS.NO_CONTENT);
};

