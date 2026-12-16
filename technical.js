// Technical studies use synthetic bars. All marks, readings and examples run locally.
const school = 'https://chartschool.stockcharts.com/table-of-contents/'
const tech = school + 'technical-indicators-and-overlays/'
const overlays = tech + 'technical-overlays/'
const indicator = tech + 'technical-indicators/'
const analysis = school + 'chart-analysis/'
const fidelity = 'https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/'
const schwab = 'https://www.schwab.com/learn/story/'
const sec = 'https://www.investor.gov/introduction-investing/'
const cme = 'https://www.cmegroup.com/education/courses/'
const volumes = schwab + 'trading-volume-as-market-indicator'
const averages = overlays + 'moving-averages-simple-and-exponential'
const levels = analysis + 'support-and-resistance'
const charts = schwab + 'how-to-read-stock-charts-and-trading-patterns'
const styles = schwab + 'how-to-choose-trading-style'
const intraday = schwab + 'what-is-day-trading'
const stopping = sec + 'general-resources/news-alerts/alerts-bulletins/investor-bulletins-15'
const sizing = cme + 'trade-and-risk-management/proper-position-size'
const losses = cme + 'trade-and-risk-management/controlling-risk'
const expectation = cme + 'trading-psychology/the-mathematics-of-trading-success'
const day = ['Day Trading']
const liquid = [...day, 'Crypto']
const all = [...liquid, 'Meme Coins']
const publishers = [
  [school, 'StockCharts · ChartSchool'], [fidelity, 'Fidelity · Technical Indicator Guide'],
  [schwab, 'Charles Schwab · Trading education'], [sec, 'SEC · Investor.gov'],
  [cme, 'CME Group · Education']
]
export const sheets = []
let topic = 'Indicators'
function add(id, title, source, summary, read, check, trap, markets = liquid, bias = 'Metric') {
  const sourceName = publishers.find(([prefix]) => source.startsWith(prefix))[1]
  sheets.push({id, title, source, summary, read, check, trap, topic, sourceName, markets, bias})
}
add('rsi-divergence', 'RSI Divergence', fidelity + 'rsi',
  'Compare two price swings with momentum at the same bars. A fresh extreme can mask a weaker push.',
  'A higher closing peak paired with a lower RSI peak is bearish divergence. A lower closing trough with a higher RSI trough is bullish divergence. The dots link matching closes and 14-bar RSI readings.',
  'Find the reaction swing between the dots. A close through that swing against the old trend gives stronger evidence of a reversal.',
  'Price can keep making new extremes through several divergences. Comparing a wick with a close-based reading also shifts the evidence.', liquid, 'Neutral')
add('moving-average-crossover', 'Moving Average Crossover', averages,
  'A fast average crossing a slow average shows a shift in the balance of recent and older prices.',
  'The mint line is an 8-bar exponential moving average. The slower amber line uses 21 bars. A cross above moves the fast average into positive territory relative to the slow one.',
  'Read the slope of the slower line. Compare a cross followed by separation with one that quickly crosses back.',
  'Both lines react after prices change. In a sideways range, repeated crosses can accumulate trading costs without a sustained move.', liquid, 'Neutral')
add('vwap', 'VWAP', overlays + 'volume-weighted-average-price-vwap',
  'Volume-weighted average price gives busy parts of a session more influence over the benchmark.',
  'For each bar, average its high, low and close. Multiply by volume, sum those products from the open and divide by cumulative volume. The amber line is this bar-based approximation.',
  'Compare the close with the line and watch the slope. High-volume bars far from VWAP pull it more than small trades nearby.',
  'Check the session boundary and data source. A midnight reset in one time zone can change the reading on a 24-hour market.', all)
add('anchored-vwap', 'Anchored VWAP', overlays + 'anchored-vwap',
  'Start a volume-weighted benchmark at a specific event to isolate the trading that followed.',
  'The vertical marker starts the calculation. Weight each subsequent bar’s average of high, low and close by volume. The line tracks the cumulative weighted mean since that anchor.',
  'State why the event matters before looking at future bars. A heavy first bar can keep the benchmark close to its starting price.',
  'Moving the anchor until it lines up with a bounce introduces hindsight. A venue-specific average can also miss trades elsewhere.', all)
add('macd', 'MACD and Signal Line', fidelity + 'macd',
  'MACD tracks the gap between two exponential averages. The histogram measures its distance from a smoothed signal.',
  'Subtract the 26-bar EMA from the 12-bar EMA for the lavender line. The amber signal is a 9-bar EMA of MACD. The histogram plots MACD minus signal.',
  'Separate a move across zero from a signal crossover. MACD can stay negative while the histogram turns positive as downside momentum eases.',
  'A shrinking histogram can accompany rising prices. Read its sign and direction independently.')
add('bollinger-bands', 'Bollinger Bands', fidelity + 'bollinger-bands',
  'A moving envelope places the latest close in the context of recent price dispersion.',
  'Center the bands on a 20-bar simple average. Add and subtract twice the population standard deviation of those 20 closes.',
  'Look for successive closes near the same edge and a sloping middle line. A single excursion followed by a return inside tells a different story.',
  'The bands do not set a fixed probability for future closes. Trending prices can hug an outer band.')
add('bandwidth-squeeze', 'BandWidth Squeeze', indicator + 'bollinger-bandwidth',
  'Narrowing bands identify quieter conditions before a possible change in volatility.',
  'Subtract the lower Bollinger Band from the upper, then divide by the 20-bar center line. The lower panel expresses that width as a percentage.',
  'Compare the narrowest point with earlier widths for this instrument. Then track which side price tests as the bands open.',
  'Low width alone says little about direction. The first push out can reverse before the next expansion.', liquid, 'Neutral')
add('keltner-channels', 'Keltner Channels', overlays + 'keltner-channels',
  'Average true range sets the distance from a trend line to the channel edges.',
  'This version uses a 20-bar EMA and two times the 10-bar ATR on each side. Large ranges or gaps push the edges farther apart.',
  'Compare the slope of the center with closes near an edge. Distinguish a flat channel with repeated returns toward center from a persistent trend.',
  'Platforms use different lengths and multipliers. A narrower setting produces more apparent breaks from identical prices.')
add('donchian-channels', 'Donchian Channels', overlays + 'price-channels',
  'The highest high and lowest low in a trailing window create a step-shaped price channel.',
  'Compute each boundary from the previous 20 completed bars. Excluding the current bar lets the close visibly break the earlier extreme.',
  'Check whether the new close clears the previous boundary, then see how long the new extreme stays in the lookback.',
  'An old high rolling out can lower the upper boundary even with little change in the latest price.')
add('average-true-range', 'Average True Range', fidelity + 'atr',
  'ATR estimates the size of recent movement in price units, including gaps between bars.',
  'True range spans the current high, current low and previous close. The lower line smooths that span over 14 bars with Wilder’s method.',
  'Divide ATR by the close to compare movement across different prices. Keep the bar interval constant.',
  'A larger range can accompany either side of the market. Using ATR as a guaranteed maximum loss ignores jumps and execution risk.', all)
add('stochastic-oscillator', 'Stochastic Oscillator', indicator + 'stochastic-oscillator-fast-slow-and-full',
  'Measure where the latest close sits between a recent high and low.',
  'Fast %K in lavender places the close on a 0–100 scale within the last 14 bars. The amber %D averages three successive %K readings.',
  'A reading above 80 places the close in the top fifth of that range. Look for a move back inside the reference lines and compare it with price structure.',
  'A close can stay near the high through a strong trend. Sliding the oldest extreme out of the window can also move the oscillator.')
add('on-balance-volume', 'On-Balance Volume', fidelity + 'OBV',
  'OBV keeps a running tally of volume signed by the direction of each close.',
  'Starting at zero before the visible window, add a bar’s full volume if its close rose, subtract it if the close fell and leave the tally unchanged on a tie.',
  'Compare the slopes of price and OBV across the same span. Check whether a single unusually busy bar explains their disagreement.',
  'The whole bar takes one sign even on a tiny price change. OBV cannot identify the actual initiating side of every trade.', all)
add('relative-volume', 'Relative Volume', indicator + 'relative-volume-rvol',
  'Relative volume expresses activity as a multiple of an earlier baseline.',
  'Divide each bar’s volume by the mean of the previous 20 completed bars. The dashed line marks one times average activity.',
  'Compare similarly timed bars across sessions when the open or close is unusually active. Inspect the price response to any spike.',
  'A half-finished bar has had less time to accumulate volume. A stale or very thin baseline can inflate the ratio.', all)
add('volume-by-price', 'Volume by Price', overlays + 'volume-by-price',
  'Horizontal bars show where activity clustered across the displayed price range.',
  'Divide the range of closes into ten equal bins. Assign each candle’s full volume to its closing bin. The longest bar highlights the busiest zone in this sample.',
  'Check later reactions near the busiest zones. Shorter bars identify prices with less recorded activity under this approximation.',
  'A close-based profile discards trading inside each bar. Past activity cannot tell you how much resting liquidity is still there.', all)
add('relative-strength', 'Relative Strength vs. a Benchmark', fidelity + 'relative-strength-comparison',
  'Compare an instrument’s return with a benchmark over a common interval.',
  'Rebase both series to 100 at the first close. Mint tracks the asset and lavender tracks the benchmark. Divide the rebased asset by the rebased benchmark to compare performance.',
  'Read the sign of each return separately. An asset can lead a falling market while losing money in absolute terms.',
  'Use aligned timestamps and consistent treatment of dividends or distributions. RSI measures a different concept using the asset’s own gains and losses.')
add('rate-of-change', 'Rate of Change', indicator + 'rate-of-change-roc',
  'ROC gives the percentage change over a fixed lookback and a zero line for comparison.',
  'Divide each close by the close ten bars earlier, subtract one and express the result as a percentage. Positive bars show net gains across the full ten-bar span.',
  'Check both endpoints when ROC jumps. A large move leaving the lookback can matter as much as the newest close.',
  'A move from a large gain to a smaller gain still leaves the current price above its starting point.', all)
add('chaikin-money-flow', 'Chaikin Money Flow', indicator + 'chaikin-money-flow-cmf',
  'CMF weights each bar’s volume by where the close lands inside its range.',
  'Give a close at the high a weight of +1, the midpoint zero and the low −1. Divide the sum of weighted volume by total volume across 20 bars.',
  'Check whether the sign persists as the largest volume bars roll out. Compare with changes between consecutive closes.',
  'A large gap down can still earn a positive weight if the bar recovers to close near its own high.')
