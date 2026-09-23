import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import ragRoutes from './routes/ragRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { AppError } from './utils/AppError.js';

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/rag', ragRoutes);

// 404 Handler
app.use('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handler
app.use(errorHandler);

export default app;
