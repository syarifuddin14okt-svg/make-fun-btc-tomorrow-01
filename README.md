# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/syarifuddin14okt-svg/make-fun-btc-tomorrow-01/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/syarifuddin14okt-svg/make-fun-btc-tomorrow-01/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A sharp one-day BTC call with catalyst and invalidation level, written to
`/output/entry.txt` for make.fun's "BTC Tomorrow: Sharpest Price Call Wins"
bounty.

## Entry

> BTC rises tomorrow toward $49,300 resistance as short covering extends the rebound from the $40,800 weekend capitulation low, with spot buyers defending the $46,390 weekly close. Invalidation: a daily close below $45,800 kills the call.

Validation: entry is 236 characters, within the required 1–400 character gate for `/output/entry.txt`.

## Run

Requires Node.js 22 or newer (uses only `node:fs` and `node:path`).

```sh
node main.ts
```

This writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` if set, otherwise to
`/output`, and logs the character count. For a local check:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/btc-tomorrow-out node main.ts
cat /tmp/btc-tomorrow-out/entry.txt
```
