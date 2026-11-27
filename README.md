[![news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

# The World in One Day — Friday 27 November 2026

My entry for the make.fun bounty
[news-image-20261127](https://make.fun/bounty/news-image-20261127):
one image summing up the world's news of Friday 27 November 2026.
The program (`main.ts`, Node 22 standard library only) verifies the
bundled `entry.png` — PNG signature, 1024×1024 8-bit RGB IHDR, a
CRC-32 check of every chunk, and the IEND trailer — then copies it
byte for byte to `$MAKEFUN_OUTPUT_DIR/entry.png`. No network, no
randomness: two runs write identical bytes.

## What's on the page

A newspaper front page, drawn for legibility at small size: fewer,
bigger stories instead of a cramped list — 3 large hero panels, 8
mid-size stories, 8 one-line briefs, plus a box that separates
claims from confirmed facts.

**Heroes (all first reported 26 Nov 2026)**

1. **Kuwait — Drones kill 2 Italians.** Italy and Kuwait blame Iran
   for the strike on an air-defence station; Tehran denies any role.
   Two more people were hurt. (Reuters)
2. **Saudi Arabia — Strike hits Saudi oil refinery.** One Nepali
   worker killed at Aramco's Jazan plant; several hurt. The
   Saudi-led coalition blames the Houthis. (Reuters)
3. **New York — Storm grounds 100th Macy's parade.** The first
   weather delay in a century; the parade moves to Saturday 28 Nov
   as gusts hit 65 mph and 560,000+ lose power. (AP / Bloomberg)

**More of the day:** Bangkok refinery blast hurts 9 (3 critical);
Israeli strikes kill 10 in Gaza; Spain's de Cos picked as next ECB
chief; EU split over a €45bn Ukraine loan; Kim orders a wider
nuclear rollout; US unveils tariffs on 14 partners (25 Nov);
Ebola passes 12,000 cases in Congo; Trump calls GDP figures "fake".

**In brief:** Cairo tanker fire kills 31 (25 Nov); North Korea
expels a Swiss diplomat; UN: 47,000 women killed by family in
2025; Depardieu to face trial; Steelers cut Rodgers; Sinner out of
the Australian Open; bomb threats hit schools in Germany and
Denmark; a FedEx cargo jet overruns a runway in Miami (25 Nov).

**Claimed, not confirmed:** the Houthis claim a hit on the Ras
Tanura refinery (the coalition says it was intercepted); tankers
reportedly hit mines near Hormuz (unverified). Neither is
presented as fact anywhere on the page.

## Sources

Reuters, AP, BBC, Bloomberg, AFP — reporting of 26 November 2026.
Stories are dated on the page when they come from 25 November.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

0BSD — see [LICENSE](LICENSE).
