# Long-Tail Token Research Explainer Agent

Enter an obscure token and get a plain-English research brief powered by
CoinGecko data: what it is, how big its market is, how liquid it trades,
what recently moved, and which factual risk flags to verify next.

**Research and explanation only.** No trading, no price predictions, and no
buy/sell recommendations.

## How it uses CoinGecko

Live mode calls CoinGecko's `/coins/{id}` endpoint and reads market cap,
rank, circulating/total supply, 24h volume, price-change windows, category,
description and the Solana platform mint address, then renders the
six-section brief defined in `report-template.md`. Missing fields are
reported as unavailable; they are never estimated or invented. Analyst/Pro
keys use the Pro base URL with the `x-cg-pro-api-key` header; Demo keys use
the public base URL with `x-cg-demo-api-key`.

The API key is entered by the person running the demo and used only for
that request. It is never stored, committed to this repository, or pasted
into chat. In a server deployment it would come from environment
configuration instead.

## Solana component

The agent focuses on long-tail tokens in the Solana ecosystem. When the
CoinGecko record carries a Solana mint address, the brief prints it in the
overview so same-name tokens on other chains are not confused with the
Solana asset; when it is absent, that absence is itself raised as a risk
flag.

## Demo in this repository

Open `index.html`, enter a CoinGecko coin ID (for example `solana`), pick
the plan matching your key, paste the key, and generate a live brief.
Without a key the page shows a clearly-labelled sample brief so reviewers
can see the exact output format and risk-flag rules.

## Risk flags (factual observations, not recommendations)

1. 24h volume / market cap < 1% — thin trading relative to market size
2. Circulating / total supply < 50% — less than half of supply circulating
3. |24h price change| > 20% — sharp short-term price movement
4. Low or missing market-cap rank — long-tail asset, limited coverage
5. Missing key fields — incomplete public data
6. No Solana mint address in the CoinGecko record
