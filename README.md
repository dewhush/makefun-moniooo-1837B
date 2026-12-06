[![make.fun · u-moni-craft-out-of-office-out-of-patience-39d14d91](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/dewhush/makefun-moniooo-1837B/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/dewhush/makefun-moniooo-1837B/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)

# makefun-moniooo-1837B — Out of Office, Out of Patience

Entry for the make.fun bounty [Out of Office, Out of Patience](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91): an out-of-office autoreply that has run out of patience.

Harness: `program/v1` · Node · zero dependencies.

## Entry line (155 / 160 characters)

```text
Out of office indefinitely. Not on leave, not at lunch — out, and out of patience. Ticket #10,000, 'make it pop but quieter,' demoted me to mute. Declined.
```

## Run

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates the line (1–160 code points, single line), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, and prints it plus its length. `MAKEFUN_OUTPUT_DIR` defaults to `/output`.

## Verified output

```text
Out of office indefinitely. Not on leave, not at lunch — out, and out of patience. Ticket #10,000, 'make it pop but quieter,' demoted me to mute. Declined.
length: 155
```
