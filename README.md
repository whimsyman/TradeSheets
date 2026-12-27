# TradeSheets

[Open TradeSheets](https://sheets.justloofy.dev/) · [Day trading](https://sheets.justloofy.dev/#course/day-trading) · [Crypto](https://sheets.justloofy.dev/#course/crypto) · [Meme coins](https://sheets.justloofy.dev/#course/meme-coins)

TradeSheets has three beginner courses with 36 short, illustrated lessons. Each course has four modules and takes you from basic terms to a simulated trading decision. Allow about 2–3 minutes per lesson. Answer a quick question to mark a lesson complete. Each course ends with a six-question quiz, explanations and links to revisit the relevant lessons.

The searchable [cheat sheet library](https://sheets.justloofy.dev/#library) covers 183 trading concepts across 11 topics. Each sheet includes a visual guide, checks to make, a common mistake, further reading and 16 worked examples. The 2,928 scenarios use simulated data for education. They do not represent market quotes, backtests, forecasts or personalized advice.

## Plan a spot trade

Open the [crypto planner](https://sheets.justloofy.dev/#planner/crypto) or [meme coin planner](https://sheets.justloofy.dev/#planner/meme-coins). Select a sample setup, then enter a hypothetical buy price, a recent swing low and a buffer or a manual stop. Edit the two target prices, sale proportions and trading costs. The planner compares the net result of different exits, including a gap through the stop and total loss if a token cannot be sold.

Read the [24 entry and exit guides](https://sheets.justloofy.dev/#entries-exits) for examples of confirmation, invalidation and reasons to pass. These exercises model long spot trades only. The planner never connects to a wallet or places orders. Draft inputs remain in memory until you reset the setup or reload the page.

## Explore

- Use **Ctrl K**, **⌘ K** or **/** to search. Filter by market, topic and signal type.
- Open a sheet and use **←** and **→** to change scenarios. Select the example number to browse all 16 charts.
- Click a chart to enlarge it. Compare two scenarios side by side or replay the drawings.
- Save a sheet in your browser, copy a link to an individual example or print it with its table and explanation.
- Select **Continue course** to return to an unfinished lesson in the same browser.

## Run locally

The site uses native browser JavaScript and SVG drawings. No build, package install, accounts, market feeds or API keys are required. With Node.js 22.7+ installed, run the following from this directory.

```sh
node dev.mjs
```

Visit [the local preview](http://127.0.0.1:4173). Run `node --test` to check lessons, quiz scoring, progress recovery, planner calculations, chart geometry, the candlestick shapes drawn on the course pages, example uniqueness, tables, filters and search.

## Source map

| File | Responsibility |
| --- | --- |
| `patterns.js` | Candlestick patterns and chart formations |
| `technical.js` | Indicators, price action, trading styles and risk management |
| `crypto.js` | Liquidity, tokenomics, on-chain metrics and derivatives |
| `entries.js`, `exits.js` | Illustrated buy, sell and risk decisions |
| `planner.js`, `planner.css` | Planner controls, scenarios, checklists and explanations |
| `planner-model.js`, `planner-chart.js` | Spot trade arithmetic and annotated price illustrations |
| `library.js` | Catalog, search, ranking and unique SVG identifiers |
| `app.js` | Navigation, filters, sheet reader, comparison and bookmarks |
| `course-day.js`, `course-crypto.js`, `course-meme.js` | Lessons, questions, answer explanations and sources |
| `curriculum.js` | Course routes, progress and scoring |
| `courses.js`, `courses.css` | Course pages, interactive checks and quizzes |
| `plates.js` | Drawings on the course pages: candle shapes, the marked-up trade, order book, fee receipt and token checks |
| `index.html`, `style.css`, `icons.js` | Layout, responsive themes, print styles and icons |

Every study is deterministic. A URL such as [Bullish Engulfing, example 3](https://sheets.justloofy.dev/#sheet/bullish-engulfing/3) always opens the same scenario. References are attached to individual sheets. The chart data, tables and notes are generated locally from the same example inputs.

## Hosting

GitHub Pages serves the root of `main` at `sheets.justloofy.dev` over HTTPS. The `CNAME` file records the custom domain. Lesson progress, quiz answers, best scores, bookmarks and display preferences stay in this browser. Clearing site data removes them. The app uses no analytics or third-party runtime services.

[Newsreader](https://github.com/productiontype/Newsreader) and [Inter](https://rsms.me/inter/) are bundled under the SIL Open Font License. See the [Newsreader license](assets/Newsreader-LICENSE.txt) and [Inter license](assets/Inter-LICENSE.txt).