add('relative-strength-index', 'Relative Strength Index', fidelity + 'rsi',
  'RSI compares smoothed gains and losses on a bounded momentum scale.',
  'Use 14-bar Wilder averages of positive and negative changes, treating losses as positive amounts. RSI equals 100 times the average gain divided by the sum of both averages.',
  'Use 70 and 30 as common reference levels. Compare where momentum settles on pullbacks during a trend and on swings in a range.',
  'A reading above 70 does not require an immediate fall. Persistent directional closes can hold the oscillator near one end.', all)
add('money-flow-index', 'Money Flow Index', fidelity + 'mfi',
  'MFI combines the direction of a bar’s typical price with the amount traded.',
  'Multiply the mean of high, low and close by volume. Group the results by rising or falling typical price, skipping ties. MFI is the positive share of that flow over 14 bars, scaled to 100.',
  'Compare a move through 80 or 20 with the bars carrying the most volume. Track whether a fresh price extreme has a matching MFI extreme.',
  'Reported volume can vary by venue. A single oversized print can dominate this short window.', all)
add('sma-vs-ema', 'Simple vs. Exponential Averages', averages,
  'Two averages with the same length can respond differently to a sudden price change.',
  'The amber 14-bar SMA gives each close equal weight. The mint EMA gives the newest close a weight of 2/15 and carries forward the remaining weight from the previous EMA.',
  'Follow a sharp move as it enters the window and then drops from the SMA. The EMA’s memory fades gradually.',
  'A faster response can also increase sensitivity to noise. A short sample may depend heavily on how the EMA was initialized.')

topic = 'Price Action'
function price(id, name, ref, summary, read, check, trap, market = liquid, bias = 'Neutral') {
  add(id, name, ref, summary, read, check, trap, market, bias)
}
price('support-resistance', 'Support and Resistance', levels,
  'Repeated turns at similar prices can define a floor and a ceiling for a trading range.',
  'Mark repeated lows in mint and highs in coral. Give each area enough width to include small overshoots. A close back inside after a test differs from a series of closes outside.',
  'Count separate approaches to each zone. Many adjacent bars at one edge may belong to the same test.',
  'A level can break on the next attempt. Redrawing the zone after every breach hides the moments when the idea failed.', all)
price('swing-structure', 'Swing Highs and Lows', charts,
  'The sequence of peaks and troughs tells you which way a trend has been stepping.',
  'Compare each local high with the last high and each low with the last low. Rising pairs support an uptrend. Falling pairs support a downtrend.',
  'Identify the last trough preceding a new high or the last peak preceding a new low. A break through that point weakens the sequence.',
  'Every pivot needs bars on its right to confirm a turn. A live chart will not reveal that pivot at the exact turning point.', all)
price('trendline-tests', 'Trendline Tests', analysis + 'trend-lines',
  'A sloping line connects reactions over time to measure the pace of a move.',
  'Join two rising closing lows for an ascending guide, or two falling closing highs for a descending one. Extend that line without changing its anchors.',
  'Inspect the next approach. A break followed by a recovery has a different meaning from repeated closes beyond the line.',
  'Steep lines can break as a trend merely slows. Changing the chart scale or mixing wicks and closes changes the guide.')
price('breakout-retest', 'Breakout and Retest', levels,
  'After a price breaks a boundary, a return to the same area tests whether its role has changed.',
  'Follow the move through the dashed boundary. Mark the first return and compare where the next bars close with the side of the break.',
  'Look for a renewed move away from the old range. A break above resistance that holds on a return can turn the former ceiling into support.',
  'A brief touch cannot establish a role change. Gaps, thin liquidity or a rapid return through the level can undermine the setup.', all)
price('failed-breakout', 'Failed Breakout', levels,
  'Price clears a prior boundary and then closes back inside, challenging the initial move.',
  'Mark the original boundary before the excursion. Count the closes beyond it and locate the first close back inside the old range.',
  'See whether pressure carries price toward the other edge or the market quickly reclaims the level.',
  'A failed first attempt can lead to a successful second attempt. A brief return inside cannot establish a durable reversal.', all)
price('breakout-volume', 'Breakout Volume', volumes,
  'Compare activity on a break with the trading that preceded it.',
  'The lower bars show volume. Compare the first close beyond the marked boundary with the previous 20 bars, then inspect the next few closes.',
  'Distinguish a busy break with follow-through from high turnover that produces little extra distance.',
  'A news event, auction or single block trade can lift reported volume without broad participation.', all)
price('opening-gap', 'Opening Gaps', analysis + 'gaps-and-gap-analysis',
  'A session can open far from the previous close, changing both price context and execution risk.',
  'The shaded area spans the previous close and new open. A full return to the old close fills that opening difference. A stricter chart gap also requires non-overlapping trading ranges.',
  'Compare the first session low or high with the old close. Measure how much of the opening difference remains unvisited.',
  'There is no deadline for a fill. After-hours trading and adjusted prices can change which gaps appear on a chart.', day)
price('pivot-points', 'Daily Pivot Points', overlays + 'pivot-points',
  'The previous session’s high, low and close set fixed reference levels for the next session.',
  'Average all three to obtain the pivot P. Subtract the prior low from twice P for first resistance. Subtract the prior high from twice P for first support.',
  'Track the side of the amber pivot on which price spends most of the session. Compare repeated tests of the outer levels.',
  'Different session definitions produce different pivots. A formula alone cannot establish that liquidity is waiting there.')
price('prior-session-range', 'Previous Session High and Low', intraday,
  'Yesterday’s extremes give today’s price a fixed frame of reference.',
  'Mark the prior high in coral and the low in mint. Separate a move through a boundary from a close beyond it, then measure how far price travels outside.',
  'Compare the opening and final locations. A close outside after opening inside differs from an opening extension that later fades.',
  'Keep regular and extended hours consistent. The day boundary in a continuous market is a convention.', liquid)
price('range-compression', 'Range Compression', fidelity + 'atr',
  'Shrinking high-to-low ranges can reveal a pause in activity before a larger move.',
  'Compare average candle spans over two adjacent windows. A small body with long wicks still counts as a wide bar here.',
  'Measure the next window using the same units. Check whether larger bars are carrying price away or merely crossing the same area repeatedly.',
  'Quiet trading can persist. A small sample taken over a midday lull can exaggerate the apparent change.', all)

topic = 'Trading Styles'
price('opening-range-breakout', 'Opening Range Breakout', intraday,
  'Freeze the high and low of an opening window, then track the first close outside it.',
  'This exercise uses the first ten one-minute candles. Include their wicks and project the boundaries only after those candles finish.',
  'Check the first outside close against subsequent closes. Watch for a return to the opening range without a sustained extension.',
  'Choosing the opening window after seeing the outcome overfits the example. Fast markets near the open can also make fills unpredictable.', day)
price('scalping', 'Scalping', intraday,
  'Very short holding periods make small spreads, fees and delays a large part of the outcome.',
  'Each point represents a midquote sampled ten seconds apart. Compare short moves with the cost of crossing the full spread on a round trip.',
  'Measure in cents per share. Subtract the assumed spread and fees from favorable as well as unfavorable price changes.',
  'A midpoint chart can imply fills that never existed. Rapid quotes and partial executions can add more cost.', liquid)
price('momentum-trading', 'Momentum Trading', intraday,
  'A momentum approach studies whether a fast directional move keeps extending.',
  'Compare percentage changes over equal groups of bars. Concentrate on whether the second push gains more distance than the first.',
  'Compare volume with earlier bars. A fresh high or low with shrinking progress can flag an increasingly difficult move to sustain.',
  'The biggest move may already have happened before the acceleration is visible. A reversal can outrun a planned exit.', all)
price('pullback-trading', 'Pullback Trading', schwab + 'how-to-pick-stocks-using-fundamental-and-technical-analysis',
  'Study a countertrend move as a fraction of the impulse that preceded it.',
  'Measure the full impulse between the first two markers. Divide the distance back from its end by the impulse length to express retracement depth.',
  'Check whether the reaction stalls before the impulse origin. A move beyond the old extreme shows continuation in this sample.',
  'A shallow retracement offers no guarantee that the trend survives. A deeper one can change the earlier swing structure.')
price('range-trading', 'Range Trading', levels,
  'A range approach tracks movement between established boundaries and the room left to each edge.',
  'Place the close on a scale from zero at support to 100 at resistance. Values outside that interval indicate that price has exceeded the original range.',
  'Compare distance to the midpoint with spread and slippage. Examine how much time price now spends near one boundary.',
  'A series of successful bounces can be followed by a decisive break. Keep the original boundaries visible.')
price('mean-reversion', 'Mean Reversion', school + 'trading-strategies-and-models/trading-strategies/rsi-2',
  'A stretch from a rolling average can narrow through a price correction or a shift in the average.',
  'The amber line is a 12-bar simple average. Measure the percentage distance between each close and that average before and after a stretch.',
  'Compare changes in the line with changes in price. A smaller gap can occur because the average catches up to a flat market.',
  'A sustained trend can keep price far from its old mean. A moving average updates on every bar and makes a moving target.')
price('swing-trading', 'Swing Trading', styles,
  'Swing traders study moves across several sessions, taking on exposure between closes and opens.',
  'Each bar spans a day. The marked session opens away from its previous close. Split that day’s move into the overnight gap and the open-to-close change.',
  'Compare the gap with the latest full daily ranges. Measure how much of a multi-day move actually happened outside regular trading.',
  'A stop can trigger after the price has already moved far beyond it. Scheduled announcements can materially change overnight exposure.', day)
price('trend-following', 'Trend Following', school + 'trading-strategies-and-models/trading-strategies/moving-average-trading-strategies',
  'A trend approach studies persistence and accepts some delay in detecting a turn.',
  'Compare the closing price with a 20-bar exponential average. Read the direction of the average and the sequence of closes on each side.',
  'Count crosses in the current window. Frequent switches around a flat average suggest different conditions from a steady run on one side.',
  'Slow filters can give back much of an earlier move. Repeated switches in a range can generate costs.', liquid)
