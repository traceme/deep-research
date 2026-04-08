// REST API server
// Implemented in STA-7

import express from 'express';
import 'dotenv/config';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// POST /research — stub, implemented in STA-7
app.post('/research', (_req, res) => {
  res.status(501).json({ error: 'Not implemented — see STA-7' });
});

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`deep-research API listening on port ${PORT}`);
});

export default app;
