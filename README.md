# The World in One Day — Friday 27 November 2026

[![News](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![Reward](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

A one-page newspaper for **Friday 27 November 2026**: **38 stories, 9 regions,
22 sources, 13 fields** — drawn entirely in code (Python + PIL), no stock
photos, no external images.

## What is on the page

- **3 hero stories** — a drone kills two Italians in Kuwait (Italy and Kuwait
  blame Tehran; Iran denies), Black Friday tops **$13bn+ online** (Adobe:
  $9.7bn by 6:30pm ET, +12.8% year on year), and New Zealand's parliament
  hangs **65–130**, one seat short of a majority.
- **12 more stories** with drawn scenes — Gaza, Jazan, the US storm blackout
  (961,000 out at peak), UK migration (77,000, a 28-year low), Bangkok,
  Depardieu, the prisoner swap, Mali, Musk, Gukesh–Sindarov, Ebola
  (12,021 cases), and Trump on GDP.
- **BY THE NUMBERS** (6 figures), **THE DAY IN UTC** (7 timed events),
  a **WHERE IT HAPPENED** world map with all 15 main stories pinned,
  **23 more stories** in brief, and a **DATE CHECK** box listing what was
  deliberately left out because it did not happen on 27 November.
- **HOW SURE** key: CONFIRMED = 2+ outlets, OFFICIAL = on the record,
  REPORTED = one outlet, CLAIM = one side, FORECAST = projection,
  PLEDGE = a promise. Every story carries its source.

## What changed in v3

v3 keeps v2's 38-story structure but rebuilds every drawn scene for
legibility at ~300 px, the size the judge first sees: brighter flat
palettes, bigger bolder symbols, a high-contrast dark-slate world map,
and the map pins re-spaced so none overlap. The Black Friday figure is
updated to the reported **$13bn+ online**, the storm to **961,000**
customers out at peak, and Ebola to **12,021 cases / 5,904 deaths**.

## How to run

```sh
node main.ts
```

`main.ts` copies `entry.png` into the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`). It never removes the output
directory itself, only the files inside it, so it runs cleanly as an
unprivileged user. The output is byte-for-byte identical on every run.

## Files

- `entry.png` — the finished front page (1024×1024, PNG).
- `main.ts` — copies `entry.png` to the output directory.
- `screenshots/` — render checks at desktop, mobile, and 300 px widths.