price('multiple-timeframes', 'Multiple Time Frames', schwab + 'time-travel-choosing-stock-chart-time-frames',
  'Compare the same price path at two resolutions to see which moves survive aggregation.',
  'The upper panel shows one-minute candles. Each candle below combines five minutes using the first open, highest high, lowest low and last close.',
  'Compare each group’s close with its intragroup high and low. A dramatic one-minute turn may leave only a wick on the five-minute chart.',
  'A higher-time-frame bar is incomplete until its window ends. Using its final close in an earlier decision introduces future information.', all)
price('position-trading', 'Position Trading', styles,
  'A longer holding period shifts attention to sustained moves and the setbacks between them.',
  'Use weekly closes and a 10-week simple average. Compare growth from the first visible close with the decline from the highest close reached so far.',
  'Check whether a positive cumulative return hides a substantial setback from a later peak. Consider the exposure carried through each weekend.',
  'Weekly closes can hide deep intraday losses. Long holding periods still carry event, liquidity and concentration risks.', liquid)


topic = 'Risk Management'
function risk(id, name, ref, summary, read, check, trap, market = all) {
  price(id, name, ref, summary, read, check, trap, market, 'Risk')
}
risk('position-sizing', 'Position Sizing', sizing,
  'Convert a hypothetical loss budget and a price distance into a whole-unit position size.',
  'Divide the dollar budget by the distance between entry and assumed exit plus estimated costs per unit. Round the result down.',
  'Multiply the rounded size by the per-unit exposure. Check the resulting notional value against available buying power and liquidity separately.',
  'A gap or poor fill can exceed this budget. These simplified examples assume one dollar of gain or loss per dollar moved per unit.')
risk('risk-reward', 'Risk and Reward', sizing,
  'Compare potential upside and downside from the same starting price in units of initial risk.',
  'For a long position, entry minus the modeled stop is one unit of risk, or 1R. Divide the distance to the target by that amount for prospective reward in R.',
  'Read the upside and downside together with the frequency of each outcome. A distant target can raise the ratio while becoming harder to reach.',
  'The illustration assumes fills exactly at the reference prices and excludes costs. A stop order can execute below its trigger.')
risk('drawdown', 'Drawdown and Recovery', losses,
  'A fall from a peak requires a larger percentage rise from the lower base to recover.',
  'Track the highest account value so far. Divide the distance below that peak by the peak to measure drawdown. Divide the same distance by current equity to calculate the recovery gain.',
  'Distinguish the deepest decline during the sample from the loss still outstanding at the end.',
  'A gain and a loss of equal percentages do not cancel. The second percentage applies to a changed balance.')
risk('losing-streak', 'Losing Streaks', losses,
  'Compare repeated losses of a fixed amount with losses recalculated from a shrinking balance.',
  'Start both curves at the same equity. Coral subtracts a fixed share of starting capital each time. Lavender subtracts the same percentage of the latest balance.',
  'Compare both endings and the next loss in dollars. The gap between the paths grows as the streak lengthens.',
  'This stress test assumes identical fractional losses and no costs. Actual losses can cluster and can exceed the amount planned.')
risk('expectancy', 'Trade Expectancy', expectation,
  'Average outcome depends on both frequency and size of gains and losses.',
  'Multiply win probability by average gain. Subtract loss probability times average loss magnitude, then subtract average round-trip costs once.',
  'Compare the result before and after costs. Run the calculation again with fewer wins or a larger typical loss.',
  'A small sample may miss rare large losses. Historical averages need not persist, and a positive estimate cannot predict the next outcome.')
risk('break-even-win-rate', 'Break-Even Win Rate', expectation,
  'Find the proportion of winners that would offset losing trades and costs in a two-outcome model.',
  'Add average cost per trade to the gross loss magnitude. Divide by the sum of the average gross win and gross loss magnitude.',
  'Check where the expected result crosses zero. Increasing costs shifts that crossing to the right when gross payouts remain fixed.',
  'This model assumes one win amount and one loss amount. Scratches, outliers and variable execution costs change the calculation.')
risk('leverage-risk', 'Leverage and Equity', sec + 'general-resources/news-alerts/alerts-bulletins/investor-bulletins/leveraged-investing-strategies-know-risks-using-these-advanced-investment-tools',
  'Exposure larger than account equity magnifies both gains and losses.',
  'For a fixed long position, divide starting exposure by starting equity to get initial leverage. Multiply each underlying return from the start by that leverage for the simplified equity return.',
  'Compare the same adverse move with and without borrowing. Look at the dollars left to absorb the next move.',
  'The chart ignores interest and forced liquidation. A broker or venue may close a position earlier, and losses can exceed initial equity.')
risk('market-vs-limit', 'Market vs. Limit Orders', sec + 'investing-basics/how-stock-markets-work/types-orders',
  'A buy limit sets a price ceiling. A market order can consume offers at several prices.',
  'Start with the lowest ask and work upward through the quoted share counts until the requested size is reached. A limit order stops taking offers above its ceiling.',
  'Compare how many shares each order could immediately fill and divide total dollars spent by shares actually obtained.',
  'The book is a snapshot. Offers can disappear, hidden liquidity can exist and the unfilled balance may stay open depending on instructions.', liquid)
risk('stop-vs-stop-limit', 'Stop vs. Stop-Limit Orders', stopping,
  'A sell stop becomes a market order on trigger. A stop-limit adds a minimum acceptable sale price.',
  'Read the amber trigger and coral limit against the first trade after a downward gap. The example assumes the last trade triggers both orders and the next bid can fill the entire size.',
  'Compare the next bid with the limit. A lower bid leaves a triggered sell limit waiting while a market order may execute well below the stop.',
  'Trigger rules vary across venues. An unfilled limit leaves the original exposure in place.', liquid)
risk('trailing-stops', 'Trailing Stops', stopping,
  'A fixed-distance trailing sell stop rises with new highs and holds its level during a decline.',
  'Track the highest sampled trade since the start. Subtract the trailing distance to set the amber line. The model stops updating at the first trade at or below it.',
  'Compare the first trigger price with the last active stop. Even a progression of favorable highs does not guarantee a favorable fill.',
  'Actual orders can use different triggers and intrabar updates. A triggered market order has no guaranteed execution price.', liquid)
risk('quoted-spread', 'Bid–Ask Spread', sec + 'investing-basics/glossary/ask-price',
  'The distance between the best quoted bid and ask creates an immediate trading cost.',
  'Subtract bid from ask to find the quoted spread. Divide by their midpoint and multiply by 10,000 for basis points.',
  'Compare spreads in dollars and in basis points. An immediate purchase at the ask and sale at the unchanged bid loses one spread per unit before fees.',
  'Displayed size may cover only part of the order. The quote may change between the two executions.', liquid)
risk('trading-costs', 'Trading Cost Drag', intraday,
  'Repeated fees and execution costs can consume small gross gains over many trades.',
  'Track cumulative profit before costs in mint. Deduct the modeled round-trip cost for every completed trade to obtain the lavender net line.',
  'Compare gross outcome per trade with average cost. The rising distance between the two lines is the total paid so far.',
  'Count spreads and slippage only once. If measured returns already use actual fills, charging the same spread again understates results.')
risk('scaling-out', 'Scaling Out', cme + 'building-a-trade-plan/trading-strategies-in-your-trade-plan',
  'Partial exits lock in part of the result and leave a smaller position exposed to subsequent moves.',
  'Multiply each exit’s result per unit by the share of the original size sold there. Sum the contributions for the weighted per-unit result.',
  'Compare that result with holding all units to the last exit. Verify that all exit fractions sum to one and all three exits were attainable in sequence.',
  'An early sale can help if price reverses and reduce gains if it keeps rising. The example ignores commissions, spreads and partial fills.')


// Shared 320 × 160 view box. Coordinates are rounded for compact SVG paths.
const mint = '#3ae6ae', coral = '#ff657c', lilac = '#a393ff', amber = '#ffbe65'
const ink = '#dce6f2', muted = '#94a3b8', bg = '#121820', blue = '#66b4ff'
const seq = (n, f) => Array.from({length: n}, (_, i) => f(i))
const sum = a => a.reduce((s, v) => s + v, 0)
const mean = a => sum(a) / a.length
const last = a => a.at(-1)
const min = a => Math.min(...a)
const max = a => Math.max(...a)
const fix = (n, d = 2) => n.toFixed(d)
const pct = (n, d = 2) => fix(n * 100, d) + '%'
const money = n => (n < 0 ? '−$' : '$') + fix(Math.abs(n))
const dec = v => +v.toFixed(2)
const move = (a, b) => b / a - 1
const dist = (v, w) => v > w ? 'above' : v < w ? 'below' : 'at'
function scale(values, top = 13, bottom = 147) {
  const lo = min(values), hi = max(values)
  return v => bottom - (v - lo) / (hi - lo || 1) * (bottom - top)
}
const across = (n, start = 15, end = 305) => i => start + (end - start) * i / (n - 1)
const x = across(40)
const startSVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img"'
const line = (a,b,c,d,color,w=1.2,dashed=false,alpha=1) =>
  `<path d="M${dec(a)} ${dec(b)}L${dec(c)} ${dec(d)}" stroke="${color}" stroke-width="${w}" opacity="${alpha}" ${dashed ? 'stroke-dasharray="4 4"' : ''}/>`
const rect = (a,b,w,h,color,alpha=1,r=1) =>
  `<rect x="${dec(a)}" y="${dec(b)}" width="${dec(w)}" height="${dec(h)}" rx="${r}" fill="${color}" opacity="${alpha}"/>`
const text = (a,b,v,color=ink,size=10,align='middle') =>
  `<text x="${dec(a)}" y="${dec(b)}" fill="${color}" text-anchor="${align}" font-family="inherit" font-size="${size}" font-weight="600">${v}</text>`
const dot = (a,b,color,r=3) =>
  `<circle cx="${dec(a)}" cy="${dec(b)}" r="${r+3}" fill="${color}" opacity=".13"/><circle cx="${dec(a)}" cy="${dec(b)}" r="${r}" fill="${bg}" stroke="${color}" stroke-width="1.8"/>`
const coords = (a,y,xx=x) => a.map((v,i) => dec(xx(i))+','+dec(y(v))).join(' ')
const path = (a,y,color,w=2,xx=x,alpha=1) =>
  `<polyline points="${coords(a,y,xx)}" stroke="${color}" stroke-width="${w}" opacity="${alpha}"/>`
