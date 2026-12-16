"""
Zero-dependency Python 3 quickstart for ORDIRI STUDIO Apify Actors.
Usage:
    APIFY_TOKEN=your_token python examples/python-quickstart.py
"""
import json
import os
import sys
import urllib.parse
import urllib.request

TOKEN = os.environ.get("APIFY_TOKEN")
if not TOKEN:
    sys.exit("Set APIFY_TOKEN environment variable first.")


def run_ordiri_actor(slug: str, payload: dict) -> list:
    url = (
        f"https://api.apify.com/v2/acts/ordiristudio~{slug}"
        f"/run-sync-get-dataset-items?token={urllib.parse.quote(TOKEN)}"
    )
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=120) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    markets = run_ordiri_actor(
        "prediction-markets-odds-scraper",
        {
            "platforms": ["polymarket", "kalshi"],
            "sortBy": "volume24h",
            "maxMarketsPerPlatform": 3,
        },
    )
    print(f"Fetched {len(markets)} live prediction markets:")
    for m in markets[:4]:
        print(f"  [{m.get('platform')}] {m.get('question')} -> YES {m.get('yesImpliedPct')}%")
