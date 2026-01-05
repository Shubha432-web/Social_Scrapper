import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { dashboardRouter } from './routes/dashboard';
import { jobsRouter } from './routes/jobs';
import { startScheduler, runInitialLoad } from './jobs/scheduler';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
}));
app.use(express.json());

// Routes
app.use('/api/v1/dashboard', dashboardRouter);
app.use('/api/v1/jobs', jobsRouter);

// Health check
app.get('/api/v1/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Dashboard API: http://localhost:${PORT}/api/v1/dashboard`);
  console.log(`🔧 Health check: http://localhost:${PORT}/api/v1/health`);

  // Optional: Run initial data load (comment out if you want to fetch manually)
  // await runInitialLoad();

  // Optional: Start background scheduler (comment out if not needed)
  // startScheduler();
});