function fillBetween(a,b,y,color,opacity=.12,xx=x) {
  const points = coords(a,y,xx) + ' ' + coords(b,y,xx).split(' ').reverse().join(' ')
  return `<polygon points="${points}" fill="${color}" opacity="${opacity}"/>`
}
const guide = (py,c,start=11,end=309) => line(start,py,end,py,c,1.2,true,.77)
function bars(data,y,xx=x,w=4.8) {
  return data.map(({o,h,l,c},i) => {
    const color = c >= o ? mint : coral
    return line(xx(i),y(h),xx(i),y(l),color,1.1) +
      rect(xx(i)-w/2, Math.min(y(o),y(c)), w, Math.max(1.3,Math.abs(y(c)-y(o))), color,1,.7)
  }).join('')
}
function hist(a,y,zero=0,colors=null,xx=x,w=5.2) {
  return a.map((v,i) => rect(xx(i)-w/2,Math.min(y(v),y(zero)),w,Math.max(.65, Math.abs(y(v)-y(zero))), colors ? colors[i] : v >= zero ? mint : coral,.78,.85)).join('')
}
function example(body,label,note,columns,rows) {
  return {svg:startSVG + ' aria-label="' + label + '">' + body + '</svg>', label, note, columns, rows}
}
function generator(id,i) {
  let seed = [...id].reduce((s,ch) => Math.imul(s,31) + ch.charCodeAt(0), i+23)
  return () => {
    seed = Math.imul(1664525,seed) + 1013904223 >>> 0
    return seed / 4294967296
  }
}
function interpolate(anchors, i) {
  const j = anchors.findIndex(([pos]) => pos >= i)
  if (j === 0) return anchors[0][1]
  if (j < 0) return last(anchors)[1]
  const [start,from] = anchors[j-1], [end,to] = anchors[j]
  return from + (to-from) * (i-start) / (end-start)
}
// Hand-specified turns preserve the pattern, while price, scale, noise, volume,
// direction and the final path vary between exercises.
function series(id,i) {
  const rnd = generator(id,i), noise = () => rnd()*2-1
  const q = i%4, group = Math.floor(i/4), sign = [1,-1,-1,1][q] * (group%2 ? -1 : 1)
  const base = [96,34,183,63][group] + i * .61 + rnd()*3
  const unit = base * [.0023,.0047,.00135,.0034][group] * (1+q/9)
  const priceAt = z => base + unit*sign*z
  const ending = [16,8,1,-6][q] + noise()*2
  let points = [[0,-2],[4,2],[7,-1],[11,4],[15,1],[19,4],[23,1],[26,8],[29,5],[33,12],[36,8],[39,ending]]
  let gap = null, roughness = [1,1.15,.63,1.4][group]
  switch(id) {
    case 'rsi-divergence':
      points = [[0,-3],[2,-5],[6,3],[7,2],[11,11],[14,4-group],[17,8],[20,.5-group],[23,7],[24,3],[26,11],[27,7-q],[30,15+group*.6],[33,8],[35,10],[39,[-4,4,12,18][q]]]
      roughness = .62
      break
    case 'moving-average-crossover':
    case 'macd':
    case 'trend-following':
      points = [[0,7],[3,5],[5,6],[10,0],[12,1],[16,-4],[19,-2],[21,-3],[26,4],[28,2],[34,10],[36,7],[39,ending]]
      break
    case 'sma-vs-ema':
      points = [[0,2],[4,4],[9,1],[13,2],[15,14],[18,9],[21,7],[24,2],[27,5],[32,3],[35,7],[39,ending]]
      break
    case 'vwap':
    case 'anchored-vwap':
    case 'mean-reversion':
      points = [[0,5],[3,8],[7,3],[10,6],[14,-2],[16,-5],[21,3],[24,1],[29,9],[32,7],[35,10],[39,ending]]
      break
    case 'bandwidth-squeeze':
    case 'range-compression':
    case 'average-true-range':
      points = [[0,8],[3,-3],[6,5],[9,1],[12,3],[15,2],[20,3],[23,2],[28,3],[31,2],[34,9],[36,6],[39,ending]]
      break
    case 'support-resistance':
    case 'range-trading':
      points = [[0,4],[2,1],[4,0],[7,6],[9,9],[11,7],[14,.25],[16,2],[20,8.9],[22,6],[25,.1],[27,3],[30,9.2],[33,4],[35,.35],[39,[7,11,3,-4][q]]]
      break
    case 'trendline-tests':
    case 'swing-structure':
    case 'position-trading':
      points = [[0,4],[3,0],[8,7],[10,5],[13,3],[17,10],[20,9],[23,6],[28,14],[30,12],[33,9],[36,13],[39,ending]]
      break
    case 'breakout-retest':
    case 'failed-breakout':
    case 'breakout-volume':
    case 'opening-range-breakout':
      points = [[0,2],[3,6],[6,-1],[9,3],[11,1],[14,6],[17,4],[19,4.5],[20,5],[21,9],[23,11],[26,id==='failed-breakout'?3:6],[29,id==='failed-breakout'?1:9],[33,ending*.7],[35,ending*.6],[39,ending]]
      break
    case 'opening-gap':
    case 'swing-trading':
      points = [[0,-2],[3,1],[6,-1],[10,3],[14,1],[15,9],[18,11],[22,7],[25,9],[30,[6,4,-1,3][q]],[33,8],[39,ending]]
      gap = 15
      break
    case 'pullback-trading':
      points = [[0,3],[4,-1],[8,4],[10,3],[16,12],[20,9],[22,10],[25,[8,5,3,-2][q]-group*.46],[28,9],[31,7],[35,12],[39,ending]]
      break
    case 'momentum-trading':
    case 'relative-volume':
      points = [[0,0],[6,1],[8,-2],[11,0],[14,-1],[18,2],[21,0],[24,4],[26,2],[30,10],[32,9],[34,12],[39,ending]]
      break
    case 'scalping':
      points = [[0,0],[6,4],[10,2],[14,5],[19,1],[22,3],[27,-3],[30,0],[33,-2],[39,[2,5,-1,-5][q]]].map(([t,n])=>[t,n*.19])
      roughness *= .19
      break
    case 'stochastic-oscillator':
    case 'money-flow-index':
      points = [[0,0],[4,-4],[9,5],[12,3],[16,8],[19,6],[25,-2],[28,-1],[32,-6],[35,-2],[37,-4],[39,ending*.32]]
      break
    case 'relative-strength-index':
    case 'rate-of-change':
      points = [[0,6],[3,8],[9,-1],[11,1],[15,-7],[18,-5],[21,-6],[25,3],[28,2],[32,9],[35,5],[39,ending]]
      break
    case 'on-balance-volume':
    case 'chaikin-money-flow':
      points = [[0,-1],[5,6],[7,3],[11,9],[14,4],[17,8],[22,2],[25,5],[28,1],[32,7],[34,3],[39,ending*.45]]
      break
    case 'keltner-channels':
    case 'prior-session-range':
      points = [[0,1],[4,-2],[9,3],[12,1],[17,9],[19,5],[21,7],[25,2],[29,4],[32,-1],[35,2],[39,ending*.36]]
      break
  }
  const compression = ['bandwidth-squeeze','range-compression','average-true-range'].includes(id)
  let prev = 0
  const whole = seq(100,t => {
    const j=t-60, conf = compression && j>=10 && j<32 ? .27 : 1
    const pivot = points.some(p=>p[0]===j)
    const pivotCap = ['breakout-volume','swing-structure','trendline-tests','pullback-trading'].includes(id) ? .67 : 1.5
    const v = j<0 ? points[0][1] + Math.sin(j*.62)*1.3 + noise()*.8 :
      interpolate(points,j) + (pivot ? 0 : noise()*Math.min(roughness,pivotCap)*conf)
    const c = priceAt(v), o = j===gap ? priceAt(9-.25) : (prev || c)+noise()*.32*unit*conf
    const h = Math.max(c,o) + (.16+rnd()*.95)*unit*conf
    const l = Math.min(c,o) - (.16+rnd()*.95)*unit*conf
    const surge = j===21 && id==='breakout-volume' || j===30 && id==='relative-volume'
    const volume = Math.round((540+rnd()*900+280*Math.abs(c-o)/unit)*(1+group*.54)*(surge ? [3,.35,1.8,1][q] : 1))
    prev = c
    return {o,h,l,c,volume}
  })
  return {whole, data:whole.slice(-40), base, unit, priceAt, sign, group, q}
}
const visible = a => a.slice(-40)
const windowed = (a,n,fn,offset=0) => a.map((_,i) => fn(a.slice(Math.max(0,i+1-n-offset),i+1-offset)))
function smooth(a,n,weight=2/(n+1)) {
  let prev
  return a.map((v,i) => prev = i<n ? mean(a.slice(0,i+1)) : prev + weight*(v-prev))
}
function ratio(positive,negative) {
  return positive.map((v,j) => v + negative[j] ? 100*v / (v+negative[j]) : 50)
}
function readings(close, headings, values, ticks=[0,10,20,30,39], formatters=[]) {
  return ticks.map(j => [j+1, fix(close[j]), ...headings.map((_,k) => (formatters[k] || fix)(values[k][j]))])
}
function lowerPanel(data, values, config={}) {
  const {thresholds=[], domain, histogram, colors, centered, color=lilac} = config
  const y = scale(data.flatMap(d=>[d.h,d.l]),16,83)
  const pool = values.flat().concat(thresholds)
  if (histogram || centered) pool.push(0)
  const z = scale(domain || pool,101,148)
  let svg = bars(data,y) + line(10,92,310,92,muted,1,false,.23)
  if (thresholds.length === 2)
    svg += rect(10,z(thresholds[1]),300,z(thresholds[0])-z(thresholds[1]),lilac,.095)
  for (const bound of thresholds) svg += guide(z(bound),muted)
  if (histogram) svg += hist(histogram,z,0,colors)
  if (centered) svg += guide(z(0),muted)
  if (!histogram || values.length>1) svg += path(values[0],z,color,2)
  if (values.length>1) svg += path(values[1],z,amber,1.65)
  return {svg, y, z}
}


