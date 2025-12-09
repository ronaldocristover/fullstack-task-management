import { Context } from 'hono';
import { HTTP_STATUS } from '../config/constants';
import { AppError } from '../utils/error';
import { errorResponse } from '../utils/response';

export const errorMiddleware = async (error: Error, c: Context) => {
  console.error('Error:', error);
  console.error('Error stack:', error.stack);

  // Handle JWT errors
  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    return errorResponse(c, 'Invalid or expired token', HTTP_STATUS.UNAUTHORIZED);
  }

  if (error instanceof AppError) {
    return errorResponse(c, error.message, error.statusCode);
  }

  // Prisma errors
  if (error.name === 'PrismaClientKnownRequestError') {
    const prismaError = error as any;
    if (prismaError.code === 'P2002') {
      return errorResponse(c, 'A record with this value already exists', HTTP_STATUS.CONFLICT);
    }
    if (prismaError.code === 'P2025') {
      return errorResponse(c, 'Record not found', HTTP_STATUS.NOT_FOUND);
    }
  }

  // Default error
  return errorResponse(
    c,
    process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message,
    HTTP_STATUS.INTERNAL_SERVER_ERROR
  );
};

