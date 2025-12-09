import { Context, Next } from 'hono';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import prisma from '../config/database';
import { UnauthorizedError } from '../utils/error';
import { AuthenticatedContext } from '../types';
import { errorResponse } from '../utils/response';
import { HTTP_STATUS } from '../config/constants';

export const authMiddleware = async (c: Context, next: Next) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(c, 'No token provided', HTTP_STATUS.UNAUTHORIZED);
    }

    const token = authHeader.substring(7);
    
    let decoded: { userId: string };
    try {
      decoded = jwt.verify(token, env.JWT_SECRET) as { userId: string };
    } catch (jwtError: any) {
      console.error('JWT verification error:', jwtError.name, jwtError.message);
      if (jwtError.name === 'TokenExpiredError') {
        return errorResponse(c, 'Token expired', HTTP_STATUS.UNAUTHORIZED);
      }
      if (jwtError.name === 'JsonWebTokenError') {
        return errorResponse(c, 'Invalid token', HTTP_STATUS.UNAUTHORIZED);
      }
      return errorResponse(c, 'Token verification failed', HTTP_STATUS.UNAUTHORIZED);
    }
    
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, name: true },
    });

    if (!user) {
      return errorResponse(c, 'User not found', HTTP_STATUS.UNAUTHORIZED);
    }

    (c as AuthenticatedContext).set('user', user);
    await next();
  } catch (error: any) {
    console.error('Auth middleware error:', error);
    // Don't throw, return error response instead
    if (error instanceof Error && error.message) {
      return errorResponse(c, error.message, HTTP_STATUS.UNAUTHORIZED);
    }
    return errorResponse(c, 'Authentication failed', HTTP_STATUS.UNAUTHORIZED);
  }
};

