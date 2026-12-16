/**
 * Zero-dependency Node.js (v18+) quickstart for ORDIRI STUDIO Apify Actors.
 * Usage:
 *   APIFY_TOKEN=your_token node examples/node-quickstart.mjs
 */

const TOKEN = process.env.APIFY_TOKEN;
if (!TOKEN) {
  console.error('Set APIFY_TOKEN environment variable first.');
  process.exit(1);
}

async function runOrdiriActor(slug, input) {
  const url = `https://api.apify.com/v2/acts/ordiristudio~${slug}/run-sync-get-dataset-items?token=${encodeURIComponent(TOKEN)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    throw new Error(`Actor ${slug} failed (${res.status}): ${await res.text()}`);
  }
  return res.json();
}

const [odds, atsJobs] = await Promise.all([
  runOrdiriActor('prediction-markets-odds-scraper', {
    platforms: ['polymarket', 'kalshi'],
    sortBy: 'volume24h',
    maxMarketsPerPlatform: 3,
  }),
  runOrdiriActor('ats-company-jobs-scraper', {
    companies: ['stripe', 'openai'],
    maxJobsPerCompany: 3,
    includeFullDescription: false,
  }),
]);

console.log('Top Polymarket & Kalshi Markets:', odds.slice(0, 4));
console.log('Sample ATS Jobs (Stripe + OpenAI):', atsJobs.slice(0, 4));
