import app from './index';

const PORT = parseInt(process.env.PORT || '8080', 10);

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(JSON.stringify({
    level: 'info',
    message: `Server started on port ${PORT}`,
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
  }));
});

process.on('SIGTERM', () => {
  console.log(JSON.stringify({ level: 'info', message: 'SIGTERM received, shutting down gracefully' }));
  server.close(() => {
    console.log(JSON.stringify({ level: 'info', message: 'Server closed' }));
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log(JSON.stringify({ level: 'info', message: 'SIGINT received, shutting down gracefully' }));
  server.close(() => {
    console.log(JSON.stringify({ level: 'info', message: 'Server closed' }));
    process.exit(0);
  });
});

export default server;