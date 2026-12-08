// The Daily Solana Research Formula — entry program.
// Writes the formula text to /output/entry.txt (gate: 1-600 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "SOLANA DAILY RESEARCH LOOP — 07:00 UTC, cron + n8n.",
  "1 PULL: Birdeye price/volume, Helius on-chain (new mints, whales), DEX Screener trending pairs, LunarCrush sentiment.",
  "2 SCORE: 24h price move, volume >3x 7d median, new holders +15%/day, sentiment z-score >+2.",
  "3 FILTER: alert only if >=2 signals agree AND volume >$500k AND liquidity >$100k; else noise.",
  "4 ALERT: Telegram -> #sol-research; HIGH if whale inflow >$250k or price -10%/1h; dedup token+signal 6h, cap 5/day.",
  "5 LOG: Notion DB; 22:00 UTC GPT-4o review of hits/misses. API fail: retry 3x, backoff 60s, then page on-call, never silent.",
].join("\n");

if (ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate fail: ${ENTRY.length} chars (must be 1-600)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
