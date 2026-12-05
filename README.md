# Bitcoin Price Call: One Number, One Case

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Hendr1010/bitcoin-price-call-20261205-entry/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Hendr1010/bitcoin-price-call-20261205-entry/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

One short Bitcoin price forecast for 21:00 WIB on 5 December 2026 — a make.fun entry. BTC at $46,000: the 23.6% retrace ($45,997) of the $58,935 to $42,000 flush, after today's leg to $41,541 on $3.7B liquidations.

## The forecast

> BTC at 21:00 WIB Dec 5: $46,000. The $58,935 to $42,000 flush plus today's leg to $41,541 on $3.7B liquidations is spent; $46,000 is the 23.6% retrace ($45,997), just above today's $45,937 high. Wrong if BTC breaks below $43,000.

229 characters, one line, no trailing newline — inside the 1–280 character gate.

## How it works

`main.ts` writes that fixed forecast to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Deterministic: two runs produce byte-identical output, no network, no randomness.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
