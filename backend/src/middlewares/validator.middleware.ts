import { Context, Next } from 'hono';
import { ZodSchema, ZodError } from 'zod';
import { ValidationError } from '../utils/error';
import { errorResponse } from '../utils/response';
import { HTTP_STATUS } from '../config/constants';

export const validate = (schema: ZodSchema) => {
  return async (c: Context, next: Next) => {
    try {
      const body = await c.req.json();
      const validated = schema.parse(body);
      c.set('validated', validated);
      await next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        }));
        return errorResponse(
          c,
          `Validation failed: ${errors.map((e) => e.message).join(', ')}`,
          HTTP_STATUS.BAD_REQUEST
        );
      }
      throw error;
    }
  };
};

export const validateQuery = (schema: ZodSchema) => {
  return async (c: Context, next: Next) => {
    try {
      const query = c.req.query();
      const validated = schema.parse(query);
      c.set('validated', validated);
      await next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        }));
        return errorResponse(
          c,
          `Validation failed: ${errors.map((e) => e.message).join(', ')}`,
          HTTP_STATUS.BAD_REQUEST
        );
      }
      throw error;
    }
  };
};

