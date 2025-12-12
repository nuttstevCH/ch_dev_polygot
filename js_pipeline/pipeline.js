import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parse } from 'csv-parse/sync';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.resolve(__dirname, '../data/impressions.csv');

const csv = fs.readFileSync(dataPath, 'utf-8');
const rows = parse(csv, { columns: true, skip_empty_lines: true });

const byRegion = {};
for (const row of rows) {
  const region = row.region;
  if (!byRegion[region]) {
    byRegion[region] = { spend: 0, clicks: 0 };
  }
  const spend = Number(row.cpm) * Number(row.clicks) / 1000;
  byRegion[region].spend += spend;
  byRegion[region].clicks += Number(row.clicks);
}

const payload = Object.entries(byRegion).map(([region, stats]) => ({
  region,
  spend: Number(stats.spend.toFixed(2)),
  clicks: stats.clicks,
  efficiency: Number((stats.clicks / Math.max(stats.spend, 1)).toFixed(3)),
}));

fs.writeFileSync(path.resolve(__dirname, 'region_metrics.json'), JSON.stringify(payload, null, 2));
console.log('Wrote region metrics to js_pipeline/region_metrics.json');
