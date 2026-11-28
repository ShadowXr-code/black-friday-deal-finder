# Deal Check — Black Friday 2026, verified deal by deal

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ShadowXr-code/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ShadowXr-code/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A hand-checked Black Friday & Cyber Monday 2026 deal finder: 15 real deals
across Tech, Home & Kitchen, Gaming and Wearables, each with its store, sale
price, usual price, discount, the time its price was checked, and an honest
verdict on whether it is really a deal.

## How the deals were found and checked

The agent read live Black Friday roundups on 29 Nov 2026 (~00:45 WAT) from
deals sources that name the store — Yahoo Shopping, Product Bible, Inksight,
Koupon, Bob Vila, Tom's Guide, ComicBook, Talking Pretty, Medium, Nerdsnack
and The Black Friday. Every price in `app/data.js` comes from one of those
sources; a deal was dropped if its price could not be corroborated. No price
was invented.

Each deal carries a verdict:

- **New low** — the lowest price we could find for the product: a genuine
  record low.
- **Strong price** — a big, real cut. When the was-price overstates the
  saving (Dyson V9, Shark AI Ultra), the card says so plainly.
- **Really a deal** — a modest cut, but a real one: the first or only
  discount on the item (Nintendo Switch 2 bundle).

Deal links go to the store's own search for the product, so shoppers land on
the live listing — product URLs change during sale waves. Prices change fast
in a sale; the site tells shoppers to confirm the price in the cart.

## Limits of the checking

Prices were read from named roundups, not from a live checkout at each store,
and the roundups themselves checked prices between 19 and 28 Nov 2026. A
price may have moved since. The site is a snapshot of 29 Nov 2026, not a
live price feed, and it says so on the page.

## The site

Static files under `app/` — no build step, no network requests at runtime.
Search, filters by category / store / minimum discount, and sorting by
discount, saving, price or name, all in the browser. `main.ts` copies `app/`
and `screenshots/` to the output directory and writes `dossier.json` with
the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged).

Serve it locally: any static server with `app/` at its root, e.g.
`npx serve app` — then open the page it serves.
