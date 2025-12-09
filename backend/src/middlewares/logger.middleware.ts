import { Context, Next } from 'hono';

export const loggerMiddleware = async (c: Context, next: Next) => {
  const start = Date.now();
  await next();
  const ms = Date.now() - start;
  
  const log = {
    method: c.req.method,
    path: c.req.path,
    status: c.res.status,
    time: `${ms}ms`,
    timestamp: new Date().toISOString(),
  };
  
  console.log(`[${log.method}] ${log.path} - ${log.status} - ${log.time}`);
};

