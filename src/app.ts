import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { errorResponse } from './utils/httpResponse';
import { AppError } from './utils/errors';

// Import Routes
import userRoutes from './user/user.routes';
import mailRoutes from './mail/mail.routes';
import notificationRoutes from './notification/notification.routes';
import invoiceRoutes from './invoice/invoice.routes';
import supplierRoutes from './Supplier/supplier.routes';
import setupRoutes from './setup/setup.routes';
import authRoutes from './auth/auth.routes';
import planRoutes from './plan/plan.routes';
import courseRoutes from './course/course.routes';
import videoRoutes from './video/video.routes';

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(cookieParser());

// Root Route
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    ok: true,
    message: 'API Backend Video funcionando correctamente',
    health: '/api/health',
    docs: 'Servidor Express + TypeScript + MongoDB activo',
  });
});

// Health Check Route
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    ok: true,
    message: 'Backend Video funcionando correctamente',
  });
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/mail', mailRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/setup', setupRoutes);

// 404 handler
app.use((req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`No se encontró la ruta: ${req.originalUrl}`, 404));
});

// Global Error Middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Error interno del servidor';
  const stack = process.env.NODE_ENV === 'development' ? err.stack : undefined;
  
  return errorResponse(res, message, statusCode, stack);
});

export default app;
