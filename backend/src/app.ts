import express from 'express';
import cors from 'cors';
import { errorHandler } from './middlewares/error.middleware.js';
import authRoutes from './routes/auth.js';
import bookingRoutes from './routes/booking.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});
app.use(errorHandler);

export default app;