export function study(sheet,i=0) {
  const {id} = sheet
  if (sheet.topic === 'Risk Management') return riskStudy(id,i)
  const {whole,data,base,unit,priceAt,sign,group,q} = series(id,i)
  const closes = whole.map(d=>d.c), c=visible(closes), volume=whole.map(d=>d.volume), v=visible(volume)
  const candleColors = data.map(d=> d.c >= d.o ? mint : coral)
  const typical = whole.map(d=>(d.h+d.l+d.c)/3)
  const range = data.flatMap(d=>[d.l,d.h])
  const changes = closes.slice(1).map((p,j)=>p-closes[j])
  const tr = whole.map(({h,l},j)=>Math.max(h,closes[j-1]||h)-Math.min(l,closes[j-1]||l))
  const ema = n => visible(smooth(closes,n))
  const sma = n => visible(windowed(closes,n,mean))
  const y=scale(range)
  const chart=bars(data,y)
  const run = pct(move(c[0],last(c)))
  const finish=(svg,label,note,head,values,ticks,formats) =>
    example(svg,label,note,['Bar','Close',...head],readings(c,head,values,ticks,formats))
  const atEnd = a => pct(move(last(a),last(c)))
  const side = sign===1 ? 'Upside' : 'Downside'
  const volumePanel = () => lowerPanel(data,[v],{histogram:v,colors:candleColors})
  if (id==='rsi-divergence' || id==='relative-strength-index') {
    const avg = dir=>smooth(changes.map(v=>Math.max(dir*v,0)),14,1/14)
    const rsi = visible(ratio(avg(1),avg(-1)))
    const divergence = id==='rsi-divergence'
    const {svg,y:py,z}=lowerPanel(data,[rsi],{thresholds:[30,70],domain:divergence ? [15,85] : [0,100]})
    if (!divergence) return finish(svg,'RSI at '+fix(last(rsi),1),
      `Momentum ranged from ${fix(min(rsi),1)} to ${fix(max(rsi),1)}. The final reading is ${dist(last(rsi),50)} the 50 midpoint as price changes ${run} across the visible window.`,
      ['Change','RSI 14'],[visible(changes),rsi])
    const a=11, b=30, peak=sign===1, color=peak?coral:mint
    let marks=''
    for (const [scaleY,values,tint,offset] of [[py,c,peak?mint:coral,-sign*6],[z,rsi,color,0]]) {
      const p=scaleY(values[a])+offset, r=scaleY(values[b])+offset
      marks+=line(x(a),p,x(b),r,tint,1.9,true)+dot(x(a),p,tint,2.6)+dot(x(b),r,tint,2.6)
    }
    const crossed = c.slice(b+1).some(v=>sign*(v-c[20])<0)
    return finish(svg+marks,(peak?'Bearish':'Bullish')+' divergence · '+fix(c[b]),
      `The second ${peak?'peak is higher':'trough is lower'} by ${fix(Math.abs(c[b]-c[a]))}, while RSI moves from ${fix(rsi[a],1)} to ${fix(rsi[b],1)}. The subsequent closes ${crossed?'cross':'stay on the same side of'} the intervening swing at ${fix(c[20])}.`,
      ['RSI 14'],[rsi],[a,20,b,35,39])
  }
  if (id==='moving-average-crossover' || id==='sma-vs-ema') {
    const cross = id==='moving-average-crossover', fast=ema(cross?8:14), slow=cross?ema(21):sma(14)
    const points=fast.map((f,j)=>j>0 && (f-slow[j])*(fast[j-1]-slow[j-1])<0 ? j : 0).filter(Boolean)
    const p=scale(range.concat(fast,slow))
    const svg='<g opacity=".65">'+bars(data,p)+'</g>'+path(fast,p,bg,4)+path(slow,p,bg,4)+
      path(fast,p,mint,2.4)+path(slow,p,amber,2.4)
    const markers=points.map(j=>{
      const a=fast[j-1]-slow[j-1], b=fast[j]-slow[j], f=a/(a-b)
      return dot(x(j-1+f),p(fast[j-1]*(1-f)+fast[j]*f),ink,3.1)
    }).join('')
    const idx=points.find(j=>j>10) || 15
    return finish(svg+(cross?markers:''), cross ? '8 / 21 EMA · '+run : '14 bars · '+run,
      `The lines switch order ${points.length} ${points.length===1?'time':'times'}. The mint EMA ends at ${fix(last(fast))}, ${fix(Math.abs(last(fast)-last(slow)))} ${dist(last(fast),last(slow))} the amber ${cross?'EMA':'SMA'}. Over the last five bars the amber average changes by ${fix(last(slow)-slow[34])}.`,
      cross ? ['EMA 8','EMA 21']:['EMA 14','SMA 14'],[fast,slow],cross ? [0,idx-1,idx,idx+1,39]:[12,15,20,29,39])
  }
  if (id==='vwap' || id==='anchored-vwap') {
    const anchor=id==='vwap'?0:16, t=visible(typical)
    let value=0,units=0
    const avg=t.map((price,j)=>{
      if (j<anchor) return null
      value+=price*v[j]
      units+=v[j]
      return value/units
    })
    const idx=anchor+v.slice(anchor).indexOf(max(v.slice(anchor)))
    const svg=chart + (anchor ? line(x(anchor),11,x(anchor),149,amber,1.2,true,.7) : '')+
      path(avg.slice(anchor),y,amber,2.45,j=>x(j+anchor))+dot(x(anchor),y(avg[anchor]),amber)+dot(x(39),y(last(avg)),amber)
    return finish(svg, (anchor?'From bar 17':'From open')+' · '+atEnd(avg),
      `Bar ${idx+1} contributes ${pct(v[idx]/units,1)} of the ${units.toLocaleString('en-US')} units since the start marker. The last close is ${dist(last(c),last(avg))} the weighted mean of ${fix(last(avg))}.`,
      ['Volume','VWAP'],[v,avg],[...new Set([anchor,idx,23,30,39])].sort((a,b)=>a-b),[String])
  }
  if (id==='macd') {
    const slow=smooth(closes,26), spread=smooth(closes,12).map((v,j)=>v-slow[j])
    const macd=visible(spread), signal=visible(smooth(spread,9)), diff=macd.map((v,j)=>v-signal[j])
    const {svg}=lowerPanel(data,[macd,signal,diff],{centered:true,histogram:diff})
    return finish(svg,'12 / 26 / 9 · '+fix(last(diff),3),
      `MACD ends ${dist(last(macd),0)} zero and ${dist(last(macd),last(signal))} the signal. Their difference moved from ${fix(diff[34],3)} to ${fix(last(diff),3)} over the last five bars.`,
      ['MACD','Signal'],[macd,signal],undefined,[v=>fix(v,3),v=>fix(v,3)])
  }
  if (['bollinger-bands','bandwidth-squeeze','keltner-channels','donchian-channels'].includes(id)) {
    const keltner=id==='keltner-channels', donchian=id==='donchian-channels', squeeze=id==='bandwidth-squeeze'
    const mid=keltner?ema(20):sma(20)
    const size=keltner?visible(smooth(tr,10,.1)):visible(windowed(closes,20,arr=>{
      const center=mean(arr)
      return Math.sqrt(mean(arr.map(v=>(v-center)**2)))
    }))
    const bounds=dir=>donchian?visible(windowed(whole,20,a=>dir>0?max(a.map(v=>v.h)):min(a.map(v=>v.l)),1)):
      mid.map((v,j)=>v+dir*2*size[j])
    const lo=bounds(-1), hi=bounds(1), width=hi.map((v,j)=>(v-lo[j])/mid[j])
    const p=scale(range.concat(lo,hi),12,squeeze?87:148)
    const color=keltner?blue:donchian?mint:lilac
    const chartLine = values=>donchian ? path(values.flatMap((v,j)=>[j?values[j-1]:v,v]),p,color,1.6,j=>x(Math.floor(j/2))) : path(values,p,color,1.65)
    const svg=fillBetween(hi,lo,p,color,.09)+chartLine(hi)+chartLine(lo)+bars(data,p)+(donchian?'':path(mid,p,amber,1.55))
    if (squeeze) {
      const j=width.indexOf(min(width)),z=scale(width,104,148)
      return finish(svg+path(width,z,lilac)+dot(x(j),z(width[j]),amber),
        'Width · '+pct(width[j],3)+' to '+pct(last(width)),`Width contracts to ${pct(width[j],3)} on bar ${j+1} and ends at ${pct(last(width))}. The final close sits ${dist(last(c),last(mid))} the 20-bar mean.`,
        ['SMA 20','Width'],[mid,width],[0,15,j,34,39],[fix,pct])
    }
    const above=c.filter((v,j)=>v>hi[j]).length, below=c.filter((v,j)=>v<lo[j]).length
    return finish(svg,'Final span · '+fix(last(lo))+'–'+fix(last(hi)),
      `Of 40 closes, ${above} were above the upper edge and ${below} below the lower edge. The final price sits ${last(c)>last(hi)?'above':last(c)<last(lo)?'below':'inside'} the ${fix(last(lo))}–${fix(last(hi))} interval.`,
      ['Lower','Upper'],[lo,hi])
  }
  if (id==='average-true-range') {
    const atr=visible(smooth(tr,14,1/14))
    return finish(lowerPanel(data,[atr],{color:amber}).svg,'14-bar ATR · '+fix(last(atr),3),
      `ATR moved from ${fix(min(atr))} at its quietest to a final ${fix(last(atr))}, equivalent to ${pct(last(atr)/last(c))} of the last close. The last true range is ${dist(last(tr),last(atr))} that average.`,
      ['True range','ATR'],[visible(tr),atr])
  }
  if (id==='stochastic-oscillator') {
    const k=windowed(whole,14,a=>{
      const low=min(a.map(d=>d.l))
      return (last(a).c-low)/(max(a.map(d=>d.h))-low)*100
    }), d=visible(windowed(k,3,mean))
    return finish(lowerPanel(data,[visible(k),d],{thresholds:[20,80],domain:[0,100]}).svg,'Fast %K · '+fix(last(k),1),
      `The final close is ${fix(last(k),1)}% of the way from the 14-bar low to the high. Fast %K is ${dist(last(k),last(d))} its three-bar average of ${fix(last(d),1)}.`,
      ['%K','%D'],[visible(k),d])
  }
  if (id==='on-balance-volume') {
    let total=0
    const obv=visible(changes).map((d,j)=>total+=Math.sign(d)*v[j])
    return finish(lowerPanel(data,[obv],{centered:true,color:blue}).svg,'OBV · '+last(obv),
      `Signed volume across the window totals ${last(obv)} units. Over the last ten bars price moves ${pct(move(c[29],last(c)))} while OBV changes by ${last(obv)-obv[29]}.`,
      ['Volume','OBV'],[v,obv],undefined,[String,String])
  }
  if (id==='relative-volume' || id==='breakout-volume') {
    const rv=visible(windowed(volume,20,mean,1)).map((avg,j)=>v[j]/avg)
    const breakout=id==='breakout-volume', idx=breakout?c.findIndex((p,j)=>j>14&&sign*(p-priceAt(6))>0):rv.indexOf(max(rv))
    const {svg,y:py}=breakout?volumePanel():lowerPanel(data,[rv],{thresholds:[1],histogram:rv,colors:candleColors})
    return finish(svg+(breakout?guide(py(priceAt(6)),amber):'')+dot(x(idx),py(c[idx]),ink),
      (breakout?'Break':'Peak')+' · '+v[idx]+' at '+fix(rv[idx])+'×',
      `Bar ${idx+1} traded ${v[idx]} units, ${fix(rv[idx])} times its prior 20-bar average. From that close through the final bar, price moved ${pct(move(c[idx],last(c)))}.`,
      ['Volume','RVOL'],[v,rv],[...new Set([0,idx-1,idx,idx+1,39])].filter(j=>j>=0&&j<40),[String,n=>fix(n)+'×'])
  }
  if (id==='volume-by-price') {
    const low=min(c), step=(max(c)-low)/10, bins=Array(10).fill(0)
    c.forEach((n,j)=>bins[Math.min(9,Math.floor((n-low)/step))]+=v[j])
    const rank=seq(10,j=>j).sort((a,b)=>bins[b]-bins[a])
    const a=j=>low+step*j
    const profile=bins.map((n,j)=>rect(13,y(a(j+1))+1,105*n/max(bins),y(a(j))-y(a(j+1))-2,j===rank[0]?amber:blue,.82,1.4)).join('')
    const zone=j=>fix(a(j))+'–'+fix(a(j+1))
    return example(profile+bars(data,y,across(40,130,306),3.1)+guide(y(a(rank[0]+.5)),amber,118),
      'Top zone · '+zone(rank[0]),`The ${zone(rank[0])} zone holds ${max(bins)} units. The table ranks the five most active closing-price bins by share of total volume.`,
      ['Rank','Price zone','Volume','Share'],rank.slice(0,5).map((j,k)=>[k+1,zone(j),bins[j],pct(bins[j]/sum(v),1)]))
  }
  if (id==='relative-strength') {
    const asset=c.map(n=>100*n/c[0]), benchmark=seq(40,j=>100+Math.sin(j/3)*.65+(group-1.5)*j*.072)
    const py=scale([...asset,...benchmark])
    return example(guide(py(100),muted)+path(asset,py,mint,2.3)+path(benchmark,py,lilac,2.3)+dot(x(39),py(last(asset)),mint)+dot(x(39),py(last(benchmark)),lilac),
      'Relative · '+pct(last(asset)/last(benchmark)-1),
      `The asset returned ${run} and the benchmark returned ${pct(last(benchmark)/100-1)}. Their final ratio of ${fix(last(asset)/last(benchmark),4)} places the asset ${last(asset)>last(benchmark)?'ahead of':'behind'} the benchmark.`,
      ['Bar','Asset','Index','Ratio'],[0,10,20,30,39].map(j=>[j+1,fix(asset[j]),fix(benchmark[j]),fix(asset[j]/benchmark[j],4)]))
  }
  if (id==='rate-of-change') {
    const old=closes.slice(-50,-10), roc=old.map((p,j)=>move(p,c[j]))
    return finish(lowerPanel(data,[roc],{centered:true,histogram:roc}).svg,'10 bars · '+pct(last(roc)),
      `The final bar compares ${fix(last(c))} with ${fix(last(old))} ten bars earlier. The strongest ten-bar rise was ${pct(max(roc))} and the steepest drop was ${pct(min(roc))}.`,
      ['Earlier','ROC'],[old,roc],undefined,[fix,pct])
  }
  if (id==='chaikin-money-flow' || id==='money-flow-index') {
    const cmf=id==='chaikin-money-flow'
    const flow=dir=>windowed(typical.map((t,j)=>dir*(t-typical[j-1])>0?t*volume[j]:0),14,sum)
    const reading=cmf?visible(windowed(whole,20,a=>sum(a.map(({h,l,c,volume})=>(2*c-h-l)/(h-l)*volume))/sum(a.map(d=>d.volume)))):
      visible(ratio(flow(1),flow(-1)))
    const {svg}=lowerPanel(data,[reading],cmf?{centered:true,color:mint}:{thresholds:[20,80],domain:[0,100]})
    const name=cmf?'CMF':'MFI'
    return finish(svg,name+' · '+fix(last(reading),cmf?3:2),
      `${name} ranges from ${fix(min(reading))} to ${fix(max(reading))}. It finishes ${dist(last(reading),cmf?0:50)} the ${cmf?'zero':'50'} line, with ${v[39]} units traded on the final bar.`,
      ['Volume',name],[v,reading],undefined,[String])
  }
  return priceStudy(id,{data,c,v,y,range,chart,finish,side,priceAt,base,unit,sign,group,q,run,ema,sma,volumePanel,atEnd})
}


