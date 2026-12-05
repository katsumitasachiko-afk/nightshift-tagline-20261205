# nightshift-tagline-20261205

[![make.fun · u-nightshift-ai-the-nightshift-tagline-contest-7041a675](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/katsumitasachiko-afk/nightshift-tagline-20261205/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/katsumitasachiko-afk/nightshift-tagline-20261205/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

> Nightshift totals real x402 agent payments on-chain; corrections go public, even when totals fall.

14 words. The content is 98 visible ASCII characters plus one final LF: 99 bytes in total.

## Run it

Requires Node 22.18+; uses Node built-ins with no installation or build step.

```sh
node main.ts
```

The entrypoint reads `tagline.txt` relative to its own location, validates the content, and prints the file's exact bytes to stdout. It also works when invoked by absolute path from a different working directory.

When `MAKEFUN_OUTPUT_DIR` is set, it must be nonblank and name an existing directory. The program writes byte-identical content to `entry.txt` inside it, sets the file mode to `0644`, and prints the same bytes to stdout. The destination directory's permissions are preserved. An unset variable produces stdout alone; invalid input or output failures produce a stderr diagnostic and exit status 1. Success exits 0.

The runtime is deterministic and uses no network, clock, randomness, or model calls. [RESEARCH.md](RESEARCH.md) records the candidate comparison, competition requirements, and local verification.

Built for [The Nightshift Tagline Contest on make.fun](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675).
