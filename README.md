# The World in One Day — Friday 27 November 2026

[![news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/roymaster46/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

One page, one day. This is a 1024×1024 front page for Friday 27
November 2026 holding **38 stories**: **3 large pictured heroes, 12
pictured mids, and 23 numbered one-line briefs**. Around them sits the
apparatus that makes a one-day paper work at small size: a BY THE
NUMBERS strip, a THE DAY IN UTC strip, a numbered world map (WHERE IT
HAPPENED), a DATE CHECK box, and a HOW SURE legend, with a honesty
badge and a source on every story.

## Heroes

1. **Kuwait — CLAIM.** A drone strike kills two Italian technicians.
   Italy and Kuwait blame Tehran; Iran denies any role. The two sides
   are shown side by side, and the claim is never stated as fact.
2. **Black Friday — FORECAST.** Online sales forecast at $12.9B
   (Adobe), 126M shoppers (NRF), and Amazon strikes in 20+ countries —
   the first big test of consumers since the tariffs.
3. **New Zealand final count — CONFIRMED.** A hung parliament at
   65/130: National 40, ACT 13, NZ First 12, one seat short of the 66
   needed. Opportunity's 7 seats make it kingmaker, and 484,865 special
   votes were counted.

## The middle of the page (4–15)

4. Gaza — drone strike kills 3 on Friday; Katz warns of an operation
   that could displace 1 million. 5. Jazan — 1 killed, Brent $96.19.
6. Thanksgiving storm — 900,000+ without power; Macy's parade moved to
   Saturday. 7. UK net migration 77,000, the lowest since 1997. 8.
   Bangkok — 9 hurt, 3 critical. 9. Depardieu in court. 10. Largest
   prisoner swap of the war (CLAIM, "coming soon"). 11. Mali — 349
   Russians killed. 12. Musk's SpaceX pledge: 2 shares for every US
   child. 13. Gukesh–Sindarov, Game 3 draw in 60 moves, 1.5–1.5.
14. Ebola — 12,021 cases, 5,904 deaths. 15. Trump calls GDP "fake"
   after the BEA revised Q3 to 4.3%.

## Honesty and the date check

Every story wears a badge: CONFIRMED (two or more outlets), OFFICIAL
(on the record), REPORTED (one outlet), CLAIM (one side's account),
FORECAST, or ONGOING. The DATE CHECK box lists what was left out on
purpose, with its date: the Macy's postponement was announced 25 Nov,
the US tariff plan was proposed 25 Nov, the Cairo tanker fire was
25 Nov, the Hormuz claim from the IRGC dates to 1/15 Nov, and the UNEP
report is from 21 Oct. Fresh numbers are used throughout: the storm
toll is the evening figure (900,000+ without power), New Zealand is
65/130 (not 67/131), and the chess Game 4 falls on Saturday 28 Nov,
not Friday.

## Build and run

`entry.png` is the finished page (1024×1024, RGB). `main.ts` runs on
Node 22+ with the standard library only: it validates the PNG —
signature, an IHDR of 1024×1024 8-bit RGB, the CRC-32 of every chunk,
and the IEND trailer — then copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), verifying the
copy by reading it back and comparing sha256.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

Reuters, AP, BBC, ONS, TOI, FIDE, Chess.com, State Dept, Guardian,
UNI, NWS / poweroutage.us, and others — named per story on the page.

## License

MIT — see [LICENSE](LICENSE).
