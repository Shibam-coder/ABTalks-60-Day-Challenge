import app from './app.js';
import { config } from './config/env.js';

const server = app.listen(config.port, () => {
  console.log(`🚀 ABTalks Express Backend running on http://localhost:${config.port}`);
  console.log(`   Health check: http://localhost:${config.port}/health`);
  console.log(`   Dashboard API: http://localhost:${config.port}/api/dashboard`);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});
