import app from './app.js';
import { env } from './config/env.js';
import { vectorStoreService } from './services/vectorStoreService.js';

const PORT = env.PORT || 3000;

const startServer = async () => {
  // Preload Vector Store if exists
  await vectorStoreService.loadVectorStore();

  const server = app.listen(PORT, () => {
    console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });

  // Graceful shutdown
  const shutdown = () => {
    console.log('SIGTERM/SIGINT received. Shutting down gracefully...');
    server.close(() => {
      console.log('Process terminated.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
};

startServer();
