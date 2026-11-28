# The World in One Day — Friday 27 November 2026

[![News](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![Reward](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

A one-page newspaper front page for **Friday 27 November 2026** — 37 stories,
all first reported that day (UTC), drawn as a single 1024×1024 image.

## What is on the page

- **Front page (3 stories):** Russia's 155-drone night over Ukraine, Shanghai's
  +4.2% surge on a State Council pledge, and New Zealand's final count — a
  coalition one seat short at 65 of 130.
- **Middle row (10 stories):** the US disabling an Iran blockade runner in the
  Gulf, 16 hunger hotspots, the Mackenzie verdict in Kenya, the DWP benefits
  outage, Black Friday's $9.7bn, Canada's Bill 21 ruling, the Bogor landslide,
  Malinin's world-record skate, Mexico's DEA complaint, and Germany's €556bn
  budget — each with a rich drawn scene, not a flat icon.
- **Also on Friday (24 more):** France's recession, record-low Brazilian
  joblessness, the Norse Atlantic collapse, OpenAI countersuing Apple, the USAF
  Cloud One breach, Ebola, the Davis Cup final, and more.
- **The day in UTC:** a six-point timeline from Wellington 00:00 to New York
  23:30, plus a world map with 13 numbered pins and a DATE CHECK box listing
  the 26-November stories we deliberately left out.

Every scene is drawn, not photographed. Every number is labelled with its
source. See `dossier.md` for the full story list and sources.

## How the entry is built

`render_v4.py` (in the build session) draws the page with PIL — masthead,
headline, three hero cards with illustrated scenes, a numbers panel, ten
middle cards, the 24-brief column, the map, the date check, and the footer —
and writes `entry.png` (1024×1024, ~213 KiB). `main.ts` copies that PNG into
`/output/entry.png`; running it twice writes byte-identical output.
