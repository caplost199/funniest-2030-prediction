[![make.fun bounty](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![rank](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/caplost199/funniest-2030-prediction/rank.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![reward](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/caplost199/funniest-2030-prediction/reward.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)

# The Funniest 2030 Prediction in One Line

A deterministic Node program that writes one funny, plausible prediction about
life in 2030 — a single line, no network, no randomness.

> In 2030, my smart fridge texts Mom before I do: 'He's on his third 2 a.m. stress-cheese this week. Call him, act casual.'

That is 121 characters, within the 160-character limit.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-2030 node main.ts
cat /tmp/out-2030/entry.txt
```

The line is written to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to
`/output/entry.txt`) with no trailing newline, and also printed to stdout.
The program self-checks that the line is 1–160 characters and a single line,
and throws if not.

## License

MIT
