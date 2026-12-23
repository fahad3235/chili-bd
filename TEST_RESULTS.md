# Test results — chili-bd (run #718, 2026-12-23 09:00 Asia/Dhaka)

Real runs in this workspace, 2026-12-23:

- `node tests/run-tests.js` — **43/43 unit tests passed** (data shape/bilingual/sourced, kitchen heat incl. naga 0.4 g for 4 servings medium, dry-yield 15–25% band, field planner decimal→ha/yield/value, log validation incl. future-date rejection, totals, strict import, Bengali digits). First run was 40/42; the 2 failures were test-side (fact/type id namespaces overlap by design; 247.1 decimal = 0.99998 ha, so exact-kg assertions were wrong) and were fixed in the tests, not the app.
- `node tests/smoke.mjs` — **38/38 headless-Chromium smoke tests passed** at 1280px and 390px (title, 6 tabs, 8 fact cards, মরিচ visible, no horizontal overflow, 8 varieties, search, empty state, kitchen + field calculators, validation error, 6 quality cards, empty log, log persisted to localStorage, 32 quiz options, quiz score, বাংলা toggle, 0 page errors, 0 network requests).

No fabricated results; both commands exited 0.
