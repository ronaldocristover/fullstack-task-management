import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { loggerMiddleware } from './middlewares/logger.middleware';
import { errorMiddleware } from './middlewares/error.middleware';
import { ensureUploadsDir } from './utils/helpers';
import { env } from './config/env';
import routes from './routes';

// Ensure uploads directory exists
ensureUploadsDir();

const app = new Hono();

// Global middlewares
app.use('*', loggerMiddleware);
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Routes
app.route('/', routes);

// Error handling (must be last)
app.onError(errorMiddleware);

// Export for Bun runtime
export default {
  port: env.PORT,
  fetch: app.fetch,
};

console.log(`Server is running on port ${env.PORT}`);
