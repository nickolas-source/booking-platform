import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import logger from './utils/logger';

// Load environment variables
dotenv.config();

const app: Express = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
});

app.use('/api/', limiter);

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`${req.method} ${req.path} ${res.statusCode} ${duration}ms`);
  });
  next();
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
  });
});

// API version endpoint
app.get('/api/version', (req: Request, res: Response) => {
  res.json({
    version: process.env.API_VERSION || 'v1',
    timestamp: new Date().toISOString(),
  });
});

// Routes (to be implemented)
app.use('/api/auth', (req: Request, res: Response) => {
  res.json({ message: 'Auth routes coming soon' });
});

app.use('/api/users', (req: Request, res: Response) => {
  res.json({ message: 'User routes coming soon' });
});

app.use('/api/bookings', (req: Request, res: Response) => {
  res.json({ message: 'Booking routes coming soon' });
});

app.use('/api/vehicles', (req: Request, res: Response) => {
  res.json({ message: 'Vehicle routes coming soon' });
});

app.use('/api/pricing', (req: Request, res: Response) => {
  res.json({ message: 'Pricing routes coming soon' });
});

app.use('/api/admin', (req: Request, res: Response) => {
  res.json({ message: 'Admin routes coming soon' });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
    path: req.path,
  });
});

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message, { stack: err.stack });
  res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Start server
if (require.main === module) {
  app.listen(port, () => {
    logger.info(`🚀 Server is running on port ${port}`);
    logger.info(`📝 Environment: ${process.env.NODE_ENV}`);
    logger.info(`🔐 CORS enabled for: ${process.env.CORS_ORIGIN}`);
  });
}

export default app;
