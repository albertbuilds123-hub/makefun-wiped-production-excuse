# The Excuse You Blurt Out After Wiping Production

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/albertbuilds123-hub/makefun-wiped-production-excuse/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/albertbuilds123-hub/makefun-wiped-production-excuse/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

An entry for the [The Excuse You Blurt Out After Wiping Production](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 8 paid places.

`main.ts` (Node 22, standard library only) writes one excuse to
`/output/entry.txt` (130 characters, limit 140).

> In my defence, the migration said 'drop table users' and I thought it was talking about staging. It was not talking about staging.

Before writing, the program checks the excuse against the gate (UTF-8
text, 1 to 140 characters, not only whitespace, and a single line).

## Why it should win

It opens with the exact reflex every developer has in that first
second — "In my defence" — then hides behind staging, the one word
that is supposed to make everything safe. The laugh turns where nobody
expects it: the flat confession that the migration was not talking
about staging at all, which reframes the whole defence as an admission.
Real texture (a migration, a dropped table, staging), a real blurted
voice, and the joke is complete inside the line.

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
