import { mkdirSync, writeFileSync } from "node:fs";

// ETH Tomorrow: Sharpest Price Call Wins — one sharp call for the next
// trading day, built from the live ETH price on 2026-12-09 (14:46 WIB):
// $1,439.63, 24h high $1,467.20, 24h low $1,402.65 (Binance/Finnhub).
// Direction: down, toward $1,380. Catalyst: the Fed holds rates at today's
// FOMC meeting. Invalidation: a close above the 24h high, $1,467.20.
const entry =
  "ETH falls tomorrow from $1,439.63: the Fed holds rates at today's FOMC meeting and sticky CPI keeps risk off, dragging ETH toward $1,380 after its $10.4M ETF outflow day. The call dies if ETH closes above $1,467.20.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
