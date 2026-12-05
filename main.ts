import { mkdirSync, writeFileSync } from "node:fs";

// ETH Tomorrow: Sharpest Price Call Wins $3
// Single clear view: relief bounce to $1,404 (midpoint of today's range).
// All numbers measured live 2026-12-05T16:34:52Z from Binance (primary) and
// CoinGecko (confirmation): ETH $1,280.19 / $1,283.40, 24h high $1,564.19,
// 24h low $1,243.20; BTC -16.5% in lockstep; ETH/BTC -1.5%.
// Midpoint ($1,564.19 + $1,243.20) / 2 = $1,403.70 -> $1,404.
// Off the low: ($1,280.19 - $1,243.20) / $1,243.20 = +2.98% -> 3.0%.
const entry = [
  "Call: ETH bounces to $1,404 tomorrow, from $1,280 now.",
  "Thesis: the crash was market-wide, not ETH-specific \u2014 BTC fell 16.5% in lockstep and ETH/BTC slipped only about 1.5%, so no ETH flaw is driving this.",
  "The $1,243 low was swept and ETH is already 3.0% off it; with sellers flushed, the path of least resistance is a relief bounce to $1,404, the midpoint of today's $1,243\u2013$1,564 range.",
  "Wrong if ETH breaks below $1,243: that means fresh selling, not a flush.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length + " chars");
