// Long-tail token research brief generator.
// Live mode reads CoinGecko's /coins/{id} endpoint. The API key is supplied
// by the person running the demo (browser password field or server env in a
// deployment) and is never stored in this repository.
// Without a key, the page shows clearly-labelled sample data only.

const sampleToken = {
  name: "Example Token",
  symbol: "EXM",
  category: "Solana ecosystem (sample)",
  description: "Sample long-tail token used only to demonstrate the brief format.",
  marketCap: 4200000,
  rank: 812,
  circulatingSupply: 380000000,
  totalSupply: 1000000000,
  volume24h: 25200,
  change24h: -23.4,
  change7d: -31.2,
  change30d: 12.8,
  solanaMint: null,
  source: "sample data in this demo",
};

function num(v) {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}
function fmt(v) {
  const n = num(v);
  return n === null ? "unavailable" : n.toLocaleString("en-US");
}
function fmtUsd(v) {
  const n = num(v);
  return n === null ? "unavailable" : "$" + n.toLocaleString("en-US");
}
function fmtPct(v) {
  const n = num(v);
  return n === null ? "unavailable" : n.toFixed(2) + "%";
}
function stripHtml(s) {
  return String(s || "").replace(/<[^>]*>/g, "").trim();
}

// Map a CoinGecko /coins/{id} response into the brief's token shape.
// Missing fields stay null and are reported as unavailable, never invented.
function mapCoinGecko(c) {
  const md = (c && c.market_data) || {};
  const categories = Array.isArray(c && c.categories) ? c.categories.filter(Boolean) : [];
  return {
    name: (c && c.name) || "Unknown token",
    symbol: ((c && c.symbol) || "?").toUpperCase(),
    category: categories.length ? categories.join(", ") : "unavailable",
    description: stripHtml(c && c.description && c.description.en) || null,
    marketCap: num(md.market_cap && md.market_cap.usd),
    rank: num(c && c.market_cap_rank),
    circulatingSupply: num(md.circulating_supply),
    totalSupply: num(md.total_supply),
    volume24h: num(md.total_volume && md.total_volume.usd),
    change24h: num(md.price_change_percentage_24h),
    change7d: num(md.price_change_percentage_7d),
    change30d: num(md.price_change_percentage_30d),
    solanaMint: (c && c.platforms && c.platforms.solana) || null,
    source: "CoinGecko API",
  };
}

function riskFlags(t) {
  const flags = [];
  if (t.marketCap && t.volume24h !== null && t.volume24h / t.marketCap < 0.01)
    flags.push("Thin trading relative to market size");
  if (t.totalSupply && t.circulatingSupply !== null && t.circulatingSupply / t.totalSupply < 0.5)
    flags.push("Less than half of total supply is circulating");
  if (t.change24h !== null && Math.abs(t.change24h) > 20)
    flags.push("Sharp short-term price movement");
  if (!t.rank || t.rank > 500)
    flags.push("Long-tail asset: limited market coverage");
  if (!t.description || !t.totalSupply || !t.volume24h)
    flags.push("Incomplete public data");
  if (!t.solanaMint)
    flags.push("No Solana mint address in the CoinGecko record");
  return flags;
}

function buildBrief(t) {
  const flags = riskFlags(t);
  const ratio =
    t.marketCap && t.volume24h !== null
      ? ((t.volume24h / t.marketCap) * 100).toFixed(2) + "%"
      : "unavailable";
  return [
    `# ${t.name} (${t.symbol}) — Research Brief`,
    ``,
    `## Overview`,
    `${t.description || "Description unavailable from CoinGecko."} Category: ${t.category}.`,
    t.solanaMint ? `Solana mint: ${t.solanaMint}` : `Solana mint: unavailable in this record.`,
    ``,
    `## Market snapshot`,
    `- Market cap: ${fmtUsd(t.marketCap)} (rank ${t.rank ? "#" + t.rank : "unavailable"})`,
    `- Circulating supply: ${fmt(t.circulatingSupply)} of ${fmt(t.totalSupply)} total`,
    ``,
    `## Liquidity & volume`,
    `- 24h volume: ${fmtUsd(t.volume24h)}`,
    `- Volume / market cap: ${ratio}`,
    ``,
    `## Recent movement`,
    `- 24h: ${fmtPct(t.change24h)} · 7d: ${fmtPct(t.change7d)} · 30d: ${fmtPct(t.change30d)}`,
    `- This section describes what happened; it does not predict what happens next.`,
    ``,
    `## Risk flags`,
    ...(flags.length
      ? flags.map((f) => `- ${f}. This is a factual observation, not a recommendation.`)
      : ["- No flags triggered by these checks."]),
    ``,
    `## What to verify next`,
    `- Confirm the token's Solana mint address matches the asset you mean.`,
    `- Check missing or stale fields against primary sources.`,
    ``,
    `---`,
    `Research and explanation only. No trading, no price predictions,`,
    `no buy/sell recommendations. Data: ${t.source || "CoinGecko"}.`,
  ].join("\n");
}

// plan: "analyst" uses the Pro base URL + x-cg-pro-api-key header;
// "demo" uses the public base URL + x-cg-demo-api-key header.
async function fetchBrief(coinId, apiKey, plan, fetchImpl) {
  const id = String(coinId || "").trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) throw new Error("Enter a CoinGecko coin ID, e.g. solana");
  if (!apiKey) throw new Error("An API key is required for live data");
  const isPro = plan !== "demo";
  const base = isPro ? "https://pro-api.coingecko.com/api/v3" : "https://api.coingecko.com/api/v3";
  const headers = isPro ? { "x-cg-pro-api-key": apiKey } : { "x-cg-demo-api-key": apiKey };
  const url =
    `${base}/coins/${encodeURIComponent(id)}` +
    `?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`;
  const doFetch = fetchImpl || (typeof fetch !== "undefined" ? fetch : null);
  if (!doFetch) throw new Error("fetch is not available in this environment");
  const res = await doFetch(url, { headers });
  if (!res.ok) throw new Error(`CoinGecko request failed (HTTP ${res.status})`);
  return buildBrief(mapCoinGecko(await res.json()));
}

if (typeof document !== "undefined") {
  const briefEl = document.getElementById("brief");
  const statusEl = document.getElementById("status");
  briefEl.textContent = buildBrief(sampleToken);
  document.getElementById("run").addEventListener("click", async () => {
    const coinId = document.getElementById("coin").value;
    const apiKey = document.getElementById("key").value.trim();
    const plan = document.getElementById("plan").value;
    statusEl.textContent = "Loading live CoinGecko data…";
    try {
      briefEl.textContent = await fetchBrief(coinId, apiKey, plan);
      statusEl.textContent = "Live brief generated. Your key was used only for this request and was not stored.";
    } catch (e) {
      statusEl.textContent = "Could not load live data: " + e.message + ". Sample brief shown below.";
      briefEl.textContent = buildBrief(sampleToken);
    }
  });
}
if (typeof module !== "undefined")
  module.exports = { buildBrief, riskFlags, sampleToken, mapCoinGecko, fetchBrief };
