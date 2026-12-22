import express from 'express';
import cors from 'cors';
import connectDB from './config/database';
import { env } from './config/env';
import apiRoutes from './routes';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import { UPLOAD_DIR } from './middlewares/upload.middleware';

const app = express();

// Core middleware
app.use(
  cors({
    origin: env.NODE_ENV === 'production' ? env.CLIENT_URL : true,
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));
app.use('/uploads', express.static(UPLOAD_DIR));

// Health check
app.get('/', (_req, res) => {
  res.json({ success: true, message: 'Tattoo Shop API is running' });
});

// API routes
app.use('/api', apiRoutes);

// 404 & centralized error handling
app.use(notFoundHandler);
app.use(errorHandler);

if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(env.PORT, () => {
        console.log(`Server is running on port ${env.PORT}`);
      });
    })
    .catch(() => {
      process.exit(1);
    });
}

export default app;
