#!/usr/bin/env node
/**
 * Fetch public read-only snapshots from QCRadar API endpoints and write
 * reproducible CSV datasets for the current month.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const API_BASE = 'https://api.qcradar.com';
const COUNTRIES = ['US', 'GB', 'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'PL', 'CA', 'SA'];
const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0 Safari/537.36',
  Accept: 'application/json',
};

function csvCell(value) {
  if (value === null || value === undefined) return '';
  const text = String(value);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function toCsv(headers, rows) {
  const lines = [headers.join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => csvCell(row[h])).join(','));
  }
  return lines.join('\n') + '\n';
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(15000) });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function main() {
  const monthArg = process.argv.find((a) => a.startsWith('--month='))?.split('=')[1];
  const month = monthArg || new Date().toISOString().slice(0, 7);
  const outDir = join('data', month);
  mkdirSync(outDir, { recursive: true });

  // 1. Fulfillment benchmark
  const fulfillment = await fetchJson(`${API_BASE}/api/fulfillment`);
  const fulfillmentHeaders = [
    'data_updated_at',
    'window_from',
    'window_through',
    'window_days',
    'rank',
    'agent_slug',
    'agent_name',
    'rate_20d',
    'hits',
    'samples',
    'included_weeks',
    'median_days_p50',
    'p80_days',
    'status',
  ];

  const fulfillmentRows = [];
  for (const a of fulfillment.agents ?? []) {
    const r = a.ranking ?? {};
    const lag = r.lag ?? {};
    const ranked = r.rank !== null && r.rank !== undefined;
    fulfillmentRows.push({
      data_updated_at: fulfillment.dataUpdatedAt ?? '',
      window_from: fulfillment.ranking?.from ?? '',
      window_through: fulfillment.ranking?.through ?? '',
      window_days: fulfillment.windowDays ?? '',
      rank: ranked ? r.rank : '',
      agent_slug: a.agent ?? '',
      agent_name: a.name ?? '',
      rate_20d: ranked && typeof r.rate === 'number' ? Number(r.rate.toFixed(4)) : '',
      hits: typeof r.hits === 'number' ? r.hits : '',
      samples: typeof r.samples === 'number' ? r.samples : '',
      included_weeks: Array.isArray(r.weeks) ? r.weeks.length : '',
      median_days_p50: ranked && typeof lag.p50 === 'number' ? lag.p50 : '',
      p80_days: ranked && typeof lag.p80 === 'number' ? lag.p80 : '',
      status: a.status ?? '',
    });
  }
  writeFileSync(
    join(outDir, 'fulfillment-benchmarks.csv'),
    toCsv(fulfillmentHeaders, fulfillmentRows),
    'utf8',
  );

  // 2. Shipping snapshots across 11 countries
  const shippingHeaders = [
    'snapshot_as_of',
    'country',
    'country_name',
    'weight_g',
    'rank',
    'agent_slug',
    'agent_name',
    'line_name',
    'fee_cny',
    'fee_usd',
    'min_days',
    'max_days',
  ];

  const shippingRows = [];
  const shippingSummary = [];
  for (const code of COUNTRIES) {
    const snap = await fetchJson(`${API_BASE}/api/shipping/snapshot?country=${code}`);
    const countrySummary = { country: snap.country, asOf: snap.asOf, agentsQueried: snap.agentsQueried ?? '' };
    for (const bucket of snap.buckets ?? []) {
      const agents = bucket.agents ?? [];
      agents.forEach((cell, idx) => {
        shippingRows.push({
          snapshot_as_of: snap.asOf ?? '',
          country: snap.country ?? code,
          country_name: snap.countryName ?? '',
          weight_g: bucket.weightG ?? '',
          rank: idx + 1,
          agent_slug: cell.agent ?? '',
          agent_name: cell.label ?? '',
          line_name: cell.line ?? '',
          fee_cny: typeof cell.feeCny === 'number' ? cell.feeCny : '',
          fee_usd: typeof cell.usd === 'number' ? cell.usd : '',
          min_days: cell.minDays ?? '',
          max_days: cell.maxDays ?? '',
        });
      });
      if ([500, 2000, 5000].includes(bucket.weightG) && agents.length > 0) {
        countrySummary[`w${bucket.weightG}`] = `${agents[0].label} ($${agents[0].usd})`;
      }
    }
    shippingSummary.push(countrySummary);
  }
  writeFileSync(
    join(outDir, 'shipping-benchmarks.csv'),
    toCsv(shippingHeaders, shippingRows),
    'utf8',
  );

  console.log(
    JSON.stringify(
      {
        month,
        fulfillmentCount: fulfillmentRows.length,
        rankedFulfillment: fulfillmentRows.filter((r) => r.rank !== ''),
        shippingRowCount: shippingRows.length,
        shippingSummary,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
