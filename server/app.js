import express from 'express';
import cors from 'cors';
import scans from './routes/scans.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use('/api/scans', scans);

// Central error handler: bad input gives 400, anything else 500
app.use((err, req, res, next) => {
  const bad = ['ValidationError', 'CastError'].includes(err.name) || err.status === 400;
  if (!bad) console.error(err);
  res.status(bad ? 400 : 500).json({ message: bad ? err.message : 'Something went wrong' });
});

export default app;
