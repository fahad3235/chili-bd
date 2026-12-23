# Chili BD — মরিচ

Offline bilingual (English / বাংলা) guide to chilli (*morich*, *Capsicum* spp.) in Bangladesh: BBS production totals, the rabi/kharif split, Pabna's kharif cluster, Bogura dried chilli, Hathazari (Halda) sweet chilli, naga morich heat honesty, BARI Morich varieties, kitchen/field planners, a pantry log, and a quiz. No build step, no tracking, zero network requests — open `index.html` and it works.

**Live:** https://fahad3235.github.io/chili-bd/

MUSE Project Factory Ω run #718 (2026-12-23, 09:00 slot, Asia/Dhaka).

## Problem

Chilli numbers in Bangladesh are easy to misuse: a winter-only BBS figure gets quoted as the annual total, variety-release yields (BARI Morich-2 at 20–22 t/ha) get quoted as farm averages (national average ≈7.5 t/ha), and naga morich heat is published anywhere from 400,000 to 1,500,000 SHU. This app keeps dated, source-labelled figures apart, labels estimates as estimates, and turns them into kitchen, drying and field planners.

## Features

- **Guide** — 8 sourced fact cards (BBS 2024-25: ~241k acres / 728k tonnes; winter ≈70% and the 616,340 t winter-only 2025-26 figure; demand vs production; Pabna 32.6% of kharif; Bogura dried; Halda survey + GI push; naga SHU disagreement; release vs field yields), each with its source named.
- **Varieties** — 8 searchable/filterable cards: BARI Morich-1/-2/-3/-5, Bogura local, Hathazari/Halda, naga morich, Bindu & local green types; heat dots, yield band, favourites persisted. Where no variety-specific yield was verified, the general NCTB band is shown and labelled as such.
- **Planner** — kitchen heat planner (servings × mild/medium/hot × green/dried/powder/naga, grams + approx. pods), fresh→dried estimator (15–25% scenario band, Halda survey ≈25%), field planner (decimal → hectares, variety yield band, value at your price).
- **Quality** — 6 checks: firm pods, mould, stems/seeds, colour honesty, storage, hands/eyes (capsaicin sits in the placenta).
- **Pantry log** — buy/harvest/dry/sell/use entries with validation (no future dates), totals, JSON export/import with strict validation, typed-DELETE erase. Ships empty; data stays in your browser (localStorage).
- **Quiz** — 8 bilingual questions with explanations and a persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in বাংলা mode, responsive down to 390 px.

## Stack

Vanilla HTML/CSS/JavaScript. `js/core.js` holds data + pure calculators (also loadable in Node for tests); `js/app.js` renders the UI. No dependencies, no secrets, no network calls.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```sh
git clone https://github.com/fahad3235/chili-bd.git
cd chili-bd
# open index.html in a browser, or serve statically:
python3 -m http.server 8000
```

## Development

Edit `js/core.js` (data/calculators) or `js/app.js` (UI strings/rendering) and reload. Keep EN and বাংলা strings in step.

## Environment

None. No API keys, no `.env`, no backend.

## Testing

```sh
node tests/run-tests.js   # unit tests for calculators/validation/data shape
node tests/smoke.mjs      # headless-Chromium smoke at 1280px and 390px
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment

Static site: GitHub Pages from `main` branch root. Any static host works the same way.

## Limitations

- Figures are dated snapshots from the named sources, not live market prices; the Halda Tk 350–600/kg (Nov 2026) is a niche price, not a national average.
- Kitchen grams, drying recovery and field values are planning bands, not guarantees; variety, season and drying method move real results.
- Naga heat is shown as a disagreeing published range on purpose — no single SHU number is asserted.
- Log data is local to one browser; export JSON to move it.

## Status

PUBLISHED_AND_VERIFIED — see `TEST_RESULTS.md`.
