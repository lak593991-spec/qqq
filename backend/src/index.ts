import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { healthRouter } from './routes/health.js';
import { geminiRouter } from './routes/gemini.js';

dotenv.config();

const app = express();
const port = process.env.BACKEND_PORT || 5000;
const host = process.env.BACKEND_HOST || 'localhost';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/health', healthRouter);
app.use('/api/gemini', geminiRouter);

// Root endpoint
app.get('/', (_req, res) => {
  res.json({ message: 'AI Playground Backend API' });
});

// Error handling
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error('Error:', err.message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
);

app.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
  console.log(`API available at http://${host}:${port}/api`);
});
