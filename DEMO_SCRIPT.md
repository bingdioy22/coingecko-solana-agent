# Demo video script (under 3 minutes)

Record the screen only. Do not show the API key: type it before recording
starts, or blur the key field. Use a real long-tail Solana token ID from
CoinGecko so the brief shows live data, not the sample.

- 0:00–0:20 — Problem: "Long-tail tokens are hard to research. Market cap,
  liquidity, supply and risk signals are scattered, and most tools answer
  with buy or sell calls. This agent only explains."
- 0:20–0:40 — Show `index.html`. "Enter a CoinGecko coin ID. The key stays
  in the browser and is used only for this request."
- 0:40–1:30 — Generate the live brief. Walk the sections in order:
  overview and Solana mint, market snapshot, liquidity and volume ratio,
  recent movement. Say explicitly: "It describes what happened; it does
  not predict what happens next."
- 1:30–2:15 — Risk flags. "Each flag is a factual check: thin trading,
  low circulating share, sharp movement, long-tail rank, missing data, or
  no Solana mint in the record. None of them is a recommendation."
- 2:15–2:40 — Show the code path briefly: `/coins/{id}` response mapped in
  `app.js`, missing fields reported as unavailable, never invented.
- 2:40–3:00 — Close: "Research and explanation only. No trading, no price
  predictions, no buy/sell recommendations. Data: CoinGecko."

Before submitting: upload to YouTube/Loom/X as a publicly viewable link,
re-check the Superteam task page requirements, and confirm no key, seed
phrase or personal data appears anywhere in the recording.
