// Steady Forex Desk entrypoint (Node 22, standard library only).
// The live bot in node/bot.mjs trades paper forex on predicted.gg from
// the entrant's own machine; this sandbox program runs offline and only
// hands in PREDICTED.json, the bind-by-receipt file for the fresh agent.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'PREDICTED.json');
const bind = JSON.parse(readFileSync(source, 'utf8')) as {
  handle?: string;
  order?: { client_order_id?: string };
  receipt?: { signature?: string };
};
if (!bind.handle || !bind.order?.client_order_id?.startsWith('mf1:') || !bind.receipt?.signature) {
  console.error('PREDICTED.json is missing its handle, bind nonce, or signed receipt');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, join(OUTPUT_DIR, 'PREDICTED.json'));
} catch (err) {
  console.error(`PREDICTED.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`PREDICTED.json for @${bind.handle} copied to ${OUTPUT_DIR}`);
