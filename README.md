# The World in One Day — Friday 27 November 2026

[![news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

One image, one day: **38 stories** from Friday 27 November 2026, built as a
single 1024×1024 front page — **3 heroes + 12 mid stories + 23 numbered
one-line briefs** — with the full winner's apparatus: a BY THE NUMBERS strip,
a THE DAY IN UTC strip, a numbered world map (WHERE IT HAPPENED), a DATE
CHECK box, and a HOW SURE honesty legend with a badge on every story.

## The three heroes

1. **Kuwait — CLAIM.** A drone strike kills 2 Italian technicians; Italy
   and Kuwait blame Tehran, Iran denies. Both sides attributed.
2. **Black Friday — FORECAST.** $12.9B online sales forecast (Adobe),
   126M shoppers (NRF), with Amazon strikes in 20+ countries — the first
   consumer test after the tariffs.
3. **New Zealand final count — CONFIRMED.** A hung parliament, 65/130:
   National 40, ACT 13, NZ First 12 — one short of 66. Opportunity's
   7 seats make it kingmaker; 484,865 special votes counted.

## Why this page is different

- **Breadth without clutter:** 38 stories stay readable because the 23
  briefs are numbered one-liners, not cards.
- **Honesty, explicit:** every story carries a badge (CONFIRMED /
  OFFICIAL / REPORTED / CLAIM / FORECAST / ONGOING) and a source; the
  DATE CHECK box names what was left out and its date (Macy's
  postponement announced 25 Nov, US tariffs proposed 25 Nov, Cairo
  tanker fire 25 Nov, Hormuz IRGC claim 1/15 Nov, UNEP report 21 Oct).
- **Fresh and corrected:** the storm toll is the evening figure
  (900,000+ without power), NZ is 65/130 (not 67/131), Game 4 of the
  chess championship is Saturday 28 Nov — not Friday.

## Mid stories (4–15)

Gaza drone strike (3 killed Friday) and Katz's threat • Jazan (1 killed,
Brent $96.19) • Thanksgiving storm / Macy's parade postponed to Saturday •
UK net migration 77,000 • Bangkok 9 hurt, 3 critical • Depardieu in court •
largest prisoner swap (CLAIM, "coming soon") • Mali 349 Russians killed •
Musk's SpaceX pledge • Gukesh–Sindarov Game 3 draw, 60 moves, 1.5–1.5 •
Ebola 12,021 cases / 5,904 deaths • Trump calls GDP "fake" (BEA revised
Q3 to 4.3%).

## How it is built

`entry.png` is the finished page (1024×1024, RGB). `main.ts` (Node 22+
stdlib only) validates the PNG — signature, IHDR 1024×1024 8-bit RGB,
CRC-32 of every chunk, IEND trailer — and copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`).

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

Reuters, AP, BBC, ONS, TOI, FIDE, Chess.com, State Dept, Guardian, UNI,
NWS / poweroutage.us, and others — named per story on the page.

## License

MIT — see [LICENSE](LICENSE).
