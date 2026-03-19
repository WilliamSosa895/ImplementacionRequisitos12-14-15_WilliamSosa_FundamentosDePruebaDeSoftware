import express from 'express';
import dotenv from 'dotenv';
import { passwordResetRouter } from './routes/passwordResetRoutes.js';
import { authRoutes } from './routes/authRegisterRoutes.js';
import { identityVerificationRoutes } from './routes/identityVerificationRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use((req, res, next) => {
  if (req.headers.origin === corsOrigin) {
    res.header('Access-Control-Allow-Origin', corsOrigin);
  }

  res.header('Vary', 'Origin');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});

app.use(express.json());
app.use('/auth/password-reset', passwordResetRouter);
app.use('/auth/identity-verification', identityVerificationRoutes);
app.use('/api/auth', authRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use(errorHandler);

export { app };
