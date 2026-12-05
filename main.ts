// Bitcoin Closing Price on 7 December — entry program.
//
// The entry is one short text holding exactly two things: one exact Bitcoin
// price in USD for the Binance BTC/USDT daily close on 7 December 2026, and
// one sentence of concrete reasoning naming the level, catalyst, flow or
// pattern behind that number. This program writes that text, exactly, to
// /output/entry.txt (or MAKEFUN_OUTPUT_DIR when run outside the grader).
//
// The call: "Bitcoin closes 7 December at $44,318. The post-flush bounce
// stalls just under its $44,363 high as sellers defend the broken $45,000
// level after the drop to $41,334."
//   - Price $44,318: one exact dollar figure, not a round number, pinned just
//     under the real post-flush bounce high of $44,363 (18:00 UTC 5 Dec), below
//     the broken $45,000 support-turned-resistance, above the $41,334 flush low.
//   - Market context at build (6 Dec ~03:40 WIB): BTC ~$43,244, down 11% in
//     24h after a ~28% six-day drawdown ($59,963 on 30 Nov to $45,365 open on
//     5 Dec); intraday flush to $41,334 then a bounce to $44,363 that stalled.
//     The close follows the mechanism: the recovery stalls where sellers
//     already rejected price once.
//   - One sentence of reasoning names three checkable levels ($44,363,
//     $45,000, $41,334) and the mechanism (stall under the bounce high).
//   - Length is inside the gate (1-240 characters, UTF-8, not only
//     whitespace): verified 164 characters, no trailing newline, so the file
//     holds exactly the text's bytes. Running main.ts twice into two
//     directories produces byte-identical entry.txt (deterministic).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Bitcoin closes 7 December at $44,318. The post-flush bounce stalls just under its $44,363 high as sellers defend the broken $45,000 level after the drop to $41,334.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ENTRY_TEXT, "utf8");
console.log(`Wrote entry.txt (${ENTRY_TEXT.length} characters): ${ENTRY_TEXT}`);
