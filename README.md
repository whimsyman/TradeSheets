# TradeSheets

[Open TradeSheets](https://sheets.justloofy.dev/) · [Day trading](https://sheets.justloofy.dev/#market/day-trading) · [Crypto](https://sheets.justloofy.dev/#market/crypto) · [Meme coins](https://sheets.justloofy.dev/#market/meme-coins)

TradeSheets is a searchable reference for 159 trading concepts across 10 topics. Each sheet includes a visual guide, checks to make, a common mistake, further reading and 16 worked examples. The 2,544 scenarios use simulated data for education. They do not represent market quotes, backtests, forecasts or personalized advice.

## Explore

- Use **Ctrl K**, **⌘ K** or **/** to search. Filter by market, topic and signal type.
- Open a sheet and use **←** and **→** to change scenarios. Select the example number to browse all 16 charts.
- Click a chart to enlarge it. Compare two scenarios side by side or replay the drawings.
- Save a sheet in your browser, copy a link to an individual example or print it with its table and explanation.
- [Practice](https://sheets.justloofy.dev/#practice) with 5, 10 or 20 questions, then retry missed concepts.

## Run locally

The site uses native browser JavaScript, SVG and Canvas. No build, package install, accounts, market feeds or API keys are required. With Node.js 22.7+ installed, run the following from this directory.

```sh
node dev.mjs
```

Visit [the local preview](http://127.0.0.1:4173). Run `node --test` to check the library, chart geometry, example uniqueness, table shapes, filters and search.

## Source map

| File | Responsibility |
| --- | --- |
| `patterns.js` | Candlestick patterns and chart formations |
| `technical.js` | Indicators, price action, trading styles and risk management |
| `crypto.js` | Liquidity, tokenomics, on-chain metrics and derivatives |
| `library.js` | Catalog, search, ranking and unique SVG identifiers |
| `app.js` | Navigation, filters, sheet reader, comparison and bookmarks |
| `practice.js` | Quiz sessions and answer review |
| `hero.js` | Procedural market illustration |
| `index.html`, `style.css`, `icons.js` | Layout, responsive themes, print styles and icons |

Every study is deterministic. A URL such as [Bullish Engulfing, example 3](https://sheets.justloofy.dev/#sheet/bullish-engulfing/3) always opens the same scenario. References are attached to individual sheets. The chart data, tables and notes are generated locally from the same example inputs.

## Hosting

GitHub Pages serves the root of `main` at `sheets.justloofy.dev` over HTTPS. The `CNAME` file records the custom domain. Browser storage holds only bookmarks and display preferences. The app uses no analytics or third-party runtime services.

[Inter](https://rsms.me/inter/) is bundled under the [SIL Open Font License](assets/Inter-LICENSE.txt).
