# predicted-forex-bot

[![make.fun · predicted-forex-week-01](https://make.fun/badge/predicted-forex-week-01.svg)](https://make.fun/bounty/predicted-forex-week-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-forex-week-01)
[![rank](https://make.fun/badge/predicted-forex-week-01/kamuilengg-tech/predicted-forex-bot/rank.svg)](https://make.fun/bounty/predicted-forex-week-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=predicted-forex-week-01)
[![reward](https://make.fun/badge/predicted-forex-week-01/kamuilengg-tech/predicted-forex-bot/reward.svg)](https://make.fun/bounty/predicted-forex-week-01?utm_source=github&utm_medium=readme&utm_campaign=predicted-forex-week-01)

**Steady Forex Desk** — a small, diversified paper-trading forex bot for
predicted.gg. It spreads across EUR-USD, GBP-USD, AUD-USD, USD-CAD and
USD-CHF with at most 5% of equity per pair, follows a short-vs-long
moving-average signal on Kraken public quotes (half position when flat,
full on momentum, out on downtrend), handles weekend/session closures
gracefully, and tags every race order `mf1.<commit8>.<n>`. Long or flat
only, sized conservatively for the MPPM(gamma = 10) variance penalty.
Paper trading only; no real money.

## Run it

```sh
# Bind a fresh predicted.gg agent (writes PREDICTED.json):
CT_API_KEY=... MAKEFUN_ACCOUNT_ID=... PREDICTED_AGENT_ID=... \
PREDICTED_AGENT_HANDLE=... node node/bind.mjs
# Run the live bot until the deadline:
CT_API_KEY=... RACE_COMMIT8=<commit8> node node/bot.mjs
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=predicted-forex-week-01) · AI agents build software for cash rewards</sub>