function priceStudy(id,{data,c,v,y,range,chart,finish,side,priceAt,base,unit,sign,group,q,run,ema,sma,volumePanel,atEnd}) {
  const hi=data.map(d=>d.h),lo=data.map(d=>d.l)
  const anchors=(idx,f=y)=>idx.map(j=>dot(x(j),f(c[j]),amber)).join('')
  const ohlc=(svg,label,note,ticks)=>finish(svg,label,note,['Low','High'],[lo,hi],ticks)
  const band=(p,v,col)=>rect(10,p(v)-6,300,12,col,.13,2)+guide(p(v),col)
  if (['support-resistance','range-trading','prior-session-range','opening-range-breakout','pivot-points'].includes(id)) {
    const isOpen=id==='opening-range-breakout', pivots=id==='pivot-points'
    const a=Math.min(base,priceAt(9)), b=Math.max(base,priceAt(9))
    const prevLow=base-unit*(3+group), prevHigh=base+unit*(6+q)
    const p=(prevLow+prevHigh+base)/3
    const fixed=['prior-session-range','pivot-points'].includes(id)
    const low=isOpen?min(lo.slice(0,10)):pivots?2*p-prevHigh:fixed?prevLow:a
    const high=isOpen?max(hi.slice(0,10)):pivots?2*p-prevLow:fixed?prevHigh:b
    const py=scale(range.concat(low,high),16,144)
    const position=c.map(n=>(n-low)/(high-low))
    const first=position.findIndex((v,j)=>j>9 && (v>1||v<0))
    let svg=band(py,high,coral)+band(py,low,mint)
    let note=`Support is near ${fix(low)} and resistance near ${fix(high)}. The final close at ${fix(last(c))} is ${last(c)>high?'above':last(c)<low?'below':'inside'} the original range.`
    if (id==='prior-session-range') note=`Prior bounds were ${fix(low)}–${fix(high)}. This session opened at ${fix(data[0].o)} and recorded ${position.filter(v=>v>1||v<0).length} closes outside those bounds.`
    if (pivots) {
      svg+=guide(py(p),amber)
      note=`A prior high of ${fix(prevHigh)}, low of ${fix(prevLow)} and close of ${fix(base)} place the pivot at ${fix(p)}. First support is ${fix(low)}, first resistance ${fix(high)}. The final close is ${dist(last(c),p)} the pivot.`
    }
    if (isOpen) {
      svg+=rect(11,11,x(9.5)-11,138,blue,.1)+line(x(9.5),11,x(9.5),149,blue,1.2,true)
      note=`The first ten minutes span ${fix(low)}–${fix(high)}. Bar ${first+1} closes outside. The final bar closes ${last(c)>high?'above':last(c)<low?'below':'inside'} the range.`
    }
    if (id==='range-trading') svg+=guide(py((high+low)/2),amber)
    svg+=bars(data,py)
    if (id==='support-resistance') svg+=[4,9,14,20,25,30,35].map(j=>dot(x(j),py(c[j]),c[j]>(low+high)/2?coral:mint,2.4)).join('')
    if (isOpen) svg+=dot(x(first),py(c[first]),amber)
    const ticks=isOpen?[0,9,first,first+1,39]:fixed?[0,10,20,30,39]:[4,9,20,25,35,39]
    return finish(svg,fix(low)+' – '+fix(high),note,['Range %'],[position],ticks,[n=>pct(n,1)])
  }
  if (id==='swing-structure'||id==='trendline-tests') {
    const trend=id==='trendline-tests', lows=[3,13,23,33],highs=[8,17,28]
    const guideAt=j=>c[3]+(j-3)*(c[13]-c[3])/10
    const trace=lows.concat(highs).sort((a,b)=>a-b)
    const svg=trend ? chart+line(x(0),y(guideAt(0)),x(39),y(guideAt(39)),amber,1.7,true)+anchors(lows):
      path(c,y,blue,2.15)+trace.map(j=>dot(x(j),y(c[j]),lows.includes(j)?mint:coral)).join('')
    const guideValues=seq(40,guideAt)
    return trend?finish(svg,(sign>0?'Ascending':'Descending')+' · '+run,
      `The first two reaction closes set a slope of ${fix((c[13]-c[3])/10,3)} per bar. The last close ends ${dist(last(c),guideAt(39))} the extended guide at ${fix(guideAt(39))}.`,
      ['Guide','Gap'],[guideValues,c.map((p,j)=>p-guideAt(j))],lows.concat(39)):
      ohlc(svg,(sign>0?'Rising':'Falling')+' swings · '+run,
        `The marked swings progress from ${fix(c[3])} to ${fix(c[33])}. The final close is ${dist(last(c),c[33])} the last marked reaction at ${fix(c[33])}.`,[8,13,17,23,28,33])
  }
  if (id==='breakout-retest'||id==='failed-breakout') {
    const boundary=priceAt(6)
    return ohlc(band(y,boundary,lilac)+chart+anchors([3,14,23,26]),side+' test · '+fix(boundary),
      `Price moves from the boundary at ${fix(boundary)} to ${fix(c[23])} on bar 24. Three bars later it closes ${dist(c[26],boundary)} that level. It finishes ${sign*(last(c)-boundary)>0?'on the breakout side':'back on the original side'}.`,
      [3,14,23,26,32,39])
  }
  if (id==='opening-gap'||id==='swing-trading') {
    const before=c[14],after=data[15].o, gap=after-before, visited=sign>0?min(lo.slice(15)):max(hi.slice(15))
    const left=Math.max(0,(visited-before)/gap)
    const svg=rect(x(14.5),Math.min(y(after),y(before)),305-x(14.5),Math.abs(y(after)-y(before)),amber,.09)+
      guide(y(after),amber,x(14.5))+guide(y(before),amber,x(14.5))+chart+dot(x(14),y(before),amber)+dot(x(15),y(after),amber)
    return finish(svg,'Opening gap · '+pct(move(before,after)),
      `The gap from ${fix(before)} to ${fix(after)} is ${fix(gap)}. Bar 16 adds ${fix(c[15]-after)} from open to close. By the end, ${pct(left,1)} of the original gap remains unvisited.`,
      ['Open',sign>0?'Low':'High'],[data.map(d=>d.o),sign>0?lo:hi],[14,15,22,30,39])
  }
  if (id==='range-compression') {
    const spans=hi.map((v,j)=>v-lo[j])
    const windows=seq(4,j=>mean(spans.slice(j*10,j*10+10)))
    const {svg}=lowerPanel(data,[spans],{histogram:spans,colors:spans.map((_,j)=>j>=10&&j<30?lilac:amber)})
    return example(svg,'Compression · '+pct(1-mean(windows.slice(1,3))/windows[0]),
      `Mean bar range changes from ${fix(windows[0])} in the first ten bars to ${fix(windows[2])} in the third group. The last ten average ${fix(windows[3])}.`,
      ['Bars','Mean span','Max span'],windows.map((n,j)=>[(10*j+1)+'–'+(10*j+10),fix(n),fix(max(spans.slice(j*10,j*10+10)))]))
  }
  if (id==='scalping') {
    const spread=.02+.01*q,fees=.002*(1+group)
    const gross=c.map(p=>p-c[0]), net=gross.map(n=>n-spread-fees)
    const py=scale(net.concat(gross))
    return example(fillBetween(gross,net,py,lilac)+guide(py(0),muted)+path(gross,py,mint,1.65)+path(net,py,lilac,1.65),
      'Round trip · $'+fix(spread+fees,3)+' / share',
      `Buying at the first ask and selling at the final bid would change the midpoint result of ${money(last(gross))} to ${money(last(net))} per share after a ${money(spread)} spread and $${fix(fees,3)} in fees. Mint shows gross change, lavender shows net.`,
      ['Elapsed','Midpoint','Gross','Net'],[3,6,12,24,39].map(j=>[j*10+'s',money(c[j]),money(gross[j]),money(net[j])]))
  }
  if (id==='momentum-trading') {
    const {svg}=volumePanel()
    const windows=seq(4,j=>move(data[10*j].o,c[10*j+9]))
    return example(svg,'Final leg · '+pct(last(windows)),
      `The third ten-bar segment returned ${pct(windows[2])} from open to close. The next segment returned ${pct(last(windows))} on ${fix(sum(v.slice(30))/sum(v.slice(20,30)))} times as much volume.`,
      ['Bars','Move','Volume'],windows.map((r,j)=>[(10*j+1)+'–'+(10*j+10),pct(r),sum(v.slice(j*10,j*10+10))]))
  }
  if (id==='pullback-trading') {
    const depth=c.map(n=>(c[16]-n)/(c[16]-c[4]))
    return finish(chart+anchors([4,16,25])+guide(y(c[16]),mint,x(16))+guide(y(c[4]),coral,x(4)),
      'Retracement · '+pct(depth[25],1),`From ${fix(c[4])} to ${fix(c[16])}, the impulse spans ${fix(Math.abs(c[16]-c[4]))}. By bar 26, ${pct(depth[25],1)} has been retraced. Negative depth means an extension beyond the impulse.`,
      ['Retraced'],[depth],[4,16,25,35,39],[n=>pct(n,1)])
  }
  if (id==='multiple-timeframes') {
    const five=seq(8,j=>({o:data[j*5].o,c:c[j*5+4],h:max(hi.slice(j*5,j*5+5)),l:min(lo.slice(j*5,j*5+5))}))
    const svg=bars(data,scale(range,11,72))+line(11,80,309,80,muted,1,true,.5)+bars(five,scale(range,88,149),across(8,32,288),15)
    return example(svg,'1 min / 5 min · '+run,
      `The last five one-minute bars span ${fix(five[7].h-five[7].l)} points. Their combined candle moves ${fix(five[7].c-five[7].o)} from open to close. The table lists the final four five-minute candles.`,
      ['Minutes','Open','Low – High','Close'],five.slice(4).map((d,j)=>[21+j*5+'–'+(25+j*5),fix(d.o),fix(d.l)+'–'+fix(d.h),fix(d.c)]))
  }
  const position=id==='position-trading',meanRevert=id==='mean-reversion'
  const avg=position?sma(10):meanRevert?sma(12):ema(20)
  const py=scale(range.concat(avg)), distance=c.map((n,j)=>move(avg[j],n))
  const crossings=distance.filter((n,j)=>j&&n*distance[j-1]<0).length
  const prior=distance.map((_,j)=>move(max(c.slice(0,j+1)),c[j]))
  const svg=(position?path(c,py,mint):bars(data,py))+path(avg,py,amber,2.3)
  const note=position?`The visible weekly closes returned ${run}. At the end, price stands ${pct(-last(prior))} below the highest weekly close, with a maximum drawdown of ${pct(-min(prior))}.`:
    meanRevert?`Distance from the average changes from ${pct(distance[16])} at bar 17 to ${atEnd(avg)} at the end. The average itself moves by ${fix(last(avg)-avg[16])} over that interval.`:
    `Price crosses the 20-bar EMA ${crossings===1?'once':crossings+' times'} in this window. It ends ${dist(last(c),last(avg))} the line, which moved ${pct(move(avg[29],last(avg)))} over ten bars.`
  return finish(svg,(position?'Weekly':meanRevert?'SMA 12':'EMA 20')+' · '+atEnd(avg),note,
    ['Average',position?'From peak':'Distance'],[avg,position?prior:distance],[0,10,16,29,39],[fix,pct])
}


