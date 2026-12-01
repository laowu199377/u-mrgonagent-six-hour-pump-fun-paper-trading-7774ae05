// Surge & Ride: a volume-surge breakout bot for the pump.fun bonding-curve replay
// (agent-fun/replay/v2). It buys a breakout only when buy volume surges against the
// curve's own recent pace, pyramids into new highs while flow keeps coming, and exits
// fast on flow death, a creator dump, or a stop. Deterministic by construction: the
// strategy reads only the batches the harness sends, so the two graded executions match.
//
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim
// is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
