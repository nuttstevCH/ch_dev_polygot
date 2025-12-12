import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 4100;

app.get('/regions', (_req, res) => {
  const filePath = path.resolve(__dirname, 'region_metrics.json');
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Run npm run etl first' });
  }
  const body = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  res.json(body);
});

app.listen(PORT, () => {
  console.log(`JS metrics API listening on ${PORT}`);
});
