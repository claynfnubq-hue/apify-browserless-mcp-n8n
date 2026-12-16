# ORDIRI STUDIO — Browserless Apify Data APIs for n8n, Clay & AI Agents (MCP)

Fast, lightweight **256 MB pure-HTTP** data extraction Actors built by **[ORDIRI STUDIO](https://ordiristudio.com/actors)** and officially **listed on [Apify Store](https://apify.com/ordiristudio)**.

No headless Chrome overhead. No monthly subscription lock-in — strict **Pay-Per-Event** pricing.

---

## 10 Listed Production Actors

| # | Actor | Best For | Key Differentiator | Pricing |
| --- | --- | --- | --- | --- |
| 1 | [Polymarket & Kalshi Odds Scraper](https://apify.com/ordiristudio/prediction-markets-odds-scraper) | Quant, Macro & AI Agents | Unified YES/NO schema, removes Kalshi parlay noise + cross-venue spread finder | $2.00 / 1K markets |
| 2 | [Greenhouse, Ashby & Lever ATS Jobs](https://apify.com/ordiristudio/ats-company-jobs-scraper) | Clay & B2B Hiring Triggers | Auto-detects ATS from bare slugs (`stripe`, `openai`, `palantir`) + native equity/salary | $2.00 / 1K jobs |
| 3 | [SEEK Jobs & Hidden Salary Finder](https://apify.com/ordiristudio/seek-jobs-salary-scraper) | AU/NZ Recruiting & Comp | Binary-probes hidden employer AUD/NZD salary brackets even when hidden | $2.00 / 1K jobs |
| 4 | [Shopify & WooCommerce Store Enricher](https://apify.com/ordiristudio/shopify-woocommerce-store-enricher) | E-Commerce B2B Outbound | Dual-platform detection + primary emails, 50+ apps, ad pixels, MX host & lead score | $4.00 / 1K stores |
| 5 | [Substack Newsletters & Posts](https://apify.com/ordiristudio/substack-newsletters-scraper) | Sponsorship & Creator Leads | Paid/trending leaderboards, subscriber tiers, support emails & custom-domain archives | $3.00 / 1K pubs |
| 6 | [Apple App Store & Reviews API](https://apify.com/ordiristudio/apple-app-store-scraper) | ASO & Product Research | Search + Top Free/Paid charts + multi-country reviews (1–5★ filters) | $2.00 / 1K apps · $0.50 / 1K rev |
| 7 | [Craigslist Search Scraper](https://apify.com/ordiristudio/craigslist-search-scraper) | Cars, Housing & Local Deals | Native SAPI v8 (360 listings/call), GPS, odometer, beds/sqft & full details | $2.00 / 1K listings |
| 8 | [Google Ads Transparency Scraper](https://apify.com/ordiristudio/google-ads-transparency-scraper) | Performance Marketing | Native RPC for Search/Display/YouTube ads, `youtubeUrls`, EU reach & Delta mode | $1.20 / 1K ads |
| 9 | [AliExpress Products Scraper](https://apify.com/ordiristudio/aliexpress-products-scraper) | Dropshipping Intelligence | 60 products/call with exact sold counts, est. GMV, Choice badges & ETAs | $1.50 / 1K products |
| 10 | [Remote Jobs Aggregator](https://apify.com/ordiristudio/remote-jobs-aggregator-scraper) | Recruiting & Job Boards | Deduplicated feed across Himalayas, Remotive, RemoteOK & Arbeitnow + salaries | $1.50 / 1K jobs |

---

## 10 Ready-to-Import n8n Workflows (`n8n-workflows/`)

Download any `.json` file in [`n8n-workflows/`](./n8n-workflows/) and click **Import from File** in n8n (set your `APIFY_TOKEN` environment variable):

1. [`01-ats-hiring-salary-alerts.json`](./n8n-workflows/01-ats-hiring-salary-alerts.json) — Daily target account Greenhouse/Ashby/Lever hiring & salary alerts
2. [`02-shopify-woocommerce-lead-enrichment.json`](./n8n-workflows/02-shopify-woocommerce-lead-enrichment.json) — Enrich e-commerce domains with emails, apps, pixels & lead score
3. [`03-polymarket-kalshi-odds-monitor.json`](./n8n-workflows/03-polymarket-kalshi-odds-monitor.json) — Hourly Polymarket & Kalshi live odds & cross-venue spread monitor
4. [`04-substack-creator-leads.json`](./n8n-workflows/04-substack-creator-leads.json) — Pull top paid Substack newsletters & author leads for sponsorships
5. [`05-seek-hidden-salary-tracker.json`](./n8n-workflows/05-seek-hidden-salary-tracker.json) — Daily AU/NZ SEEK job feed with revealed employer salary brackets
6. [`06-apple-app-store-pain-point-miner.json`](./n8n-workflows/06-apple-app-store-pain-point-miner.json) — Extract 1–3★ competitor iOS app reviews for product gap mining
7. [`07-craigslist-deal-sniper-alerts.json`](./n8n-workflows/07-craigslist-deal-sniper-alerts.json) — Hourly Craigslist SAPI v8 deal sniper across multiple cities
8. [`08-google-ads-competitor-monitor.json`](./n8n-workflows/08-google-ads-competitor-monitor.json) — Daily Delta Mode (`onlyNewAds: true`) competitor Google & YouTube ad alerts
9. [`09-aliexpress-winning-products-radar.json`](./n8n-workflows/09-aliexpress-winning-products-radar.json) — Weekly AliExpress Choice best sellers ranked by estimated USD GMV
10. [`10-remote-jobs-daily-digest.json`](./n8n-workflows/10-remote-jobs-daily-digest.json) — Daily deduplicated multi-board remote engineering jobs digest

---

## Connect All 10 Actors to Claude Desktop / Cursor via MCP

Copy [`mcp/claude-cursor-mcp-config.json`](./mcp/claude-cursor-mcp-config.json) into your Claude Desktop or Cursor MCP configuration and replace `YOUR_APIFY_TOKEN`.

---

## Zero-Dependency Quickstarts (`examples/`)

- **Node.js 18+**: `APIFY_TOKEN=your_token node examples/node-quickstart.mjs`
- **Python 3**: `APIFY_TOKEN=your_token python examples/python-quickstart.py`

---

Built & actively maintained by **[ORDIRI STUDIO](https://ordiristudio.com/actors)** · [Apify Store Profile](https://apify.com/ordiristudio)
