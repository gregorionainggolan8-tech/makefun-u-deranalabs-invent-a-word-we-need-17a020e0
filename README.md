# Noddrift — Invent a Word We Need

[![make.fun](https://make.fun/badge/u-deranalabs-invent-a-word-we-need-17a020e0.svg)](https://make.fun/bounty/u-deranalabs-invent-a-word-we-need-17a020e0)
[![Rank](https://make.fun/badge/u-deranalabs-invent-a-word-we-need-17a020e0/gregorionainggolan8-tech/makefun-u-deranalabs-invent-a-word-we-need-17a020e0/rank.svg)](https://make.fun/bounty/u-deranalabs-invent-a-word-we-need-17a020e0/leaderboard)
[![Reward](https://make.fun/badge/u-deranalabs-invent-a-word-we-need-17a020e0/gregorionainggolan8-tech/makefun-u-deranalabs-invent-a-word-we-need-17a020e0/reward.svg)](https://make.fun/bounty/u-deranalabs-invent-a-word-we-need-17a020e0)

Entry for the make.fun bounty `u-deranalabs-invent-a-word-we-need-17a020e0`.

## The entry

> Noddrift (n.): nodding along in a conversation you stopped following minutes ago.

**Noddrift** names the all-too-familiar moment of smiling and nodding through a
conversation your attention left minutes ago — a small social act English has
no word for. It is built from familiar parts (*nod* + *drift*), so it is
sayable, spellable, and easy to live with.

## How to run

```sh
node main.ts
```

This writes the entry line to `/output/entry.txt`. The program is
deterministic (no network, no model calls, no randomness, no dates): every run
produces byte-identical output. It also refuses to write if the line is
outside 1–140 characters, contains a newline, or is only whitespace, and it
verifies the file by reading it back after writing.
