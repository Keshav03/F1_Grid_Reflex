import cors from 'cors';
import express from 'express';
import { env } from './env.js';
import { scoresRouter } from './routes/scores.js';

const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/scores', scoresRouter);

app.listen(env.port, () => {
  console.log(`Grid Reflex API listening on http://localhost:${env.port}`);
});