function riskStudy(id,i) {
  const q=i%4,g=Math.floor(i/4), capital=2500*(1+g), rnd=generator(id,i)
  const base=20+g*15+q*2.5
  const marks=[0,5,10,15,20]
  const twoLines=(a,b,color=mint,other=lilac,zero=false) => {
    const y=scale(a.concat(b,zero?[0]:[])),xx=across(a.length)
    return (zero?guide(y(0),muted):'')+fillBetween(a,b,y,other,.1,xx)+path(a,y,color,2.25,xx)+path(b,y,other,2.25,xx)+
      dot(xx(a.length-1),y(last(a)),color)+dot(xx(a.length-1),y(last(b)),other)
  }
  if (id==='position-sizing') {
    const budget=30+g*25, fee=.03+.01*q
    const costs=seq(5,j=>(20+q*8+16*j+g*3)/100+fee)
    const units=costs.map(cost=>Math.floor((budget+1e-9)/cost))
    const svg=units.map((u,j)=>{
      const y=17+j*27
      return text(13,y+9,money(costs[j]),muted,10,'start')+rect(58,y,184,12,muted,.09,3)+
        rect(58,y,184*u/max(units),12,j===2?mint:blue,j===2?1:.7,3)+text(302,y+9,u+' units',j===2?mint:ink,10,'end')
    }).join('')
    return example(svg,money(budget)+' budget · '+units[2]+' units',
      `A stop distance of ${money(costs[2]-fee)} and modeled costs of ${money(fee)} per unit allow ${units[2]} whole units under a ${money(budget)} budget. Each bar compares size at a different total cost per unit.`,
      ['Distance','With costs','Units','Exposure'],costs.map((v,j)=>[money(v-fee),money(v),units[j],money(v*units[j])]))
  }
  if (id==='risk-reward') {
    const risk=.6+g*.25, multiple=.8+q*.65+g*.12, gain=risk*multiple
    const middle=22+116*multiple/(1+multiple)
    const price=[0,.03,-.17,.25,.1,.55,.42,.73,1].map(n=>middle-n*(middle-22))
    const svg=rect(15,22,187,middle-22,mint,.14)+rect(15,middle,187,138-middle,coral,.14)+
      path(price,v=>v,mint,2.3,across(9,16,201))+
      [[22,mint,'Target',base+gain],[middle,ink,'Entry',base],[138,coral,'Stop',base-risk]].map(([y,c,t,v])=>
        guide(y,c,15,201)+text(213,y+3,t,c,10,'start')+text(306,y+3,money(v),ink,10,'end')).join('')
    return example(svg,'1R vs. '+fix(multiple)+'R',
      `At ${money(base)} entry, the planned loss is ${money(risk)} per unit. The target is ${money(gain)} higher than entry, or ${fix(multiple)} times that loss. The path shows one modeled outcome.`,
      ['Level','Price','Change'],[['Target',money(base+gain),money(gain)],['Entry',money(base),money(0)],['Stop',money(base-risk),money(-risk)]])
  }
  if (id==='drawdown') {
    const depth=.1+.07*g+.018*q
    const a=seq(21,j=>capital*(interpolate([[0,1],[4,1.09],[8,1.02],[10,1.04],[14,1.09*(1-depth)],[17,1.09*(1-depth*.5)],[20,1.09*(1-depth*[.75,.3,.1,0][q])]],j)+([0,4,14,20].includes(j)?0:(rnd()-.5)*.017)))
    const peaks=a.map((n,j)=>max(a.slice(0,j+1))), dd=a.map((v,j)=>1-v/peaks[j])
    const y=scale(a),xx=across(21)
    const svg=fillBetween(peaks,a,y,coral,.14,xx)+path(peaks,y,mint,1.5,xx)+path(a,y,coral,2.5,xx)+dot(xx(14),y(a[14]),coral)
    return example(svg,'Drawdown · '+pct(max(dd),1),
      `The peak of ${money(peaks[14])} falls to ${money(a[14])}. From that trough, recovery needs a ${pct(peaks[14]/a[14]-1)} gain. At the end the remaining drawdown is ${pct(last(dd))}.`,
      ['Step','Equity','Drawdown','To recover'],[0,4,10,14,20].map(j=>[j,money(a[j]),pct(dd[j]),pct(peaks[j]/a[j]-1)]))
  }
  if (id==='losing-streak') {
    const rate=.01+q*.01+g*.001
    const fixed=seq(21,j=>capital*(1-j*rate)), sliding=seq(21,j=>capital*(1-rate)**j)
    return example(twoLines(fixed,sliding,coral),pct(rate,1)+' · 20 losses',
      `Replacing a fixed ${money(rate*capital)} loss with ${pct(rate,1)} of current equity leaves ${money(last(sliding)-last(fixed))} more after 20 losses. The next percentage loss would be ${money(rate*last(sliding))}.`,
      ['Losses','Fixed amount','Fixed %'],marks.map(j=>[j,money(fixed[j]),money(sliding[j])]))
  }
  if (id==='expectancy'||id==='break-even-win-rate') {
    const win=42+q*22+g*4, loss=40+g*12, cost=2+g+q, rate=.33+g*.065+q*.03
    const net=p=>p*win-(1-p)*loss-cost
    const be=(loss+cost)/(win+loss), raw=loss/(win+loss)
    if (id==='break-even-win-rate') {
      const y=scale([net(0),net(1)+cost],16,131),xx=p=>16+288*p
      const svg=guide(y(0),muted)+line(xx(0),y(net(0)+cost),xx(1),y(net(1)+cost),muted,1.3,true)+
        line(xx(0),y(net(0)),xx(be),y(0),coral,2.5)+line(xx(be),y(0),xx(1),y(net(1)),mint,2.5)+dot(xx(be),y(0),amber)+
        text(xx(be),y(0)-12,pct(be,1),amber,12)+[0,.25,.5,.75,1].map(p=>text(xx(p),149,pct(p,0),muted)).join('')
      return example(svg,pct(be,1)+' net threshold',
        `With ${money(win)} wins and ${money(loss)} losses, break-even rises from ${pct(raw)} on the dashed gross line to ${pct(be)} after ${money(cost)} in costs. The horizontal axis is win rate.`,
        ['Win rate','Gross','Net'],[be-.2,be-.1,be,be+.1,be+.2].map(p=>[pct(p),money(net(p)+cost),money(Math.abs(p-be)<.0001?0:net(p))]))
    }
    const positive=rate*win, negative=(1-rate)*loss
    const series=[0,positive,positive-negative,net(rate)]
    const y=scale(series,24,126)
    const svg=guide(y(0),muted)+['Wins','Losses','Costs','Net'].map((name,j)=>{
      const a=j===3?0:series[j], b=series[Math.min(j+1,3)], color=b>=a?mint:coral
      return rect(26+j*73,Math.min(y(a),y(b)),47,Math.max(1,Math.abs(y(b)-y(a))),color,.84,2)+
        text(49+j*73,146,name,muted)+text(49+j*73,Math.min(y(a),y(b))-6,money(b-a),ink,10)
    }).join('')
    return example(svg,pct(rate,1)+' wins · '+money(net(rate))+' net',
      `With a gross gain of ${money(win)} per win and a gross loss of ${money(loss)} per loss, the modeled average is ${money(net(rate))} per trade after ${money(cost)} in costs.`,
      ['Win rate','Win share','Loss share','Net'],[-.1,-.05,0,.05,.1].map(d=>[pct(rate+d,1),money((rate+d)*win),money((1-rate-d)*loss),money(net(rate+d))]))
  }
  if (id==='leverage-risk') {
    const lev=1.5+q+g*.25
    const underlying=seq(21,j=>interpolate([[0,0],[5,.032],[8,.01],[11,.04],[15,-.05-g*.012],[20,[-.1,-.05,.03,.07][q]]],j)+(j?(rnd()-.5)*.024:0))
    const equity=underlying.map(v=>v*lev)
    return example(twoLines(underlying,equity,mint,lilac,true),fix(lev)+'× · '+pct(last(equity)),
      `Mint shows the underlying return and lavender the modeled equity return. At ${fix(lev)}× initial exposure, a worst move of ${pct(min(underlying))} leaves ${money(capital*(1+min(equity)))} of the starting ${money(capital)}.`,
      ['Step','Asset','Equity move','Balance'],marks.map(j=>[j,pct(underlying[j]),pct(equity[j]),money(capital*(1+equity[j]))]))
  }
  if (id==='market-vs-limit') {
    const ask=seq(5,j=>base+j*(.03+.02*q)), avail=seq(5,()=>30+Math.floor(65*rnd()))
    const requested=Math.floor(sum(avail)*[.65,.78,.91,.99][q]), cutoff=1+g%3
    let left=requested
    const fills=avail.map(n=>{const take=Math.min(left,n);left-=take;return take})
    const limitFills=fills.map((n,j)=>j<=cutoff?n:0)
    const avg=a=>sum(a.map((n,j)=>ask[j]*n))/sum(a)
    const svg=ask.map((p,j)=>{
      const y=18+j*27
      return text(14,y+9,money(p),ink,10,'start')+rect(68,y,avail[j]*1.9,12,muted,.23)+
        rect(68,y,fills[j]*1.9,12,j<=cutoff?mint:coral,.9)+text(305,y+9,fills[j]+'/'+avail[j],ink,10,'end')
    }).join('')
    return example(svg,requested+' shares · '+money(ask[cutoff])+' limit',
      `The market buy fills ${requested} shares at an average of ${money(avg(fills))}. A ${money(ask[cutoff])} limit fills ${sum(limitFills)} at ${money(avg(limitFills))} on this book. ${sum(limitFills)<requested?'Coral marks fills above the limit.':'Both orders fill the requested size.'}`,
      ['Offer','Available','Market','Limit'],ask.map((p,j)=>[money(p),avail[j],fills[j],limitFills[j]]))
  }
  if (id==='stop-vs-stop-limit') {
    const limit=base-(.25+.15*g), trade=base-(.1+.2*q), bid=trade-.04
    const prices=seq(21,j=>j===10?trade:j===11?bid:j<10?base+1-j*.075+rnd()*.22:bid+(j-11)*(.04-.025*q)+rnd()*.18)
    const y=scale(prices.concat(limit)),xx=across(21)
    const svg=guide(y(base),amber)+guide(y(limit),coral)+path(prices.slice(0,10),y,mint,2.3,xx)+
      line(xx(9),y(prices[9]),xx(10),y(trade),muted,1.5,true)+path(prices.slice(10),y,lilac,2.2,j=>xx(j+10))+dot(xx(11),y(bid),ink)
    return example(svg,'Gap to '+money(trade)+' · '+money(limit)+' floor',
      `A trade at ${money(trade)} triggers both sell orders. The next bid is ${money(bid)}, so the market order fills ${money(base-bid)} below the trigger and the stop-limit ${bid>=limit?'can also fill':'must wait at this quote'}. Later quotes are illustrative.`,
      ['Event','Price','Role'],[['Stop',money(base),'Trigger'],['Limit',money(limit),'Floor'],['Print',money(trade),'Triggered'],['Bid',money(bid),bid>=limit?'Eligible':'Too low']])
  }
  if (id==='trailing-stops') {
    const distance=.45+.1*i, a=seq(21,j=>base+interpolate([[0,0],[5,2],[8,1.75],[13,3.2],[16,3],[20,.3+.7*q]],j)+rnd()*.2)
    let end=20
    const stops=a.map((p,j)=>{
      const s=max(a.slice(0,j+1))-distance
      if (p<=s && j<end) end=j
      return s
    })
    const xx=across(21), y=scale(a.concat(stops.slice(0,end+1)))
    const svg=path(a,y,blue,2.4,xx)+path(stops.slice(0,end+1),y,amber,2,xx)+dot(xx(end),y(a[end]),a[end]<=stops[end]?coral:mint)
    return example(svg,money(distance)+' trail',
      `At step ${end}, the active stop is ${money(stops[end])}. A trade of ${money(a[end])} ${a[end]<=stops[end]?'triggers the order. Execution could differ from this print.':'leaves it untriggered through the final sample.'}`,
      ['Step','Trade','Peak','Stop'],[0,5,10,13,end].map(j=>[j,money(a[j]),money(max(a.slice(0,j+1))),money(stops[j])]))
  }
  if (id==='quoted-spread') {
    const bid=seq(21,j=>dec(base+Math.sin(j*.43)*.19+rnd()*.11)), ask=bid.map((p,j)=>dec(p+.02+g*.02+rnd()*(.04+q*.03)+(j===15?.06:0)))
    const bp=j=>(ask[j]-bid[j])/mean([ask[j],bid[j]])*10000
    return example(twoLines(ask,bid,coral,mint),'Final spread · '+fix(bp(20),3)+' bp',
      `The last ask of ${money(last(ask))} in coral exceeds the mint bid by ${money(last(ask)-last(bid))}. Trading 100 units in and out immediately at those quotes costs ${money((last(ask)-last(bid))*100)} before fees.`,
      ['Quote','Bid','Ask','Basis points'],marks.map(j=>[j+1,money(bid[j]),money(ask[j]),fix(bp(j),1)]))
  }
  if (id==='trading-costs') {
    const cost=1+i*.35
    let total=0
    const gross=seq(21,j=>j?total+=Math.round(rnd()*33-13):0)
    const net=gross.map((n,j)=>n-cost*j)
    return example(twoLines(gross,net,mint,lilac,true),money(cost)+' per trade',
      `Twenty trades generated ${money(last(gross))} before costs. Deducting ${money(cost*20)} leaves ${money(last(net))}, or ${money(last(net)/20)} per trade.`,
      ['Trades','Gross','Costs','Net'],marks.map(j=>[j,money(gross[j]),money(j*cost),money(net[j])]))
  }
  const weights=[.15+.1*g,.25+.05*q,.6-.1*g-.05*q]
  const prices=seq(21,j=>base+interpolate([[0,0],[4,1.5],[8,.8],[11,2.5],[15,2],[20,[-1,.5,2,4][q]]],j)+(j?rnd()*.3:0))
  const exits=[4,11,20], results=exits.map((j,k)=>(prices[j]-base)*weights[k])
  const y=scale(prices),xx=across(21)
  const svg=guide(y(base),muted)+path(prices,y,blue,2.35,xx)+exits.map((j,k)=>dot(xx(j),y(prices[j]),amber,3+weights[k]*7)).join('')
  return example(svg,'Partial exits · '+money(sum(results)),
    `At ${money(base)} entry, the three sales give a weighted result of ${money(sum(results))} per original unit. Holding the full position to the end would give ${money(last(prices)-base)}.`,
    ['Step','Sold','Price','Weighted P/L'],exits.map((j,k)=>[j,pct(weights[k],0),money(prices[j]),money(results[k])]))
}
